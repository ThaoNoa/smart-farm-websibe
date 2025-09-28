// weather.js — robust loader for weather panel
(function () {
  const API_BASE = (window.API_BASE && typeof window.API_BASE === "string") ? window.API_BASE : "http://localhost:8000";

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  // Poll helper: chờ selector xuất hiện trong DOM (useful vì weather.html được chèn động)
  async function waitForSelector(selector, timeout = 5000, interval = 120) {
    const start = Date.now();
    while (true) {
      const el = document.querySelector(selector);
      if (el) return el;
      if (Date.now() - start > timeout) return null;
      await wait(interval);
    }
  }

  async function parseWeatherResponse(json) {
    // backend có thể trả {"current_weather": {...}} hoặc trực tiếp {...}
    let data = null;
    if (!json) return null;
    if (json.current_weather) data = json.current_weather;
    else data = json;

    // Nếu server trả wrapper khác (ví dụ { "data": {...} }) bạn có thể mở rộng ở đây.
    return data;
  }

  async function loadWeatherData() {
    const descEl = await waitForSelector("#weather_description", 3000);
    const tempEl = await waitForSelector(".temp", 3000);
    const humEl = await waitForSelector(".hum", 3000);

    if (!descEl || !tempEl || !humEl) {
      console.error("[weather.js] Không tìm thấy phần tử .temp/.hum/#weather_description trong DOM.");
      return;
    }

    descEl.innerText = "⏳ Đang tải dữ liệu thời tiết...";

    try {
      const res = await fetch(`${API_BASE}/weather/current`, { cache: "no-store" });
      console.log("[weather.js] fetch status:", res.status, res.ok);

      if (!res.ok) {
        let txt = await res.text().catch(() => "");
        console.error("[weather.js] HTTP error", res.status, txt);
        descEl.innerText = `❌ Lỗi: HTTP ${res.status}`;
        return;
      }

      const json = await res.json();
      console.log("[weather.js] Weather API data:", json);

      const data = await parseWeatherResponse(json);
      if (!data || (typeof data.temperature === "undefined" && typeof data.temp === "undefined")) {
        descEl.innerText = "⚠️ Không có dữ liệu thời tiết hợp lệ.";
        tempEl.innerText = "--";
        humEl.innerText = "--";
        return;
      }

      const temperature = data.temperature ?? data.temp ?? "--";
      const precipitation = data.precipitation ?? data.precip ?? data.precipitation_sum ?? "--";
      const city = data.city ?? data.name ?? "Unknown";
      const weatherDescription = data.weather_description ?? data.weather_desc ?? data.description ?? "";
      const updated = data.updated_at ?? data.forecast_time ?? "";

      tempEl.innerText = `${temperature}°C`;
      humEl.innerText = `${precipitation} mm`;
      descEl.innerText = `${city} — ${weatherDescription}. Cập nhật: ${updated}`;

    } catch (err) {
      console.error("[weather.js] Exception when loading weather:", err);
      descEl.innerText = "❌ Lỗi khi tải dữ liệu thời tiết.";
    }
  }

  // Expose for manual testing from console
  window.loadWeatherData = loadWeatherData;

  // Start: cố gắng gọi ngay + lần nữa khi DOM ready nếu cần.
  (async () => {
    // Nếu phần tử đã có, gọi ngay. Nếu chưa, waitForSelector xử lý.
    await loadWeatherData();

    // Refresh định kỳ (5 phút) — tùy chỉnh nếu cần
    setInterval(() => {
      loadWeatherData().catch(e => console.warn("weather refresh error:", e));
    }, 5 * 60 * 1000);
  })();

})();