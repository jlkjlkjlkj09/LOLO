// Toggle password visibility and simple form handling
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('togglePass');
  const pwd = document.getElementById('password');
  const form = document.querySelector('.login-form');

  if (toggle && pwd) {
    toggle.addEventListener('click', function () {
      if (pwd.type === 'password') {
        pwd.type = 'text';
        toggle.textContent = '🙈';
        toggle.setAttribute('title', 'Hide password');
      } else {
        pwd.type = 'password';
        toggle.textContent = '👁️';
        toggle.setAttribute('title', 'Show password');
      }
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const password = pwd.value || '';
      if (!username) {
        alert('Please enter your username.');
        return;
      }
      if (password.length < 4) {
        alert('Password must be at least 4 characters.');
        return;
      }
      // Placeholder behaviour: show success message
      alert('Login submitted (demo) — username: ' + username);
    });
  }
});
