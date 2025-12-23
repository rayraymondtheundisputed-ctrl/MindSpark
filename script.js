let points = Number(localStorage.getItem("points")) || 0;
document.getElementById("points").innerText = points;

let savedName = localStorage.getItem("name");
if (savedName) {
  document.getElementById("welcome").innerText = "Welcome, " + savedName;
}

// 🔥 QUIZZES (ADD MORE HERE)
let questions = [
  { q: "2 + 2 = ?", o: ["4", "5"], c: 0 },
  { q: "3 + 6 = ?", o: ["9", "8"], c: 0 },
  { q: "5 × 4 = ?", o: ["20", "25"], c: 0 },
  { q: "12 ÷ 3 = ?", o: ["4", "6"], c: 0 },
  { q: "15 − 7 = ?", o: ["8", "9"], c: 0 },
  { q: "6 × 6 = ?", o: ["36", "30"], c: 0 },
  { q: "9 + 8 = ?", o: ["17", "18"], c: 0 },
  { q: "20 ÷ 5 = ?", o: ["4", "5"], c: 0 },
  { q: "14 − 6 = ?", o: ["8", "7"], c: 0 },
  { q: "7 × 3 = ?", o: ["21", "24"], c: 0 },
  { q: "18 ÷ 2 = ?", o: ["9", "8"], c: 0 },
  { q: "10 + 15 = ?", o: ["25", "20"], c: 0 },
  { q: "16 − 9 = ?", o: ["7", "6"], c: 0 },
  { q: "8 × 5 = ?", o: ["40", "45"], c: 0 },
  { q: "30 ÷ 6 = ?", o: ["5", "6"], c: 0 }
];

let current = 0;
let timeLeft = 10;
let timer;

function saveName() {
  let name = document.getElementById("nameInput").value;
  localStorage.setItem("name", name);
  document.getElementById("welcome").innerText = "Welcome, " + name;
}

function loadQuestion() {
  if (current >= questions.length) {
    alert("🎉 Quiz Complete! Well done!");
    return;
  }

  timeLeft = 10;
  document.getElementById("time").innerText = timeLeft;

  document.getElementById("question").innerText = questions[current].q;
  document.getElementById("btn0").innerText = questions[current].o[0];
  document.getElementById("btn1").innerText = questions[current].o[1];

  clearInterval(timer);
  timer = setInterval(countDown, 1000);
}

function countDown() {
  timeLeft--;
  document.getElementById("time").innerText = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(timer);
    current++;
    loadQuestion();
  }
}

function checkAnswer(choice) {
  clearInterval(timer);

  if (choice === questions[current].c) {
    points += 10;
    alert("✅ Correct! +10");
  } else {
    alert("❌ Wrong");
  }

  updatePoints();
  current++;
  loadQuestion();
}

function doublePoints() {
  points *= 2;
  alert("🚀 Points Doubled!");
  updatePoints();
}

function updatePoints() {
  document.getElementById("points").innerText = points;
  localStorage.setItem("points", points);
}

loadQuestion();