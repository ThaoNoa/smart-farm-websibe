# 🚀 Smart Farm Game - Hướng dẫn nhanh

## 📋 Yêu cầu
- **Docker Desktop** (bắt buộc): https://www.docker.com/products/docker-desktop/
- **Trình duyệt web** (Chrome, Firefox, Edge)

## 🎮 Cách chạy Game

### Bước 1: Khởi động Backend (API + Database)
```bash
# Di chuyển vào thư mục smart-farm-ui
cd smart-farm-ui

# Chạy tất cả services
docker-compose up --build
```

### Bước 2: Cập nhật dữ liệu thời tiết
```bash
# Mở terminal mới, di chuyển vào thư mục api
cd api

# Chạy script lấy dữ liệu NASA
python laydl.py
```

### Bước 3: Mở Game
Mở file `home.html` trong trình duyệt:
```
smart-farm-ui/fe/home.html
```

## 🎯 Cách chơi

### Trang chủ (`home.html`)
- Xem **tiền**, **level**, **XP** ở góc trên trái
- Chọn **Nhà kính** hoặc **Chuồng gia súc**
- Đọc hướng dẫn chơi ở góc dưới trái

### Nhà kính (`greenhouse.html`)
- **Tưới nước**: Nhận nhiều điểm khi trời nắng nóng
- **Đèn sưởi**: Nhận nhiều điểm khi trời lạnh
- **Bón phân**: Luôn nhận điểm ổn định
- **Mở/đóng rèm**: Tùy theo thời tiết

### Chuồng gia súc (`barn.html`)
- **Trộn thức ăn**: Nhận nhiều điểm khi trời nắng
- **Cho uống nước**: Nhận nhiều điểm khi trời nóng
- **Đèn sưởi**: Nhận nhiều điểm khi thời tiết khắc nghiệt
- **Tắm**: Nhận nhiều điểm khi trời nắng

## 🌤️ Hệ thống Thời tiết Thật

Game sử dụng dữ liệu thời tiết thật từ **NASA GMAO Model** qua Open-Meteo API:

- **Nhiệt độ thật**: Ảnh hưởng đến hiệu quả chăm sóc
- **Điều kiện thời tiết**: Nắng, mưa, bão, sương mù
- **Cập nhật tự động**: Mỗi 30 giây
- **Fallback**: Nếu API không hoạt động, game vẫn chạy với dữ liệu giả lập

## 💰 Hệ thống Điểm & Tiền

### Tính điểm thông minh:
- **Tưới cây khi trời nắng nóng**: +20 điểm, +15💰
- **Sưởi ấm khi trời lạnh**: +20 điểm, +15💰
- **Tưới cây khi trời mưa**: +5 điểm, +2💰 (hành động không cần thiết)
- **Level up**: Mỗi 100 XP × Level hiện tại

### Lưu trữ:
- Tự động lưu vào **localStorage**
- Khôi phục khi quay lại game
- Không cần đăng nhập

## 🔧 Troubleshooting

### Lỗi Docker:
```bash
# Khởi động Docker Desktop
# Hoặc restart Docker service
docker-compose down
docker-compose up --build
```

### Lỗi API thời tiết:
- Game sẽ tự động chuyển sang chế độ fallback
- Vẫn có thể chơi bình thường với dữ liệu giả lập

### Lỗi port đã sử dụng:
```bash
# Kiểm tra port
netstat -ano | findstr :8000
netstat -ano | findstr :3306

# Kill process nếu cần
taskkill /PID [PID-NUMBER] /F
```

## 📊 Kiểm tra Services

- **API Server**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Database**: localhost:3306
- **Game**: Mở `fe/home.html`

## 🎮 Tính năng Game

✅ **Hoàn thành:**
- Hệ thống điểm và tiền
- Tích hợp API thời tiết thật
- UI game đẹp mắt với animations
- Tự động lưu tiến trình
- Level system
- Notifications thông minh

🚀 **Sẵn sàng chơi ngay!**

---

**Lưu ý**: Để có trải nghiệm tốt nhất, hãy chạy API backend trước khi mở game để có dữ liệu thời tiết thật!


