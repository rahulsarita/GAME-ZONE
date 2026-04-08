const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");
const result = document.getElementById("result");

const cellSize = 40;
const rows = 8;
const cols = 8;

const maze = [
  [0,0,0,1,0,0,0,0],
  [1,1,0,1,0,1,1,0],
  [0,0,0,1,0,1,0,0],
  [0,1,1,1,0,1,0,1],
  [0,0,0,0,0,1,0,0],
  [1,0,1,1,1,1,1,0],
  [0,0,0,0,0,0,0,0],
  [0,1,1,1,1,1,1,2], // 2 is goal
];

let player = { x: 0, y: 0 };

function drawMaze() {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let cell = maze[y][x];
      if (cell === 1) {
        ctx.fillStyle = "#444";
      } else if (cell === 2) {
        ctx.fillStyle = "#00ff00"; // goal
      } else {
        ctx.fillStyle = "#eee";
      }
      ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
    }
  }
}

function drawPlayer() {
  ctx.fillStyle = "#00bfff";
  ctx.fillRect(player.x * cellSize + 8, player.y * cellSize + 8, cellSize - 16, cellSize - 16);
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawMaze();
  drawPlayer();
}

function movePlayer(dx, dy) {
  const newX = player.x + dx;
  const newY = player.y + dy;

  if (newX >= 0 && newX < cols && newY >= 0 && newY < rows && maze[newY][newX] !== 1) {
    player.x = newX;
    player.y = newY;
    render();

    if (maze[player.y][player.x] === 2) {
      result.textContent = "🎉 You reached the goal!";
      result.style.display = "block";
    }
  }
}

function startGame() {
  player = { x: 0, y: 0 };
  result.style.display = "none";
  render();
}

document.addEventListener("keydown", (e) => {
  if (result.style.display === "block") return;
  switch (e.key) {
    case "ArrowUp": movePlayer(0, -1); break;
    case "ArrowDown": movePlayer(0, 1); break;
    case "ArrowLeft": movePlayer(-1, 0); break;
    case "ArrowRight": movePlayer(1, 0); break;
  }
});

startGame();
