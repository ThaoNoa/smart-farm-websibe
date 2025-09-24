// ================= Weather Panel =================

// demo dữ liệu thời tiết (sau này bạn có thể fetch từ API)
function updateWeather(temp, hum, desc) {
  const tempEl = document.querySelector(".temp");
  const humEl = document.querySelector(".hum");
  const descEl = document.getElementById("weather_description");

  if (tempEl) tempEl.innerText = `${temp}°C`;
  if (humEl) humEl.innerText = `${hum}%`;
  if (descEl) descEl.innerText = desc;
}

// gọi thử (demo)
updateWeather(
  25,
  60,
  "NHIỆT ĐỘ 25°C, NẮNG NHẸ. NÊN MỞ RÈM CHO CÂY NHẬN ÁNH SÁNG, TƯỚI NƯỚC GIỮ ẨM."
);


// ================= Control Buttons =================

const btns = [
  "btn_open_close_curtain",
  "btn_irrigation",
  "btn_heating_light",
  "btn_fertilizer"
];

btns.forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("click", () => {
    el.classList.toggle("active");
    console.log(`${id} clicked`);
  });
});


// ================= Light Control =================

const btnHeatingLight = document.getElementById("btn_heating_light");
const lightControl = document.getElementById("lightControl");
const closeLightControl = document.getElementById("closeLightControl");

if (btnHeatingLight && lightControl) {
  btnHeatingLight.addEventListener("click", () => {
    lightControl.style.display =
      lightControl.style.display === "flex" ? "none" : "flex";
  });
}

if (closeLightControl && lightControl) {
  closeLightControl.addEventListener("click", () => {
    lightControl.style.display = "none";
  });
}

const btnBackHome = document.getElementById("btn_back_home");
if (btnBackHome) {
  btnBackHome.addEventListener("click", () => {
    window.location.href = "home.html"; // quay về trang chủ
  });
}

document.querySelector(".temp").innerText = "25°C";
document.querySelector(".hum").innerText = "0%";
document.getElementById("weather_description").innerText =
  "NHIỆT ĐỘ 25–28°C, NẮNG NHẸ. NASA GHI NHẬN HÔM NAY TRỜI NẮNG NHẸ, CHÚNG TÔI KHUYẾN BẠN NÊN MỞ RÈM ĐỂ CÂY NHẬN ÁNH SÁNG, TƯỚI NƯỚC GIỮ ẨM, ĐỒNG THỜI CẤP THỨC ĂN SÁNG CHO VẬT NUÔI.";

// Gắn sự kiện nút Home
const btnGreenhouse = document.getElementById("btn_greenhouse");
const btnBarn = document.getElementById("btn_barn");

btnGreenhouse.addEventListener("click", () => {
  window.location.href = "greenhouse.html";
});

btnBarn.addEventListener("click", () => {
  window.location.href = "barn.html";
});