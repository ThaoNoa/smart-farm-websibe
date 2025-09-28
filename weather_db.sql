-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th9 25, 2025 lúc 03:10 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `weather_db`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `current_weather`
--

CREATE TABLE `current_weather` (
  `id` int(11) NOT NULL,
  `city` varchar(100) NOT NULL,
  `source` varchar(100) DEFAULT NULL,
  `updated_at` datetime NOT NULL,
  `forecast_time` datetime NOT NULL,
  `temperature` float NOT NULL,
  `precipitation` float NOT NULL,
  `wind_speed` float NOT NULL,
  `wind_direction` varchar(50) DEFAULT NULL,
  `weather_code` int(11) DEFAULT NULL,
  `weather_description` varchar(255) DEFAULT NULL,
  `severity_level` int(11) NOT NULL DEFAULT 1,
  `severity_description` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `current_weather`
--

INSERT INTO `current_weather` (`id`, `city`, `source`, `updated_at`, `forecast_time`, `temperature`, `precipitation`, `wind_speed`, `wind_direction`, `weather_code`, `weather_description`, `severity_level`, `severity_description`) VALUES
(1, 'Ninh Bình', 'NASA GMAO Model via Open-Meteo', '2025-09-25 14:22:57', '2025-09-25 14:00:00', 26.8, 0, 9.2, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `daily_forecasts`
--

CREATE TABLE `daily_forecasts` (
  `id` int(11) NOT NULL,
  `city` varchar(100) NOT NULL,
  `forecast_date` date NOT NULL,
  `source` varchar(100) DEFAULT NULL,
  `temp_max` float NOT NULL,
  `temp_min` float NOT NULL,
  `precipitation_sum` float NOT NULL,
  `severity_level` int(11) NOT NULL DEFAULT 1,
  `severity_description` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `daily_forecasts`
--

INSERT INTO `daily_forecasts` (`id`, `city`, `forecast_date`, `source`, `temp_max`, `temp_min`, `precipitation_sum`, `severity_level`, `severity_description`) VALUES
(2, 'Ninh Bình', '2025-09-26', 'NASA GMAO Model via Open-Meteo', 29, 24.1, 8.2, 3, 'Rất khắc nghiệt');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `hourly_forecasts`
--

CREATE TABLE `hourly_forecasts` (
  `id` int(11) NOT NULL,
  `daily_forecast_id` int(11) NOT NULL,
  `forecast_time` datetime NOT NULL,
  `temperature` float NOT NULL,
  `precipitation` float NOT NULL,
  `wind_speed` float NOT NULL,
  `wind_direction` varchar(50) DEFAULT NULL,
  `weather_code` int(11) DEFAULT NULL,
  `weather_description` varchar(255) DEFAULT NULL,
  `severity_level` int(11) NOT NULL DEFAULT 1,
  `severity_description` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `hourly_forecasts`
--

INSERT INTO `hourly_forecasts` (`id`, `daily_forecast_id`, `forecast_time`, `temperature`, `precipitation`, `wind_speed`, `wind_direction`, `weather_code`, `weather_description`, `severity_level`, `severity_description`) VALUES
(25, 2, '2025-09-26 00:00:00', 50, 0, 1.5, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(26, 2, '2025-09-26 01:00:00', 50, 0, 2, 'Đông Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(27, 2, '2025-09-26 02:00:00', 50, 0, 1.8, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(28, 2, '2025-09-26 03:00:00', 24.5, 0, 1.1, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(29, 2, '2025-09-26 04:00:00', 24.4, 0, 2.5, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(30, 2, '2025-09-26 05:00:00', 24.2, 0.4, 2.9, 'Bắc', 61, 'Mưa nhẹ', 1, 'Ôn hòa'),
(31, 2, '2025-09-26 06:00:00', 24.1, 0.7, 3.7, 'Tây Bắc', 61, 'Mưa nhẹ', 1, 'Ôn hòa'),
(32, 2, '2025-09-26 07:00:00', 24.5, 0, 3.5, 'Tây Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(33, 2, '2025-09-26 08:00:00', 25.5, 0, 6.8, 'Không xác định', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(34, 2, '2025-09-26 09:00:00', 26.4, 0, 9.7, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(35, 2, '2025-09-26 10:00:00', 27.3, 0, 8.6, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(36, 2, '2025-09-26 11:00:00', 28.1, 0, 9.1, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(37, 2, '2025-09-26 12:00:00', 28.3, 0, 9.3, 'Bắc', 3, 'Nhiều mây', 1, 'Ôn hòa'),
(38, 2, '2025-09-26 13:00:00', 28.7, 0.1, 10.2, 'Bắc', 3, 'Nhiều mây', 2, 'Khắc nghiệt vừa'),
(39, 2, '2025-09-26 14:00:00', 29, 0.1, 10.5, 'Bắc', 3, 'Nhiều mây', 2, 'Khắc nghiệt vừa'),
(40, 2, '2025-09-26 15:00:00', 28.6, 0.2, 10.7, 'Bắc', 3, 'Nhiều mây', 2, 'Khắc nghiệt vừa'),
(41, 2, '2025-09-26 16:00:00', 27.2, 0.9, 12.1, 'Bắc', 95, 'Giông bão', 3, 'Rất khắc nghiệt'),
(42, 2, '2025-09-26 17:00:00', 26.4, 0.4, 10.1, 'Bắc', 80, 'Mưa rào nhẹ', 2, 'Khắc nghiệt vừa'),
(43, 2, '2025-09-26 18:00:00', 25.8, 0.6, 8.6, 'Bắc', 80, 'Mưa rào nhẹ', 1, 'Ôn hòa'),
(44, 2, '2025-09-26 19:00:00', 25.5, 0.4, 7.9, 'Bắc', 80, 'Mưa rào nhẹ', 1, 'Ôn hòa'),
(45, 2, '2025-09-26 20:00:00', 25.4, 0.5, 7.1, 'Bắc', 80, 'Mưa rào nhẹ', 1, 'Ôn hòa'),
(46, 2, '2025-09-26 21:00:00', 25.3, 0.8, 8.3, 'Bắc', 80, 'Mưa rào nhẹ', 1, 'Ôn hòa'),
(47, 2, '2025-09-26 22:00:00', 25.3, 1.5, 6.8, 'Bắc', 95, 'Giông bão', 3, 'Rất khắc nghiệt'),
(48, 2, '2025-09-26 23:00:00', 25.2, 1.6, 8, 'Bắc', 80, 'Mưa rào nhẹ', 1, 'Ôn hòa');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `current_weather`
--
ALTER TABLE `current_weather`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `city_unique` (`city`);

--
-- Chỉ mục cho bảng `daily_forecasts`
--
ALTER TABLE `daily_forecasts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `city_date_unique` (`city`,`forecast_date`);

--
-- Chỉ mục cho bảng `hourly_forecasts`
--
ALTER TABLE `hourly_forecasts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `daily_forecast_id` (`daily_forecast_id`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `current_weather`
--
ALTER TABLE `current_weather`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `daily_forecasts`
--
ALTER TABLE `daily_forecasts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `hourly_forecasts`
--
ALTER TABLE `hourly_forecasts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `hourly_forecasts`
--
ALTER TABLE `hourly_forecasts`
  ADD CONSTRAINT `hourly_forecasts_ibfk_1` FOREIGN KEY (`daily_forecast_id`) REFERENCES `daily_forecasts` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
