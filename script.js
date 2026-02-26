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


const chartData = {
  labels: [
    "1","2","3","4","5","6","7","8","9","10",
    "11","12","13","14","15","16","17","18","19","20",
    "21","22","23","24","25","26","27","28","29","30"
  ],
  datasets: [
    {
      label: "Продажі за останній місяць",
      data: [
        150,220,180,200,250,300,280,350,400,380,
        420,450,500,550,600,650,700,750,800,850,
        900,950,1000,1050,1100,1150,1200,1250,1300,1350
      ],
      backgroundColor: "#2196f3",
      borderColor: "#2196f3",
      borderWidth: 2,
      fill: false,
      tension: 0.3
    }
  ]
};

const ctx = document.getElementById("sales-chart");

new Chart(ctx, {
  type: "line",
  data: chartData,
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});