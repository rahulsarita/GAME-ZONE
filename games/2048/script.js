const board = document.getElementById("board");
const size = 4;
let cells = [];

function createEmptyBoard() {
  board.innerHTML = '';
  cells = [];
  for (let i = 0; i < size * size; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.textContent = '';
    board.appendChild(cell);
    cells.push(0);
  }
}

function drawBoard() {
  board.childNodes.forEach((cell, i) => {
    const val = cells[i];
    cell.textContent = val !== 0 ? val : '';
    cell.style.backgroundColor = getTileColor(val);
  });
}

function getTileColor(val) {
  const colors = {
    0: '#ccc', 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179',
    16: '#f59563', 32: '#f67c5f', 64: '#f65e3b',
    128: '#edcf72', 256: '#edcc61', 512: '#edc850',
    1024: '#edc53f', 2048: '#edc22e'
  };
  return colors[val] || '#3c3a32';
}

function addRandomTile() {
  let empty = cells.map((v, i) => v === 0 ? i : -1).filter(i => i !== -1);
  if (empty.length === 0) return;
  const idx = empty[Math.floor(Math.random() * empty.length)];
  cells[idx] = Math.random() < 0.9 ? 2 : 4;
}

function move(dir) {
  let moved = false;
  const get = (r, c) => cells[r * size + c];
  const set = (r, c, val) => cells[r * size + c] = val;

  for (let i = 0; i < size; i++) {
    let line = [];
    for (let j = 0; j < size; j++) {
      const val = dir === "left" || dir === "right" ? get(i, j) : get(j, i);
      if (val !== 0) line.push(val);
    }
    if (dir === "right" || dir === "down") line.reverse();
    for (let j = 0; j < line.length - 1; j++) {
      if (line[j] === line[j + 1]) {
        line[j] *= 2;
        line[j + 1] = 0;
        moved = true;
      }
    }
    line = line.filter(val => val !== 0);
    while (line.length < size) line.push(0);
    if (dir === "right" || dir === "down") line.reverse();
    for (let j = 0; j < size; j++) {
      const oldVal = dir === "left" || dir === "right" ? get(i, j) : get(j, i);
      const newVal = line[j];
      if (oldVal !== newVal) moved = true;
      dir === "left" || dir === "right" ? set(i, j, newVal) : set(j, i, newVal);
    }
  }

  if (moved) {
    addRandomTile();
    drawBoard();
  }
}

function startGame() {
  createEmptyBoard();
  addRandomTile();
  addRandomTile();
  drawBoard();
}

document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp": move("up"); break;
    case "ArrowDown": move("down"); break;
    case "ArrowLeft": move("left"); break;
    case "ArrowRight": move("right"); break;
  }
});

startGame();
