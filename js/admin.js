const uRole = sessionStorage.getItem('role');
if (!sessionStorage.getItem('login') || uRole !== 'admin') window.location.href = 'login.html';

function logout() {
  fetch('php/logout.php').then(() => { sessionStorage.clear(); window.location.href = 'login.html'; });
}

async function load() {
  const res  = await fetch('php/admin.php');
  const list = await res.json();

  document.getElementById('requests-list').innerHTML = list.map(r => `
    <tr>
      <td>${r.id}</td>
      <td>${r.login}</td>
      <td>${r.fio}</td>
      <td>${r.title}</td>
      <td>${r.visit_date}</td>
      <td>${r.payment}</td>
      <td>
        <select class="form-select form-select-sm" onchange="changeStatus(${r.id}, this.value)">
          <option ${r.status==='Новая'       ?'selected':''}>Новая</option>
          <option ${r.status==='В обработке' ?'selected':''}>В обработке</option>
          <option ${r.status==='Готово'      ?'selected':''}>Готово</option>
        </select>
      </td>
    </tr>
  `).join('');
}

async function changeStatus(id, status) {
  await fetch('php/admin.php', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, status })
  });
}

load();
