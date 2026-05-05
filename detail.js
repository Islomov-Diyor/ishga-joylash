async function loadDetail() {
  requireAuth();
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  if (!id) {
    window.location.href = 'employers.html';
    return;
  }

  const res = await fetch('data.json');
  const data = await res.json();
  const employer = data.employers.find(e => e.id === id);

  if (!employer) {
    window.location.href = 'employers.html';
    return;
  }

  document.title = `${employer.name} — Qashqadaryo`;
  document.getElementById('employer-name').textContent = employer.name;
  document.getElementById('employer-badge').textContent = employer.type === 'maktab' ? 'Maktab' : 'Korxona';
  document.getElementById('employer-badge').className = `card-badge ${employer.type === 'maktab' ? 'badge-maktab' : 'badge-korxona'}`;
  document.getElementById('employer-district').textContent = employer.district;
  document.getElementById('employer-address').textContent = employer.address;
  document.getElementById('employer-phone').textContent = employer.phone;

  const vacList = document.getElementById('vacancies-list');
  employer.vacancies.forEach(v => {
    const li = document.createElement('li');
    li.textContent = v;
    vacList.appendChild(li);
  });

  document.getElementById('apply-btn').href = `apply.html?id=${employer.id}`;
}

document.addEventListener('DOMContentLoaded', loadDetail);
