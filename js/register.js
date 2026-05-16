// Показать/скрыть пароль
function togglePass() {
  const inp = document.getElementById('password');
  const btn = document.getElementById('toggle-pass');
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.textContent = inp.type === 'password' ? 'Показать' : 'Скрыть';
}

// МАСКА ТЕЛЕФОНА — автоформатирование +7(XXX)XXX-XX-XX
document.getElementById('phone').addEventListener('input', function(e) {
  let val = this.value.replace(/\D/g, ''); // оставляем только цифры
  if (val.startsWith('7')) val = val.slice(1);
  if (val.startsWith('8')) val = val.slice(1);

  let result = '+7(';
  if (val.length > 0) result += val.slice(0, 3);
  if (val.length >= 3) result += ')' + val.slice(3, 6);
  if (val.length >= 6) result += '-' + val.slice(6, 8);
  if (val.length >= 8) result += '-' + val.slice(8, 10);
  this.value = result;
});

async function register() {
  const fio      = document.getElementById('fio').value.trim();
  const login    = document.getElementById('login').value.trim();
  const password = document.getElementById('password').value;
  const phone    = document.getElementById('phone').value.trim();
  const email    = document.getElementById('email').value.trim();

  // Сброс ошибок
  ['fio','login','password','phone','email','general'].forEach(f =>
    document.getElementById('err-'+f).textContent = ''
  );

  let ok = true;

  // ФИО: только кириллица и пробелы
  if (!fio || !/^[а-яёА-ЯЁ\s]+$/u.test(fio)) {
    document.getElementById('err-fio').textContent = 'ФИО: только кириллица и пробелы'; ok = false;
  }
  // Логин: латиница + цифры, мин. 6
  if (!/^[a-zA-Z0-9]{6,}$/.test(login)) {
    document.getElementById('err-login').textContent = 'Логин: латиница и цифры, мин. 6 символов'; ok = false;
  }
  // Пароль: мин. 8 символов
  if (password.length < 8) {
    document.getElementById('err-password').textContent = 'Пароль: минимум 8 символов'; ok = false;
  }
  // Телефон: +7(XXX)XXX-XX-XX
  if (!/^\+7\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(phone)) {
    document.getElementById('err-phone').textContent = 'Телефон: +7(XXX)XXX-XX-XX'; ok = false;
  }
  // Email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('err-email').textContent = 'Неверный формат email'; ok = false;
  }

  if (!ok) return;

  const res  = await fetch('php/register.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fio, login, password, phone, email })
  });
  const data = await res.json();

  if (data.success) {
    alert('Регистрация успешна!');
    window.location.href = 'login.html';
  } else {
    document.getElementById('err-general').textContent = data.error;
  }
}
