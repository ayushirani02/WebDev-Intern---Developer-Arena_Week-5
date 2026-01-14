/* --- Theme Switcher --- */

const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeBtn ? themeBtn.querySelector('i') : null;

// Check Local Storage
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
  body.classList.add('light-mode');
  if(icon) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  }
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    // Toggle Icon
    if (body.classList.contains('light-mode')) {
      if(icon) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      }
      localStorage.setItem('theme', 'light');
    } else {
      if(icon) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
      localStorage.setItem('theme', 'dark');
    }
  });
}
