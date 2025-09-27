import requests
from datetime import datetime, timedelta
import json
import os

class NASAWeather:
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
    
    def fetch_weather_data(self, city_name, latitude, longitude):
        """
        Lấy dữ liệu thời tiết cho hôm nay và ngày mai trong một lần gọi API.
        """
        url = "https://api.open-meteo.com/v1/forecast"
        
        today = datetime.now()
        start_date = today.strftime('%Y-%m-%d')
        end_date = (today + timedelta(days=1)).strftime('%Y-%m-%d')
        
        params = {
            'latitude': latitude,
            'longitude': longitude,
            'hourly': 'temperature_2m,precipitation,wind_speed_10m,weather_code,wind_direction_10m',
            'daily': 'temperature_2m_max,temperature_2m_min,precipitation_sum',
            'timezone': 'auto',
            'start_date': start_date,
            'end_date': end_date
        }
        
        try:
            response = self.session.get(url, params=params, timeout=30)
            if response.status_code == 200:
                data = response.json()
                return self.process_data(data, city_name)
            else:
                print(f"Lỗi API: {response.status_code}")
                return None, None
        except Exception as e:
            print(f"Lỗi kết nối: {e}")
            return None, None
            
    def process_data(self, data, city_name):
        """
        DATA PROCESSING - Tách dữ liệu thành 'thời tiết hiện tại' và 'dự báo ngày mai'.
        """
        try:
            now = datetime.now()
            hourly_data = data['hourly']
            daily_data = data['daily']
            current_hour_str = now.strftime('%Y-%m-%dT%H:00')
            current_weather_raw = None
            for i, time_str in enumerate(hourly_data['time']):
                if time_str == current_hour_str:
                    current_weather_raw = {
                        'thoi_gian': time_str,
                        'nhiet_do': hourly_data['temperature_2m'][i],
                        'luong_mua': hourly_data['precipitation'][i],
                        'gio_toc_do': hourly_data['wind_speed_10m'][i],
                        'gio_huong': self._xac_dinh_huong_gio(hourly_data['wind_direction_10m'][i]),
                        'ma_thoi_tiet': hourly_data['weather_code'][i],
                        'mo_ta_thoi_tiet': self._get_weather_description(hourly_data['weather_code'][i])
                    }
                    break
            current_weather_processed = {
                'thanh_pho': city_name,
                'nguon': 'NASA GMAO Model via Open-Meteo',
                'thoi_gian_cap_nhat': now.strftime("%Y-%m-%d %H:%M:%S"),
                'du_lieu_hien_tai': current_weather_raw
            }
            tomorrow_str = (now + timedelta(days=1)).strftime('%Y-%m-%d')
            tomorrow_hourly_forecast = []
            
            for i, time_str in enumerate(hourly_data['time']):
                if time_str.startswith(tomorrow_str):
                    tomorrow_hourly_forecast.append({
                        'thoi_gian': time_str,
                        'nhiet_do': hourly_data['temperature_2m'][i],
                        'luong_mua': hourly_data['precipitation'][i],
                        'gio_toc_do': hourly_data['wind_speed_10m'][i],
                        'gio_huong': self._xac_dinh_huong_gio(hourly_data['wind_direction_10m'][i]),
                        'ma_thoi_tiet': hourly_data['weather_code'][i],
                        'mo_ta_thoi_tiet': self._get_weather_description(hourly_data['weather_code'][i])
                    })
            tomorrow_daily_data_index = 1 if len(daily_data['time']) > 1 else 0
            
            tomorrow_forecast_processed = {
                'thanh_pho': city_name,
                'nguon': 'NASA GMAO Model via Open-Meteo',
                'ngay_du_bao': tomorrow_str,
                'nhiet_do_cao_nhat_ngay': daily_data['temperature_2m_max'][tomorrow_daily_data_index],
                'nhiet_do_thap_nhat_ngay': daily_data['temperature_2m_min'][tomorrow_daily_data_index],
                'tong_luong_mua_ngay': daily_data['precipitation_sum'][tomorrow_daily_data_index],
                'du_bao_chi_tiet_24h': tomorrow_hourly_forecast
            }
            
            return current_weather_processed, tomorrow_forecast_processed

        except (KeyError, IndexError) as e:
            print(f"Lỗi xử lý dữ liệu: {e}")
            return None, None

    def _xac_dinh_huong_gio(self, wind_direction):
        directions = [(0, 22.5, "Bắc"), (22.5, 67.5, "Đông Bắc"), (67.5, 112.5, "Đông"),
                      (112.5, 157.5, "Đông Nam"), (157.5, 202.5, "Nam"), (202.5, 247.5, "Tây Nam"),
                      (247.5, 292.5, "Tây"), (292.5, 337.5, "Tây Bắc"), (337.5, 360, "Bắc")]
        for min_deg, max_deg, direction in directions:
            if min_deg <= wind_direction < max_deg: return direction
        return "Không xác định"

    def _get_weather_description(self, weather_code):
        weather_codes = {0: "Trời quang", 1: "Chủ yếu quang", 2: "Ít mây", 3: "Nhiều mây",
                         45: "Sương mù", 48: "Sương mù", 51: "Mưa phùn nhẹ", 53: "Mưa phùn vừa",
                         55: "Mưa phùn nặng", 61: "Mưa nhẹ", 63: "Mưa vừa", 65: "Mưa nặng",
                         80: "Mưa rào nhẹ", 81: "Mưa rào vừa", 82: "Mưa rào nặng", 95: "Giông bão",
                         96: "Giông bão có mưa đá", 99: "Giông bão nặng có mưa đá"}
        return weather_codes.get(weather_code, "Không xác định")

    def save_to_json(self, data, filename):
        if not data:
            print(f"Không có dữ liệu để lưu vào file {filename}.json")
            return
        try:
            os.makedirs("data", exist_ok=True)
            filepath = os.path.join("data", f"{filename}.json")
            with open(filepath, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False, indent=2)
            print(f"Đã lưu thành công file: {filepath}")
        except Exception as e:
            print(f"Lỗi khi lưu file {filename}.json: {e}")

def main():
    city_name = "Ninh Bình"
    coords = (20.2506, 105.9745)
    
    nasa_client = NASAWeather()
    
    current_weather, tomorrow_forecast = nasa_client.fetch_weather_data(city_name, coords[0], coords[1])
    
    if current_weather and tomorrow_forecast:
        nasa_client.save_to_json(current_weather, "hientai")
        nasa_client.save_to_json(tomorrow_forecast, "ngaymai")
        print("\nHoàn tất!")
    else:
        print("Không thể lấy hoặc xử lý dữ liệu thời tiết.")

if __name__ == "__main__":
    main()