const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const box = 20;
const canvasSize = canvas.width;

let score = 0;
let snake = [{ x: 160, y: 200 }];
let food = randomPosition();
let dx = box;
let dy = 0;

// Function to get a random food position
function randomPosition() {
  return {
    x: Math.floor(Math.random() * (canvasSize / box)) * box,
    y: Math.floor(Math.random() * (canvasSize / box)) * box
  };
}

// Draw everything
function draw() {
  const isLightMode = document.body.classList.contains('light');
  const bgColor = getComputedStyle(document.body).getPropertyValue('--cell-bg');

  // Draw background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvasSize, canvasSize);

  // Draw snake
  ctx.fillStyle = 'lime';
  snake.forEach(part => ctx.fillRect(part.x, part.y, box, box));

  // Draw food with contrast color
  ctx.fillStyle = isLightMode ? 'blue' : 'red';
  ctx.fillRect(food.x, food.y, box, box);
}

// Update snake position
function moveSnake() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };

  // Check collision
  if (
    head.x < 0 || head.x >= canvasSize ||
    head.y < 0 || head.y >= canvasSize ||
    collision(head)
  ) {
    clearInterval(game);
    document.getElementById('status').textContent = "Game Over! Score: " + score;
    return;
  }

  // Add new head
  snake.unshift(head);

  // Eat food
  if (head.x === food.x && head.y === food.y) {
    score++;
    document.getElementById('score').textContent = score;
    food = randomPosition();
  } else {
    snake.pop();
  }
}

// Check if snake hits itself
function collision(head) {
  return snake.some(segment => segment.x === head.x && segment.y === head.y);
}

// Handle key press
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && dy === 0) {
    dx = 0; dy = -box;
  } else if (e.key === 'ArrowDown' && dy === 0) {
    dx = 0; dy = box;
  } else if (e.key === 'ArrowLeft' && dx === 0) {
    dx = -box; dy = 0;
  } else if (e.key === 'ArrowRight' && dx === 0) {
    dx = box; dy = 0;
  }
});

// Main loop
function gameLoop() {
  moveSnake();
  draw();
}

const game = setInterval(gameLoop, 150);
