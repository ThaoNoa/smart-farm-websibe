async function loadWeatherData() {
  try {
    const res = await fetch("http://localhost:8000/weather/current");
    const data = await res.json();
    console.log("✅ Weather API response:", data);

    if (!data || !("temperature" in data)) {
      document.querySelector(".temp").innerText = "--°C";
      document.querySelector(".hum").innerText = "-- mm";
      document.getElementById("weather_description").innerText = "Không có dữ liệu thời tiết";
      return;
    }

    // Ghi dữ liệu ra UI
    document.querySelector(".temp").innerText = `${data.temperature}°C`;
    document.querySelector(".hum").innerText = `${data.precipitation} mm`;

    const updated = new Date(data.updated_at).toLocaleString("vi-VN");
    document.getElementById("weather_description").innerText =
      `${data.city} — ${data.weather_description}. (Cập nhật: ${updated})`;

  } catch (err) {
    console.error("❌ Failed to load weather:", err);
    document.getElementById("weather_description").innerText =
      "Không thể tải dữ liệu thời tiết.";
  }
}

document.addEventListener("DOMContentLoaded", loadWeatherData);
