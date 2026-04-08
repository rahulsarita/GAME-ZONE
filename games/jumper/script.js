const dino = document.getElementById('dino');
const cactus = document.getElementById('cactus');
const status = document.getElementById('status');

let isJumping = false;
let gameOver = false;

function jump() {
  if (isJumping || gameOver) return;
  isJumping = true;
  dino.classList.add('jump');
  setTimeout(() => {
    dino.classList.remove('jump');
    isJumping = false;
  }, 600);
}

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    jump();
  }
});

function checkCollision() {
  const dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
  const cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("left"));

  if (cactusLeft > 40 && cactusLeft < 80 && dinoTop < 40) {
    status.textContent = "Game Over! Press Restart.";
    cactus.style.animation = "none";
    cactus.style.left = cactusLeft + "px";
    gameOver = true;
  } else if (!gameOver) {
    requestAnimationFrame(checkCollision);
  }
}

requestAnimationFrame(checkCollision);
