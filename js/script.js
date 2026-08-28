/* ---------- mobile nav ---------- */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ---------- gallery tabs ---------- */
const gtabs = document.querySelectorAll('.gtab');
const panels = document.querySelectorAll('.gallery-panel');
function openTab(name){
  gtabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  panels.forEach(p => p.classList.toggle('active', p.dataset.panel === name));
}
gtabs.forEach(t => t.addEventListener('click', () => openTab(t.dataset.tab)));
document.querySelectorAll('[data-open-tab]').forEach(el => {
  el.addEventListener('click', () => setTimeout(() => openTab(el.dataset.openTab), 350));
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- modal de preview ---------- */
const modalOverlay = document.getElementById('modalOverlay');
const modalIframe = document.getElementById('modalIframe');
const modalLabel = document.getElementById('modalLabel');

document.querySelectorAll('[data-view]').forEach(btn => {
  btn.addEventListener('click', () => {
    const path = btn.dataset.view;
    modalIframe.src = path;
    modalLabel.textContent = path;
    modalOverlay.classList.add('open');
  });
});
function closeModal(){ modalOverlay.classList.remove('open'); modalIframe.src=''; }
document.getElementById('modalClose').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ---------- forms ---------- */

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const form = this;
  const data = new FormData(form);

  fetch('https://formspree.io/f/xoeabbnn', {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  })
  .then(response => {
    if (response.ok) {
      form.reset();
      document.getElementById('formOk').style.display = 'block';
    } else {
      alert('Ops, algo deu errado. Tente novamente.');
    }
  })
  .catch(() => alert('Erro de rede. Verifique sua conexão.'));
});
