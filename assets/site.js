'use strict';

const languages = document.querySelector('.languages');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!languages.contains(event.target)) languages.open = false;
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (languages.open) {
    languages.open = false;
    languages.querySelector('summary').focus();
  }
  if (nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
for (const link of languages.querySelectorAll('a')) {
  link.addEventListener('click', () => { link.hash = location.hash; });
}

const shots = document.querySelectorAll('[data-image]');
for (const step of document.querySelectorAll('[data-shot]')) {
  step.addEventListener('toggle', () => {
    if (!step.open) return;
    for (const shot of shots) shot.hidden = shot.dataset.image !== step.dataset.shot;
  });
}

const viewer = document.querySelector('#viewer');
if (viewer) {
  const body = viewer.querySelector('.viewer-content');
  const title = viewer.querySelector('strong');
  for (const link of document.querySelectorAll('[data-film], [data-zoom]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || !viewer.showModal) return;
      event.preventDefault();
      const film = link.dataset.film;
      viewer.querySelector('p').hidden = !film;
      if (film) {
        body.replaceChildren(document.getElementById(film).content.cloneNode(true));
        title.textContent = link.textContent.trim();
      } else {
        const image = new Image();
        image.src = link.href;
        image.alt = title.textContent = link.querySelector('img').alt;
        body.replaceChildren(image);
      }
      viewer.showModal();
      if (film) body.querySelector('video').play().catch(() => { /* Native controls remain available. */ });
    });
  }
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  viewer.onclose = () => {
    body.querySelector('video')?.pause();
    body.replaceChildren();
  };
}

// Keep the prior site's opt-in preference. No analytics library, cookies or
// pageview before an affirmative choice, including with storage blocked.
const consent = document.querySelector('#consent');
const note = document.querySelector('.consent-note');
const id = document.body.dataset.analytics;
let choice;
try { choice = localStorage.getItem('ga-consent'); } catch { /* opt out by default */ }
function enableAnalytics() {
  if (!id || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true, cookie_flags: 'secure;samesite=strict' });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}
function choose(value) {
  if (!['granted', 'denied'].includes(value)) return;
  choice = value;
  note.hidden = true;
  try { localStorage.setItem('ga-consent', value); } catch { /* current page only */ }
  if (value === 'granted') {
    window[`ga-disable-${id}`] = false;
    enableAnalytics();
  } else {
    window[`ga-disable-${id}`] = true;
    for (const key of ['_ga', `_ga_${id?.slice(2)}`]) {
      for (const domain of ['', '; Domain=organizer.flipfocus.nl', '; Domain=flipfocus.nl']) {
        document.cookie = `${key}=; Max-Age=0; Path=/${domain}`;
      }
    }
  }
}
if (choice === 'granted') enableAnalytics();
note.hidden = choice === 'granted' || choice === 'denied';
for (const button of document.querySelectorAll('[data-choice]')) {
  button.onclick = () => choose(button.dataset.choice);
}
for (const button of document.querySelectorAll('[data-cookie-settings]')) {
  button.onclick = () => {
    consent.returnValue = '';
    consent.showModal();
  };
}
consent.onclose = () => choose(consent.returnValue);
