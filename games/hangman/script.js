const words = ['apple', 'banana', 'orange', 'grapes', 'mango'];
let selectedWord = '';
let guessedLetters = [];
let maxWrong = 6;
let wrongGuesses = 0;

const wordDisplay = document.getElementById('wordDisplay');
const letterButtons = document.getElementById('letterButtons');
const statusDisplay = document.getElementById('status');

function startGame() {
  selectedWord = words[Math.floor(Math.random() * words.length)];
  guessedLetters = [];
  wrongGuesses = 0;
  statusDisplay.textContent = "Guess the word!";
  displayWord();
  renderButtons();
}

function displayWord() {
  const display = selectedWord
    .split('')
    .map(letter => (guessedLetters.includes(letter) ? letter : '_'))
    .join(' ');
  wordDisplay.textContent = display;

  if (!display.includes('_')) {
    statusDisplay.textContent = '🎉 You Won!';
    disableAllButtons();
  }
}

function renderButtons() {
  letterButtons.innerHTML = '';
  for (let i = 65; i <= 90; i++) {
    const letter = String.fromCharCode(i).toLowerCase();
    const btn = document.createElement('button');
    btn.textContent = letter;
    btn.className = 'letter-btn';
    btn.disabled = guessedLetters.includes(letter);
    btn.onclick = () => handleGuess(letter);
    letterButtons.appendChild(btn);
  }
}

function handleGuess(letter) {
  guessedLetters.push(letter);
  if (!selectedWord.includes(letter)) {
    wrongGuesses++;
    if (wrongGuesses >= maxWrong) {
      statusDisplay.textContent = `💀 Game Over! Word was "${selectedWord}"`;
      disableAllButtons();
      return;
    }
  }
  displayWord();
  renderButtons();
}

function disableAllButtons() {
  const buttons = document.querySelectorAll('.letter-btn');
  buttons.forEach(btn => btn.disabled = true);
}

window.addEventListener('DOMContentLoaded', startGame);
