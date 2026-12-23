const backdrop = document.getElementById('modalBackdrop');
const form = document.getElementById('requestForm');
const serviceSelect = document.getElementById('serviceSelect');
const modalTitle = document.getElementById('modalTitle');
const modalIntro = document.getElementById('modalIntro');
const successMessage = document.getElementById('successMessage');

function openModal(service = 'Консультация') {
  form.hidden = false;
  successMessage.hidden = true;
  serviceSelect.value = [...serviceSelect.options].some(o => o.value === service || o.text === service) ? service : 'Консультация';
  modalTitle.textContent = service === 'Консультация' ? 'Давайте знакомиться.' : `Petly поможет: ${service.toLowerCase()}.`;
  modalIntro.textContent = service === 'Консультация' ? 'Оставьте заявку, и мы поможем сориентироваться.' : 'Расскажите, что вам нужно — оставьте заявку в демонстрационной форме.';
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => backdrop.querySelector('input')?.focus(), 50);
}
function closeModal() {
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.getElementById('loginBtn').addEventListener('click', () => openModal('Консультация'));
document.getElementById('profileBtn').addEventListener('click', () => openModal('Профиль питомца'));
document.querySelectorAll('[data-service]').forEach(card => card.addEventListener('click', () => openModal(card.dataset.service)));
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('successClose').addEventListener('click', closeModal);
backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a => a.addEventListener('click', () => document.getElementById('mainNav').classList.remove('open')));
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const requests = JSON.parse(localStorage.getItem('petlyRequests') || '[]');
  requests.push({ ...data, createdAt: new Date().toISOString() });
  localStorage.setItem('petlyRequests', JSON.stringify(requests));
  form.hidden = true;
  successMessage.hidden = false;
});
