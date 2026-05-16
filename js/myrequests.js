if (!sessionStorage.getItem('login')) window.location.href = 'login.html';

const badgeClass = {
  'Новая':       'badge-new',
  'В обработке': 'badge-processing',
  'Готово':      'badge-done',
};

async function load() {
  const res  = await fetch('php/request.php');
  const list = await res.json();
  const el   = document.getElementById('list');

  if (!list.length) {
    el.innerHTML = `
      <div class="text-center text-muted py-5">
        <p>У вас пока нет заявок.</p>
        <a href="request.html" class="btn btn-primary">Подать заявку</a>
      </div>`;
    return;
  }

  el.innerHTML = list.map(r => `
    <div class="request-card">
      <div class="d-flex justify-content-between align-items-start">
        <div>
          <h5 class="fw-bold mb-1">${r.title}</h5>
          <div class="text-muted small">
            📅 Дата визита: ${r.visit_date}<br>
            💳 Оплата: ${r.payment}<br>
            🕐 Подана: ${r.created}
          </div>
        </div>
        <span class="badge ${badgeClass[r.status] || 'badge-new'} px-3 py-2">${r.status}</span>
      </div>
    </div>
  `).join('');
}
load();
