const tableSelect = document.getElementById("tableSelect");
const startBtn = document.getElementById("startBtn");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");

const status = document.getElementById("status");
const questionBox = document.getElementById("questionBox");
const endBox = document.getElementById("endBox");

const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const bestScoreEl = document.getElementById("bestScore");
const questionText = document.getElementById("questionText");
const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");
const endMessage = document.getElementById("endMessage");

let selectedTable = 2;
let currentMultiplier = 1;
let score = 0;
let lives = 3;
let bestScore = Number(localStorage.getItem("bestScoreSA") || 0);

bestScoreEl.textContent = bestScore;

function randomMultiplier() {
  return Math.floor(Math.random() * 10) + 1;
}

function newQuestion() {
  currentMultiplier = randomMultiplier();
  questionText.textContent = `${selectedTable} × ${currentMultiplier} = ؟`;
  answerInput.value = "";
  answerInput.focus();
}

function startGame() {
  selectedTable = Number(tableSelect.value);
  score = 0;
  lives = 3;
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  feedback.textContent = "";
  feedback.className = "feedback";

  status.classList.remove("hidden");
  questionBox.classList.remove("hidden");
  endBox.classList.add("hidden");

  newQuestion();
}

function finishGame() {
  questionBox.classList.add("hidden");
  endBox.classList.remove("hidden");

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("bestScoreSA", String(bestScore));
    bestScoreEl.textContent = bestScore;
    endMessage.textContent = `نتيجتك ${score} 🎉 هذا أفضل إنجاز جديد!`;
  } else {
    endMessage.textContent = `نتيجتك ${score}. جرب مرة أخرى لتصبح بطل الضرب!`;
  }
}

function checkAnswer() {
  const value = Number(answerInput.value);
  const correct = selectedTable * currentMultiplier;

  if (Number.isNaN(value)) {
    feedback.textContent = "من فضلك اكتب رقمًا صحيحًا.";
    feedback.className = "feedback bad";
    return;
  }

  if (value === correct) {
    score += 1;
    scoreEl.textContent = score;
    feedback.textContent = "إجابة صحيحة! ممتاز 🌟";
    feedback.className = "feedback good";
  } else {
    lives -= 1;
    livesEl.textContent = lives;
    feedback.textContent = `إجابة غير صحيحة. الإجابة الصحيحة: ${correct}`;
    feedback.className = "feedback bad";
  }

  if (lives <= 0) {
    finishGame();
  } else {
    newQuestion();
  }
}

startBtn.addEventListener("click", startGame);
submitBtn.addEventListener("click", checkAnswer);
restartBtn.addEventListener("click", startGame);

answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkAnswer();
  }
});
