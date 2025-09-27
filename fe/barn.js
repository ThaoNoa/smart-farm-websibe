console.log("Barn page init");

// Game reward system
const addGameReward = (action, module = 'barn') => {
  if (typeof window.addGameReward === "function") {
    const reward = window.addGameReward(action, module);
    return reward;
  }
  return { points: 10, money: 5 };
};

const notify = (msg) => {
  if (typeof window.showGameNotification === "function") return window.showGameNotification(msg);
  if (typeof window.showNotification === "function") return window.showNotification(msg);
  try { alert(msg); } catch (e) { console.log("Notify:", msg); }
};

// ================= Feed Mixing =================
const btnFeedMixing = document.getElementById("btn_feed_mixing");
const feedMixingImg = document.getElementById("feedMixingImg");

if (btnFeedMixing && feedMixingImg) {
  btnFeedMixing.addEventListener("click", async () => {
    feedMixingImg.style.display = "block";
    await doAction("barn", "feed_mixing");
    
    const reward = addGameReward("feed_mixing");
    if (reward.penalty) {
      notify(`⚠️ ${reward.penaltyReason} ${reward.money}💰 ${reward.points}⭐`, 'error');
    } else {
      notify(`Thức ăn đã được trộn! +${reward.money}💰 +${reward.points}⭐`);
    }

    setTimeout(() => {
      feedMixingImg.style.display = "none";
    }, 3000);
  });
}

// ================= Ventilation =================
const btnVentilation = document.getElementById("btn_ventilation");
const fanControl = document.getElementById("fanControl");
const closeFanControl = document.getElementById("closeFanControl");

if (btnVentilation && fanControl) {
  btnVentilation.addEventListener("click", () => {
    fanControl.style.display =
      fanControl.style.display === "flex" ? "none" : "flex";
  });
}

if (closeFanControl && fanControl) {
  closeFanControl.addEventListener("click", () => {
    fanControl.style.display = "none";
  });
}

// ================= Automatic Drinking =================
const btnDrinking = document.getElementById("btn_auto_drinking");
const drinkingPopup = document.getElementById("drinkingPopup");
const closeDrinkingPopup = document.getElementById("closeDrinkingPopup");
const saveDrinkingTime = document.getElementById("saveDrinkingTime");
const drinkingTime = document.getElementById("drinkingTime");
const drinkingOverlayImg = document.getElementById("drinkingOverlayImg");

if (btnDrinking && drinkingPopup && drinkingOverlayImg) {
  btnDrinking.addEventListener("click", () => {
    drinkingPopup.style.display = "block";
    drinkingOverlayImg.style.display = "block";
  });
}

if (closeDrinkingPopup && drinkingPopup) {
  closeDrinkingPopup.addEventListener("click", () => {
    drinkingPopup.style.display = "none";
  });
}

if (saveDrinkingTime && drinkingTime && drinkingOverlayImg) {
  saveDrinkingTime.addEventListener("click", async () => {
    const time = drinkingTime.value;
    if (time) {
      await doAction("barn", "auto_drinking");
      
      const reward = addGameReward("auto_drinking");
      if (reward.penalty) {
        notify(`⚠️ ${reward.penaltyReason} ${reward.money}💰 ${reward.points}⭐`, 'error');
      } else {
        notify(`Uống nước tự động lúc ${time} +${reward.money}💰 +${reward.points}⭐`);
      }
      
      drinkingPopup.style.display = "none";
      drinkingOverlayImg.style.display = "none";
    } else {
      alert("Please select a time!");
    }
  });
}

// ================= Automatic Conveyor Feeding =================
const btnConveyor = document.getElementById("btn_auto_conveyor");
const conveyorPopup = document.getElementById("conveyorPopup");
const closeConveyorPopup = document.getElementById("closeConveyorPopup");
const saveConveyorTime = document.getElementById("saveConveyorTime");
const conveyorTime = document.getElementById("conveyorTime");
const conveyorOverlayImg = document.getElementById("conveyorOverlayImg");

if (btnConveyor && conveyorPopup && conveyorOverlayImg) {
  btnConveyor.addEventListener("click", () => {
    conveyorPopup.style.display = "block";
    conveyorOverlayImg.style.display = "block";
  });
}

if (closeConveyorPopup && conveyorPopup) {
  closeConveyorPopup.addEventListener("click", () => {
    conveyorPopup.style.display = "none";
  });
}

if (saveConveyorTime && conveyorTime && conveyorOverlayImg) {
  saveConveyorTime.addEventListener("click", async () => {
    const time = conveyorTime.value;
    if (time) {
      await doAction("barn", "auto_conveyor");
      
      const reward = addGameReward("auto_conveyor");
      notify(`Băng tải cho ăn tự động lúc ${time} +${reward.money}💰 +${reward.points}⭐`);
      
      conveyorPopup.style.display = "none";
      conveyorOverlayImg.style.display = "none";
    } else {
      alert("Please select a time!");
    }
  });
}

// ================= Heating Light =================
const btnHeatingLight = document.getElementById("btn_heating_light");
const heatingLightOverlay = document.getElementById("heatingLightOverlay");

if (btnHeatingLight && heatingLightOverlay) {
  btnHeatingLight.addEventListener("click", async () => {
    const isVisible = heatingLightOverlay.style.display === "block";
    heatingLightOverlay.style.display = isVisible ? "none" : "block";
    await doAction("barn", "heating_light");
    
    const reward = addGameReward("heating_light");
    notify(`${isVisible ? "Tắt đèn sưởi" : "Bật đèn sưởi"} +${reward.money}💰 +${reward.points}⭐`);
  });
}

// ================= Automatic Shower =================
const btnShower = document.getElementById("btn_auto_shower");
const showerOverlay = document.getElementById("showerOverlay");

if (btnShower && showerOverlay) {
  btnShower.addEventListener("click", async () => {
    showerOverlay.style.display = "block";
    await doAction("barn", "shower");
    
    const reward = addGameReward("shower");
    notify(`Đã bật hệ thống tắm! +${reward.money}💰 +${reward.points}⭐`);

    setTimeout(() => {
      showerOverlay.style.display = "none";
    }, 3000);
  });
}
