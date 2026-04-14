const form = document.querySelector('.form');
const error = document.getElementById('error');

form.addEventListener('submit', function(e) {
  const password = form.password.value;
  const repeat = form.repeat_password.value;

  if (password !== repeat) {
    e.preventDefault();
    error.textContent = 'Пароли не совпадают';
  } else {
    error.textContent = '';
  }
});