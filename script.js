const { alert, notice, error } = PNotify;
const keys = [
  "q", "w", "e", "r", "t",
  "y", "u", "i", "o", "p"
];

let currentKeyIndex = 0;

const keyElement = document.getElementById("key");
const statusElement = document.getElementById("status");
const newGameBtn = document.getElementById("new-game");

function setCurrentKey() {
  keyElement.textContent = keys[currentKeyIndex];
}

function startNewGame() {
  currentKeyIndex = 0;

  keys.sort(() => Math.random() - 0.5);

  setCurrentKey();

  statusElement.textContent = "Гра розпочалась!";

  notice({
    text: "Нова гра розпочалась!",
    type: "success"
  });
}

document.addEventListener("keydown", function (event) {
  const pressedKey = event.key.toLowerCase();
  const currentKey = keys[currentKeyIndex];

  if (pressedKey === currentKey) {
    currentKeyIndex++;

    if (currentKeyIndex >= keys.length) {
      notice({
        text: "Вітаю! Ти виграв!",
        type: "success"
      });
      statusElement.textContent = "Гра завершена!";
      return;
    }

    setCurrentKey();

  } else {
    error({
      text: `Помилка! Ти натиснув "${pressedKey}"`,
      type: "error"
    });
  }
});

document.addEventListener("keypress", function (event) {
  event.preventDefault();
});

newGameBtn.addEventListener("click", startNewGame);