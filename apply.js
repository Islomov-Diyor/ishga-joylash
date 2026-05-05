// EmailJS sozlamalari — o'z ma'lumotlaringizni kiriting
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

let currentEmployer = null;

async function loadApplyPage() {
  requireAuth();
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  if (!id) {
    window.location.href = 'employers.html';
    return;
  }

  const res = await fetch('data.json');
  const data = await res.json();
  currentEmployer = data.employers.find(e => e.id === id);

  if (!currentEmployer) {
    window.location.href = 'employers.html';
    return;
  }

  document.getElementById('apply-target').textContent =
    `${currentEmployer.name} — ${currentEmployer.district}`;
  document.title = `Ariza — ${currentEmployer.name}`;
}

async function handleApply(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const alertEl = document.getElementById('apply-alert');
  btn.disabled = true;
  btn.textContent = 'Yuborilmoqda...';

  const templateParams = {
    from_name: document.getElementById('apply-name').value.trim(),
    from_phone: document.getElementById('apply-phone').value.trim(),
    speciality: document.getElementById('apply-speciality').value.trim(),
    message: document.getElementById('apply-message').value.trim(),
    employer_name: currentEmployer.name,
    to_email: currentEmployer.email,
  };

  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);
    alertEl.className = 'alert alert-success';
    alertEl.textContent = "Arizangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanishadi.";
    alertEl.style.display = 'block';
    document.getElementById('apply-form').reset();
    btn.textContent = 'Yuborildi ✓';
  } catch (err) {
    alertEl.className = 'alert alert-error';
    alertEl.textContent = "Xatolik yuz berdi. Qaytadan urinib ko'ring.";
    alertEl.style.display = 'block';
    btn.disabled = false;
    btn.textContent = 'Ariza yuborish';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadApplyPage();
  document.getElementById('apply-form').addEventListener('submit', handleApply);
});
