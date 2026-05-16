if (!sessionStorage.getItem('login')) window.location.href = 'login.html';

// Предвыбор услуги если пришли с главной (?id=1)
const preId = new URLSearchParams(location.search).get('id');
if (preId) document.getElementById('service').value = preId;

async function submitRequest() {
  const service_id = document.getElementById('service').value;
  const visit_date = document.getElementById('visit_date').value;
  const payment    = document.querySelector('input[name="payment"]:checked')?.value;

  ['service','date','payment','general'].forEach(f => document.getElementById('err-'+f).textContent = '');

  let ok = true;
  if (!service_id) { document.getElementById('err-service').textContent = 'Выберите услугу'; ok = false; }
  if (!visit_date) { document.getElementById('err-date').textContent = 'Выберите дату'; ok = false; }
  if (!payment)    { document.getElementById('err-payment').textContent = 'Выберите способ оплаты'; ok = false; }
  if (!ok) return;

  // Дата не в прошлом
  const today    = new Date(); today.setHours(0,0,0,0);
  const selected = new Date(visit_date);
  if (selected < today) {
    document.getElementById('err-date').textContent = 'Дата не может быть в прошлом'; return;
  }

  const res  = await fetch('php/request.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ service_id: parseInt(service_id), visit_date, payment })
  });
  const data = await res.json();

  if (data.success) {
    alert('Заявка подана успешно!');
    window.location.href = 'myrequests.html';
  } else {
    document.getElementById('err-general').textContent = data.error;
  }
}
