const $ = (s) => document.querySelector(s);
const root = document.documentElement, nav = $('#nav'), menu = $('#menu'), theme = $('#theme');

const label = () => { theme.textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark'; };
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  label();
});
label();

const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

const links = [...nav.querySelectorAll('a')];
function spy() {
  let current = '';
  links.forEach((a) => {
    if ($(a.hash).getBoundingClientRect().top <= innerHeight * 0.35) current = a.hash;
  });
  if (innerHeight + scrollY >= root.scrollHeight - 4) current = '#contact';
  links.forEach((a) => a.classList.toggle('on', a.hash === current));
}
addEventListener('scroll', spy, { passive: true });
spy();

$('#copy').addEventListener('click', async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    $('#said').textContent = 'Email copied';
  } catch (err) {
    $('#said').textContent = 'Copy failed. Select the address above.';
  }
});
