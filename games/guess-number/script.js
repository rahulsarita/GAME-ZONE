let randomNumber = null;
let chancesLeft = 5;

function startGame() {
  const lower = parseInt(document.getElementById("lower").value);
  const upper = parseInt(document.getElementById("upper").value);

  if (isNaN(lower) || isNaN(upper) || lower >= upper) {
    alert("Please enter valid lower and upper limits.");
    return;
  }

  randomNumber = Math.floor(Math.random() * (upper - lower + 1)) + lower;
  chancesLeft = 5;

  document.getElementById("rangeText").textContent = `${lower} and ${upper}`;
  document.getElementById("guessSection").style.display = "block";
  document.getElementById("message").textContent = "";
  document.getElementById("result").style.display = "none";
  document.getElementById("chances").textContent = chancesLeft;
}

function checkGuess() {
  if (randomNumber === null) return;

  const guess = parseInt(document.getElementById("guessInput").value);
  const message = document.getElementById("message");
  const result = document.getElementById("result");

  if (isNaN(guess)) {
    message.textContent = "Please enter a valid number.";
    return;
  }

  chancesLeft--;
  document.getElementById("chances").textContent = chancesLeft;

  if (guess === randomNumber) {
    result.textContent = `🎉 Correct! The number was ${randomNumber}`;
    result.style.display = "block";
    document.getElementById("guessSection").style.display = "none";
  } else if (chancesLeft === 0) {
    result.textContent = `❌ Game Over! The number was ${randomNumber}`;
    result.style.display = "block";
    document.getElementById("guessSection").style.display = "none";
  } else {
    message.textContent = guess > randomNumber ? "Too High!" : "Too Low!";
  }
}
