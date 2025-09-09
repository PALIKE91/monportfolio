/* Petit script pour fermer le menu mobile si vous en ajoutez un plus tard */
const links = document.querySelectorAll('nav a');

links.forEach(link => {
  link.addEventListener('click', () => {
    // Optionnel : fermer un éventuel menu burger
    // menu.classList.remove('open');
  });
});

/* Effet de scroll highlight (optionnel) */
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');

  sections.forEach((sec, idx) => {
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    if (scrollPos >= offset && scrollPos < offset + height) {
      navLinks.forEach(link => link.classList.remove('active'));
      navLinks[idx] && navLinks[idx].classList.add('active');
    }
  });
});

// Récupération des éléments
const form = document.getElementById('contactForm');
const submitBtn = document.querySelector('.glow-btn');
const btnText = document.getElementById('btnText');
const spinner = document.getElementById('spinner');
const msgBox = document.getElementById('formMsg');

// Soumission asynchrone
form.addEventListener('submit', async (e) => {
  e.preventDefault();           // 1. empêche le rechargement
  setLoading(true);             // 2. animation

  const data = new FormData(form);

  try {
    const res = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { Accept: 'application/json' }
    });

    if (res.ok) {
      showMsg('Message envoyé ✔ Merci !', 'success');
      form.reset();
    } else {
      showMsg('Erreur lors de l’envoi.', 'error');
    }
  } catch (err) {
    showMsg('Problème réseau.', 'error');
  } finally {
    setLoading(false);
  }
});

/* ---------- helpers ---------- */
function setLoading(isLoading) {
  submitBtn.disabled = isLoading;
  spinner.classList.toggle('hidden', !isLoading);
  btnText.textContent = isLoading ? 'Envoi…' : 'Envoyer';
}

function showMsg(text, type) {
  msgBox.textContent = text;
  msgBox.className = `form-msg ${type}`;
  setTimeout(() => (msgBox.textContent = ''), 5000);
}