function togglePass() {
  const inp = document.getElementById('password');
  const btn = document.getElementById('toggle-pass');
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.textContent = inp.type === 'password' ? 'Показать' : 'Скрыть';
}

async function login() {
  const login    = document.getElementById('login').value.trim();
  const password = document.getElementById('password').value;
  ['login','password','general'].forEach(f => document.getElementById('err-'+f).textContent = '');

  if (!login)    { document.getElementById('err-login').textContent = 'Введите логин'; return; }
  if (!password) { document.getElementById('err-password').textContent = 'Введите пароль'; return; }

  const res  = await fetch('php/login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, password })
  });
  const data = await res.json();

  if (data.success) {
    sessionStorage.setItem('login', data.login);
    sessionStorage.setItem('role',  data.role);
    window.location.href = data.role === 'admin' ? 'admin.html' : 'index.html';
  } else {
    document.getElementById('err-general').textContent = data.error;
  }
}
