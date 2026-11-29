// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle (remembers choice per browser)
document.getElementById('theme-toggle').addEventListener('click', () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = isDark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Rotating words in the hero tagline
const words = ['on time', 'with agile teams', 'with clear goals', 'with less risk'];
const rotator = document.getElementById('rotator');
let i = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    i = (i + 1) % words.length;
    rotator.textContent = words[i];
  }, 2200);
}

// Reveal sections on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.section').forEach((el) => { el.classList.add('reveal'); io.observe(el); });
