// ================== API Base ==================
const API_BASE = "http://localhost:8000";

// ================== Notification ==================
window.showNotification = function (message) {
  const popup = document.getElementById("notiPopup");
  const msgEl = document.getElementById("notiMessage");
  if (!popup || !msgEl) {
    alert(message); // fallback nếu không có popup
    return;
  }
  msgEl.innerText = message;
  popup.style.display = "flex";
  setTimeout(() => { popup.style.display = "none"; }, 2000);
};

// ================== Call Backend ==================
window.doAction = async function (module, action) {
  try {
    const res = await fetch(`${API_BASE}/action`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ module, action }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    console.log("✅ Action result:", json);
    return json;
  } catch (err) {
    console.error("❌ Error sending action:", err);
    window.showNotification("API call failed");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const skipBtn = document.getElementById("skipIntroBtn");
  const introOverlay = document.getElementById("introOverlay");
  const mainMenu = document.getElementById("mainMenu");

  if (skipBtn && introOverlay && mainMenu) {
    skipBtn.addEventListener("click", () => {
      console.log("Skip clicked!");
      introOverlay.style.display = "none";  // ẩn intro
      mainMenu.style.display = "block";     // hiện menu chính
    });
  }

  // Nếu muốn auto chuyển khi video kết thúc:
  const introVideo = document.getElementById("introVideo");
  if (introVideo) {
    introVideo.addEventListener("ended", () => {
      introOverlay.style.display = "none";
      mainMenu.style.display = "block";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // ==== Skip Intro ====
  const skipBtn = document.getElementById("skipIntroBtn");
  const introOverlay = document.getElementById("introOverlay");
  const mainMenu = document.getElementById("mainMenu");
  const introVideo = document.getElementById("introVideo");

  if (skipBtn && introOverlay && mainMenu) {
    skipBtn.addEventListener("click", () => {
      introOverlay.style.display = "none";
      mainMenu.style.display = "block";
    });
  }

  if (introVideo) {
    introVideo.addEventListener("ended", () => {
      introOverlay.style.display = "none";
      mainMenu.style.display = "block";
    });
  }

  // ==== Main Menu buttons ====
  const customBtn = document.querySelector('[data-mode="custom"]');
  const realtimeBtn = document.querySelector('[data-mode="realtime"]');
  const recordsBtn = document.getElementById("recordsBtn");
  const authorBtn = document.getElementById("authorBtn");
  const exitBtn = document.getElementById("exitBtn");

  if (customBtn) {
    customBtn.addEventListener("click", () => {
      console.log("➡ Custom Mode clicked");
      window.location.href = "home.html"; // chuyển sang giao diện farm
    });
  }

  if (realtimeBtn) {
    realtimeBtn.addEventListener("click", () => {
      console.log("➡ Realtime Mode clicked");
      window.location.href = "home.html"; // hoặc trang khác
    });
  }

  if (recordsBtn) {
    recordsBtn.addEventListener("click", () => {
      console.log("➡ Records clicked");
      alert("Records page (chưa làm)");
    });
  }

  if (authorBtn) {
    authorBtn.addEventListener("click", () => {
      console.log("➡ Author clicked");
      alert("Tác giả: bạn 😁");
    });
  }

  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      console.log("➡ Exit clicked");
      window.close(); // sẽ không hoạt động trên trình duyệt, chỉ desktop app
      alert("Thoát game (demo)");
    });
  }
});
