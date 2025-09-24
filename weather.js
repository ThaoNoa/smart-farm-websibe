// weather.js
async function loadWeatherData() {
  try {
    // Gọi BE API (ví dụ http://localhost:3000/api/weather)
    const res = await fetch("http://localhost:3000/api/weather");
    const data = await res.json();

    // Giả sử BE trả về { temp: 26, hum: 70, description: "Sunny" }
    document.querySelector(".temp").innerText = `${data.temp}°C`;
    document.querySelector(".hum").innerText = `${data.hum}%`;
    document.getElementById("weather_description").innerText = data.description;
  } catch (err) {
    console.error("Failed to load weather:", err);
    document.getElementById("weather_description").innerText =
      "Cannot load weather data!";
  }
}

// Gọi khi DOM đã sẵn sàng
document.addEventListener("DOMContentLoaded", loadWeatherData);
