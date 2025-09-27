// greenhouse.js — init an toàn, không phụ thuộc pageInit
(function () {
  function initGreenhouse() {
    console.log("initGreenhouse");

    const notify = (msg) => {
      if (typeof window.showNotification === "function") return window.showNotification(msg);
      try { alert(msg); } catch (e) { console.log("Notify:", msg); }
    };
    const callAction = async (module, action) => {
      if (typeof window.doAction === "function") {
        try { await window.doAction(module, action); }
        catch (e) { console.warn("doAction error", e); }
      } else {
        console.warn("doAction not defined yet:", module, action);
      }
    };

    // helper schedule if needed (kept simple)
    function scheduleAt(timeStr, fn) {
      if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return null;
      const [hh, mm] = timeStr.split(":").map((n) => parseInt(n, 10));
      const now = new Date();
      let scheduled = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
      if (scheduled <= now) scheduled.setDate(scheduled.getDate() + 1);
      const delay = scheduled.getTime() - now.getTime();
      return setTimeout(fn, delay);
    }

    // ================= Curtain =================
const btnCurtain = document.getElementById("btn_open_close_curtain");
const curtainOverlay = document.getElementById("curtainOverlay");
if (btnCurtain && curtainOverlay) {
  btnCurtain.addEventListener("click", async () => {
    const isOpen = curtainOverlay.style.display === "block";
    curtainOverlay.style.display = isOpen ? "none" : "block";
    await callAction("greenhouse", "toggle_curtain");
    notify(isOpen ? "Đã đóng rèm!" : "Đã mở rèm!");
  });
}

// ================= Heating Light =================
const btnHeatingLight = document.getElementById("btn_heating_light");
const lightOverlay = document.getElementById("lightOverlay");

if (btnHeatingLight && lightOverlay) {
  let mode = 0; // 0 = tắt, 1 = bình thường, 2 = mạnh

  btnHeatingLight.addEventListener("click", async () => {
    if (mode === 0) {
      // Bật ở mức bình thường
      lightOverlay.style.display = "block";
      lightOverlay.style.opacity = 0.2;
      mode = 1;
      await callAction("greenhouse", "heating_light_normal");
    } else if (mode === 1) {
      // Chuyển sang mức mạnh
      lightOverlay.style.display = "block";
      lightOverlay.style.opacity = 0.5;
      mode = 2;
      await callAction("greenhouse", "heating_light_strong");
    } else {
      // Tắt
      lightOverlay.style.display = "none";
      mode = 0;
      await callAction("greenhouse", "heating_light_off");
    }
  });
}


    // ================= Irrigation =================
    const btnIrrigation = document.getElementById("btn_irrigation");
    if (btnIrrigation) {
      btnIrrigation.addEventListener("click", async () => {
        await callAction("greenhouse", "irrigate");
        notify("Đã tưới nước!");
      });
    }

    // ================= Fertilizer =================
    const btnFertilizer = document.getElementById("btn_fertilizer");
    if (btnFertilizer) {
      btnFertilizer.addEventListener("click", async () => {
        await callAction("greenhouse", "fertilize");
        notify("Đã bón phân!");
      });
    }

    // reset functions still global (keep compatibility)
    window.resetIrrigation = function () {
      if (typeof window.doAction === "function") window.doAction("greenhouse", "reset_irrigation");
      notify("Đã reset tưới nước");
    };
    window.resetFertilizer = function () {
      if (typeof window.doAction === "function") window.doAction("greenhouse", "reset_fertilizer");
      notify("Đã reset bón phân");
    };

  } // initGreenhouse

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGreenhouse);
  } else {
    initGreenhouse();
  }
})();
