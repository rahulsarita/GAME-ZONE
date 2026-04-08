const board = document.getElementById("board");
const statusText = document.getElementById("status");

const emojis = ['🍎', '🚗', '🎲', '🐶', '🍕', '🎈', '⚽', '🌟'];
let cards = [...emojis, ...emojis]; // 8 pairs

let firstCard = null;
let lockBoard = false;

function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

function createBoard() {
  shuffle(cards).forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.dataset.index = index;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function flipCard(e) {
  if (lockBoard) return;
  const card = e.currentTarget;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;

  card.textContent = card.dataset.emoji;
  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
  } else {
    lockBoard = true;
    const secondCard = card;
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      resetTurn();
      checkWin();
    } else {
      setTimeout(() => {
        firstCard.textContent = "";
        secondCard.textContent = "";
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetTurn();
      }, 800);
    }
  }
}

function resetTurn() {
  firstCard = null;
  lockBoard = false;
}

function checkWin() {
  const matchedCards = document.querySelectorAll(".card.matched");
  if (matchedCards.length === cards.length) {
    statusText.textContent = "🎉 You Win! Restart to play again.";
  }
}

createBoard();
