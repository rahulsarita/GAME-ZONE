const board = document.getElementById("board");
const statusText = document.getElementById("status");

const rows = 6;
const cols = 7;
let currentPlayer = "red";
let gameOver = false;

const grid = Array.from({ length: rows }, () => Array(cols).fill(null));

function createBoard() {
  board.innerHTML = "";
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.addEventListener("click", () => dropDisc(col));
      board.appendChild(cell);
    }
  }
}

function dropDisc(col) {
  if (gameOver) return;

  for (let row = rows - 1; row >= 0; row--) {
    if (!grid[row][col]) {
      grid[row][col] = currentPlayer;
      updateCell(row, col);
      if (checkWinner(row, col)) {
        statusText.textContent = `Player ${currentPlayer === "red" ? "1" : "2"} Wins! 🎉`;
        gameOver = true;
      } else if (grid.flat().every(cell => cell)) {
        statusText.textContent = "It's a Draw!";
        gameOver = true;
      } else {
        currentPlayer = currentPlayer === "red" ? "yellow" : "red";
        statusText.textContent = `Player ${currentPlayer === "red" ? "1's" : "2's"} Turn (${currentPlayer === "red" ? "🔴" : "🟡"})`;
      }
      break;
    }
  }
}

function updateCell(row, col) {
  const index = row * cols + col;
  const cell = board.children[index];
  cell.classList.add(currentPlayer);
}

function checkWinner(r, c) {
  const directions = [
    [0, 1], [1, 0], [1, 1], [1, -1]
  ];

  for (let [dr, dc] of directions) {
    let count = 1;
    count += countDirection(r, c, dr, dc);
    count += countDirection(r, c, -dr, -dc);
    if (count >= 4) return true;
  }
  return false;
}

function countDirection(r, c, dr, dc) {
  let count = 0;
  let color = grid[r][c];
  r += dr;
  c += dc;

  while (r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === color) {
    count++;
    r += dr;
    c += dc;
  }
  return count;
}

createBoard();
