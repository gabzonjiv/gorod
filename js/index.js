const uLogin = sessionStorage.getItem('login');
const uRole  = sessionStorage.getItem('role');
if (!uLogin) window.location.href = 'login.html';

document.getElementById('user-info').textContent = uLogin;
if (uRole === 'admin') document.getElementById('admin-link').style.display = 'inline-block';

function logout() {
  fetch('php/logout.php').then(() => { sessionStorage.clear(); window.location.href = 'login.html'; });
}

// Слайдер
let cur = 0;
const slides = document.querySelectorAll('.slide');
const dots   = document.querySelectorAll('.dot');
function goSlide(n) {
  slides[cur].classList.remove('active'); dots[cur].classList.remove('active');
  cur = n;
  slides[cur].classList.add('active'); dots[cur].classList.add('active');
}
setInterval(() => goSlide((cur + 1) % slides.length), 3000);

// Карточки услуг
const services = [
  { id: 1, title: 'Замена паспорта',      icon: '🪪', desc: 'Замена паспорта гражданина РФ' },
  { id: 2, title: 'Справка о несудимости', icon: '📄', desc: 'Справка об отсутствии судимости' },
  { id: 3, title: 'Выписка из ЕГРН',      icon: '🏠', desc: 'Выписка из реестра недвижимости' },
];

document.getElementById('services-grid').innerHTML = services.map(s => `
  <div class="col-md-4">
    <div class="card h-100 shadow-sm">
      <div class="card-body text-center">
        <div style="font-size:48px;margin-bottom:12px;">${s.icon}</div>
        <h5 class="card-title fw-bold">${s.title}</h5>
        <p class="card-text text-muted">${s.desc}</p>
        <a href="request.html?id=${s.id}" class="btn btn-primary mt-2">Записаться</a>
      </div>
    </div>
  </div>
`).join('');
