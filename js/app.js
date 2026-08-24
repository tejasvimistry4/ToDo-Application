startApp();

function startApp() {
  initClock();
  Controller.init();
}

function initClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const now = new Date();

  setText(
    "time",
    now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  );

  setText("date", now.toDateString());
}

function getElement(id) {
  return document.getElementById(id);
}

function setText(id, text) {
  getElement(id).textContent = text;
}

function addClick(element, callback) {
  element.addEventListener("click", callback);
}
