import mysql.connector
from mysql.connector import Error
import json
import os
from datetime import datetime

# --- CẤU HÌNH KẾT NỐI DATABASE ---
DB_CONFIG = {
    'host': 'localhost',  # đổi từ 'localhost' sang tên container
    'port': 3306,
    'user': 'root',
    'password': 'root123',          # điền mật khẩu đúng nếu có
    'database': 'weather_db'
}

# --- CẬP NHẬT: Thêm định nghĩa cho các bảng dự báo ---
TABLES = {}
TABLES['current_weather'] = (
    "CREATE TABLE IF NOT EXISTS `current_weather` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `city` varchar(100) NOT NULL,"
    "  `source` varchar(100),"
    "  `updated_at` datetime NOT NULL,"
    "  `forecast_time` datetime NOT NULL,"
    "  `temperature` float NOT NULL,"
    "  `precipitation` float NOT NULL,"
    "  `wind_speed` float NOT NULL,"
    "  `wind_direction` varchar(50),"
    "  `weather_code` int,"
    "  `weather_description` varchar(255),"
    "  PRIMARY KEY (`id`),"
    "  UNIQUE KEY `city_unique` (`city`)"
    ") ENGINE=InnoDB"
)

# Bảng lưu thông tin tổng quan của ngày dự báo
TABLES['daily_forecasts'] = (
    "CREATE TABLE IF NOT EXISTS `daily_forecasts` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `city` varchar(100) NOT NULL,"
    "  `forecast_date` date NOT NULL,"
    "  `source` varchar(100),"
    "  `temp_max` float NOT NULL,"
    "  `temp_min` float NOT NULL,"
    "  `precipitation_sum` float NOT NULL,"
    "  PRIMARY KEY (`id`),"
    "  UNIQUE KEY `city_date_unique` (`city`, `forecast_date`)"
    ") ENGINE=InnoDB"
)

# Bảng lưu thông tin chi tiết theo từng giờ
TABLES['hourly_forecasts'] = (
    "CREATE TABLE IF NOT EXISTS `hourly_forecasts` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `daily_forecast_id` int(11) NOT NULL,"
    "  `forecast_time` datetime NOT NULL,"
    "  `temperature` float NOT NULL,"
    "  `precipitation` float NOT NULL,"
    "  `wind_speed` float NOT NULL,"
    "  `wind_direction` varchar(50),"
    "  `weather_code` int,"
    "  `weather_description` varchar(255),"
    "  PRIMARY KEY (`id`),"
    "  FOREIGN KEY (`daily_forecast_id`)"
    "    REFERENCES `daily_forecasts`(`id`)"
    "    ON DELETE CASCADE"
    ") ENGINE=InnoDB"
)


def create_database_connection():
    """Tạo kết nối tới database."""
    try:
        connection = mysql.connector.connect(**DB_CONFIG)
        if connection.is_connected():
            print("Kết nối tới MySQL thành công!")
            return connection
    except Error as e:
        print(f"Lỗi khi kết nối tới MySQL: {e}")
        return None

def create_tables(cursor):
    """Tạo các bảng nếu chúng chưa tồn tại."""
    try:
        for table_name in TABLES:
            table_description = TABLES[table_name]
            print(f"Đang kiểm tra/tạo bảng '{table_name}'... ", end='')
            cursor.execute(table_description)
        print("OK")
    except Error as e:
        print(f"Lỗi khi tạo bảng: {e}")

def insert_current_weather(cursor, file_path):
    """Đẩy dữ liệu từ hientai.json vào bảng current_weather."""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        city = data.get('thanh_pho')
        source = data.get('nguon')
        updated_at = datetime.strptime(data.get('thoi_gian_cap_nhat'), "%Y-%m-%d %H:%M:%S")
        current_data = data.get('du_lieu_hien_tai', {})
        if not current_data:
            print("Không có 'du_lieu_hien_tai' trong file JSON.")
            return

        query = (
            "INSERT INTO current_weather "
            "(city, source, updated_at, forecast_time, temperature, precipitation, "
            "wind_speed, wind_direction, weather_code, weather_description) "
            "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s) "
            "ON DUPLICATE KEY UPDATE "
            "source = VALUES(source), updated_at = VALUES(updated_at), "
            "forecast_time = VALUES(forecast_time), temperature = VALUES(temperature), "
            "precipitation = VALUES(precipitation), wind_speed = VALUES(wind_speed), "
            "wind_direction = VALUES(wind_direction), weather_code = VALUES(weather_code), "
            "weather_description = VALUES(weather_description)"
        )
        values = (city, source, updated_at, datetime.fromisoformat(current_data.get('thoi_gian')),
                  current_data.get('nhiet_do'), current_data.get('luong_mua'),
                  current_data.get('gio_toc_do'), current_data.get('gio_huong'),
                  current_data.get('ma_thoi_tiet'), current_data.get('mo_ta_thoi_tiet'))
        
        cursor.execute(query, values)
        print(f"Đã thêm/cập nhật dữ liệu chi tiết cho thành phố '{city}'.")

    except FileNotFoundError:
        print(f"Lỗi: Không tìm thấy file tại '{file_path}'.")
    except Exception as e:
        print(f"Lỗi khi xử lý dữ liệu 'hientai.json': {e}")

# --- HÀM MỚI: Đẩy dữ liệu dự báo vào 2 bảng ---
def insert_forecast_data(cursor, file_path):
    """Đẩy dữ liệu từ ngaymai.json vào bảng daily_forecasts và hourly_forecasts."""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        city = data.get('thanh_pho')
        source = data.get('nguon')
        forecast_date_str = data.get('ngay_du_bao')
        forecast_date = datetime.strptime(forecast_date_str, "%Y-%m-%d").date()

        # Xóa dữ liệu cũ của ngày dự báo này để tránh trùng lặp
        cursor.execute("DELETE FROM daily_forecasts WHERE city = %s AND forecast_date = %s", (city, forecast_date))
        print(f"Đã xóa dữ liệu dự báo cũ (nếu có) cho '{city}' ngày '{forecast_date_str}'.")

        # 1. Thêm vào bảng daily_forecasts
        daily_query = (
            "INSERT INTO daily_forecasts "
            "(city, forecast_date, source, temp_max, temp_min, precipitation_sum) "
            "VALUES (%s, %s, %s, %s, %s, %s)"
        )
        daily_values = (city, forecast_date, source, data.get('nhiet_do_cao_nhat_ngay'),
                        data.get('nhiet_do_thap_nhat_ngay'), data.get('tong_luong_mua_ngay'))
        cursor.execute(daily_query, daily_values)
        daily_forecast_id = cursor.lastrowid
        print(f"Đã thêm dự báo tổng quan cho '{city}' ngày '{forecast_date_str}'.")

        # 2. Thêm vào bảng hourly_forecasts
        hourly_data = data.get('du_bao_chi_tiet_24h', [])
        if not hourly_data:
            return

        hourly_query = (
            "INSERT INTO hourly_forecasts "
            "(daily_forecast_id, forecast_time, temperature, precipitation, wind_speed, wind_direction, weather_code, weather_description) "
            "VALUES (%s, %s, %s, %s, %s, %s, %s, %s)"
        )
        
        hourly_values_list = [
            (daily_forecast_id, datetime.fromisoformat(hour.get('thoi_gian')), hour.get('nhiet_do'),
             hour.get('luong_mua'), hour.get('gio_toc_do'), hour.get('gio_huong'),
             hour.get('ma_thoi_tiet'), hour.get('mo_ta_thoi_tiet'))
            for hour in hourly_data
        ]
        
        cursor.executemany(hourly_query, hourly_values_list)
        print(f"Đã thêm {len(hourly_values_list)} mục dự báo theo giờ.")

    except FileNotFoundError:
        print(f"Lỗi: Không tìm thấy file tại '{file_path}'.")
    except Exception as e:
        print(f"Lỗi khi xử lý dữ liệu 'ngaymai.json': {e}")


def main():
    """Hàm chính để thực thi toàn bộ quy trình."""
    connection = create_database_connection()
    if not connection:
        return

    cursor = connection.cursor()
    
    # Bước 1: Tạo tất cả các bảng nếu cần
    create_tables(cursor)

    # Bước 2: Xử lý file hientai.json
    print("\n--- Bắt đầu xử lý file thời tiết hiện tại ---")
    current_file_path = os.path.join('data', 'hientai.json')
    insert_current_weather(cursor, current_file_path)

    # Bước 3: Xử lý file ngaymai.json
    print("\n--- Bắt đầu xử lý file dự báo ngày mai ---")
    forecast_file_path = os.path.join('data', 'ngaymai.json')
    insert_forecast_data(cursor, forecast_file_path)

    # Lưu thay đổi và đóng kết nối
    connection.commit()
    cursor.close()
    connection.close()
    print("\nQuy trình hoàn tất.")


if __name__ == "__main__":
    main()