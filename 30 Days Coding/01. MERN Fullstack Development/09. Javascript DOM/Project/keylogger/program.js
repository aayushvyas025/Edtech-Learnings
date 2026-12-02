document.addEventListener("DOMContentLoaded", () => {
  const keyEventDisplay = document.getElementById("general-event");
  const specificKeyDisplay = document.getElementById("specific-key");

  const startBtn = document.getElementById("start-btn");
  const endBtn = document.getElementById("end-btn");

  function clearDisplay() {
     specificKeyDisplay.innerHTML = "";
    keyEventDisplay.innerHTML = "";
  }

  function handleKeyDown(e) {
    clearDisplay();
    specificKeyDisplay.textContent = `Key ${e.key} pressed down`;
    keyEventDisplay.textContent = `Key is down`;
  }
  function handleKeyUp(e) {
     clearDisplay();
     specificKeyDisplay.textContent = `Key ${e.key} pressed up`;
     keyEventDisplay.textContent = `key is up`;
  }

  startBtn.addEventListener("click", () => {
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
  });

  endBtn.addEventListener("click", () => {
    document.removeEventListener("keydown", handleKeyDown);
    document.removeEventListener("keyup", handleKeyUp);
    specificKeyDisplay.textContent = "";
    keyEventDisplay.textContent = "";
  });
});
