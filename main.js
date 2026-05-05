let allEmployers = [];

async function loadEmployers() {
  const res = await fetch('data.json');
  const data = await res.json();
  allEmployers = data.employers;
  renderCards(allEmployers);
  populateDistrictFilter();
}

function populateDistrictFilter() {
  const districts = [...new Set(allEmployers.map(e => e.district))].sort();
  const select = document.getElementById('filter-district');
  districts.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d;
    select.appendChild(opt);
  });
}

function applyFilters() {
  const district = document.getElementById('filter-district').value;
  const type = document.getElementById('filter-type').value;
  const filtered = allEmployers.filter(e => {
    return (district === '' || e.district === district) &&
           (type === '' || e.type === type);
  });
  renderCards(filtered);
}

function renderCards(employers) {
  const grid = document.getElementById('cards-grid');
  grid.innerHTML = '';
  if (employers.length === 0) {
    grid.innerHTML = '<p class="no-results">Hech narsa topilmadi.</p>';
    return;
  }
  employers.forEach(e => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <span class="card-badge ${e.type === 'maktab' ? 'badge-maktab' : 'badge-korxona'}">
        ${e.type === 'maktab' ? 'Maktab' : 'Korxona'}
      </span>
      <h3>${e.name}</h3>
      <p class="card-district">📍 ${e.district}</p>
      <p class="vacancies-count">🔖 ${e.vacancies.length} ta bo'sh o'rin</p>
      <a href="detail.html?id=${e.id}" class="btn btn-secondary">Batafsil</a>
    `;
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  loadEmployers();
  document.getElementById('filter-district').addEventListener('change', applyFilters);
  document.getElementById('filter-type').addEventListener('change', applyFilters);
});
