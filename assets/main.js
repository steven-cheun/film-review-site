const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (toggle && navigation) {
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);
}
document.querySelectorAll('[data-year]').forEach(element => {
  element.textContent = String(new Date().getFullYear());
});

const themeRoot = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
if (themeButton) {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () => themeRoot.dataset.theme || (systemDark.matches ? 'dark' : 'light');
  function renderTheme() {
    const dark = currentTheme() === 'dark';
    const label = dark ? 'Day mode' : 'Night mode';
    themeButton.querySelector('.tt-icon').textContent = dark ? '☀' : '☾';
    themeButton.querySelector('.tt-text').textContent = label;
    themeButton.setAttribute('aria-label', 'Switch to ' + label.toLowerCase());
    themeButton.hidden = false;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(themeRoot).getPropertyValue('--paper').trim();
  }
  themeButton.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    themeRoot.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (error) { /* private mode: choice just won't persist */ }
    renderTheme();
  });
  systemDark.addEventListener('change', renderTheme);
  renderTheme();
}

const essayForProgress = document.querySelector('.essay');
if (essayForProgress) {
  const track = document.createElement('div');
  track.className = 'read-progress';
  track.setAttribute('aria-hidden', 'true');
  const bar = document.createElement('div');
  bar.className = 'read-progress-bar';
  track.appendChild(bar);
  document.body.prepend(track);
  let scheduled = false;
  function updateProgress() {
    scheduled = false;
    const rect = essayForProgress.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    const done = scrollable > 0 ? -rect.top / scrollable : (rect.top < 0 ? 1 : 0);
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, done)) + ')';
  }
  function requestUpdate() {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(updateProgress); }
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateProgress();
}
