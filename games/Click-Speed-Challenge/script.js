const box = document.getElementById('clickBox');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const statusEl = document.getElementById('status');

let clicks = 0;
let timeLeft = 30;
let gameActive = true;

const interval = setInterval(() => {
  if (timeLeft > 0) {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;
  } else {
    clearInterval(interval);
    gameActive = false;
    statusEl.textContent = `Time's up! Final Clicks: ${clicks}`;
    box.style.pointerEvents = 'none';
  }
}, 1000);

box.addEventListener('click', () => {
  if (!gameActive) return;
  clicks++;
  scoreEl.textContent = `Clicks: ${clicks}`;
});
