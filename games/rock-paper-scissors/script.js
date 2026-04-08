const resultDisplay = document.getElementById('result');
const choices = ['Rock', 'Paper', 'Scissors'];

document.querySelectorAll('.choice-btn').forEach(button => {
  button.addEventListener('click', () => {
    const userChoice = button.dataset.choice;
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    const result = getResult(userChoice, computerChoice);

    resultDisplay.innerHTML = `
      You chose <strong>${userChoice}</strong><br>
      Computer chose <strong>${computerChoice}</strong><br>
      <strong>${result}</strong>
    `;
  });
});

function getResult(user, computer) {
  if (user === computer) return "It's a Draw!";
  if (
    (user === 'Rock' && computer === 'Scissors') ||
    (user === 'Paper' && computer === 'Rock') ||
    (user === 'Scissors' && computer === 'Paper')
  ) {
    return "You Win!";
  }
  return "You Lose!";
}
