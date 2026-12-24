const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.navigation');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.querySelector('span').textContent = open ? '−' : '+';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.querySelector('span').textContent = '+';
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.expand-button').forEach(button => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.dataset.target);
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    button.setAttribute('aria-expanded', String(willOpen));
    button.innerHTML = willOpen ? 'Close case study <span>−</span>' : (button.dataset.target.includes('poorvika') || button.dataset.target.includes('esports') ? 'Explore experience <span>↗</span>' : 'Explore case study <span>↗</span>');
    if (willOpen) panel.scrollIntoView({behavior:'smooth', block:'nearest'});
  });
});

document.querySelectorAll('.copy-code').forEach(button => {
  button.addEventListener('click', async () => {
    const text = button.dataset.copy.replaceAll('&#10;', '\\n');
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied ✓';
      setTimeout(() => button.textContent = 'Copy query', 1600);
    } catch {
      button.textContent = 'Select query to copy';
    }
  });
});
