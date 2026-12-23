const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const header = document.querySelector('.masthead');
// Track only links to sections on this page. The CV opens a separate document.
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#bars');
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia('(max-width: 830px)').addEventListener('change', () => setMenu(false));

// Keep the current section visible in the navigation, including the short final section.
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const edge = header.offsetHeight + 40;
  const index = atEnd ? sections.length - 1 :
    Math.max(0, sections.filter(section => section.getBoundingClientRect().top <= edge).length - 1);
  if (links[index].hasAttribute('aria-current')) return;
  for (const link of links) link.removeAttribute('aria-current');
  links[index].setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', markSection, {passive: true});
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);
document.querySelectorAll('details').forEach(item => item.addEventListener('toggle', markSection));

const cite = document.querySelector('#cite');
const dialog = document.querySelector('#citation');
const reference = document.querySelector('#reference');
const statusText = document.querySelector('#copy-status');
if (typeof dialog.showModal === 'function') {
  document.querySelector('#bib').hidden = true;
  cite.hidden = false;
  cite.addEventListener('click', () => {
    statusText.textContent = '';
    dialog.showModal();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.querySelector('#copy-citation').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(reference.textContent.trim());
      statusText.textContent = 'Citation copied.';
    } catch {
      window.getSelection().selectAllChildren(reference);
      statusText.textContent = 'Citation selected. Use your device’s Copy command.';
    }
  });
}
