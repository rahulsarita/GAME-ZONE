const toggle = document.getElementById('themeToggle');
const clickSound = new Audio('assets/click.mp3');

function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);

  // Optional: if you want to explicitly toggle navbar dark class too
  document.querySelectorAll('.navbar').forEach(nav => {
    nav.classList.toggle('dark', isDark);
  });
}

toggle.addEventListener('change', (e) => {
  const isDark = e.target.checked;
  applyTheme(isDark);
  clickSound.play();
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Load saved theme
window.addEventListener('DOMContentLoaded', () => {
  const theme = localStorage.getItem('theme');
  const isDark = theme === 'dark';
  toggle.checked = isDark;
  applyTheme(isDark);
});
