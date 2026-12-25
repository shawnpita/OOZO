// Replace with your real business email before publishing.
const BUSINESS_EMAIL = 'hello@example.com';
// WhatsApp number: digits only, starting 256 (no + and no leading 0)
const WHATSAPP_NUMBER = '256XXXXXXXXX';
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const $ = s => document.querySelector(s);
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = waLink('Hello OZO, I would like a cleaning quote.');
  a.target = '_blank';
  a.rel = 'noopener';
});
document.querySelectorAll('[data-tel]').forEach(a => a.href = 'tel:+' + WHATSAPP_NUMBER);
document.querySelectorAll('[data-email]').forEach(a => a.href = 'mailto:' + BUSINESS_EMAIL);
// Email options stay hidden until a real address replaces the placeholder
if (BUSINESS_EMAIL.endsWith('@example.com'))
  document.querySelectorAll('[data-email], #email-link, button[value="email"]').forEach(el => el.hidden = true);
$('#date').min = new Date().toLocaleDateString('en-CA');
const menu = $('.menu-toggle'), nav = $('#navigation');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

$('#email-link').textContent = BUSINESS_EMAIL;
$('#email-link').href = 'mailto:' + BUSINESS_EMAIL;
$('#year').textContent = new Date().getFullYear();

// Choosing a service row pre-fills the form
document.querySelectorAll('[data-service]').forEach(r =>
  r.addEventListener('click', () => $('#service').value = r.dataset.service));

const links = [...nav.querySelectorAll('a:not(.btn)')];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = $('header');
const hero = $('#home');
function onScroll() {
  const heroBottom = hero.getBoundingClientRect().bottom;
  header.classList.toggle('is-scrolled', heroBottom <= header.offsetHeight + 2);
  let current = 'home';
  document.querySelectorAll('main section[id]').forEach(s => {
    if (s.getBoundingClientRect().top <= innerHeight * .35) current = s.id;
  });
  links.forEach(a => a.classList.toggle('active', a.hash === '#' + current));
  // Vacuum and mop drift as you scroll
  if (!still) document.querySelectorAll('[data-drift]').forEach(el => {
    const box = el.parentElement.getBoundingClientRect();
    const offset = box.top + box.height / 2 - innerHeight / 2;
    el.style.transform = `translateY(${offset * el.dataset.drift}px)`;
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Bucket leans toward the mouse
if (!still) addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  $('.par').style.transform = `translate(${(e.clientX / innerWidth - .5) * 24}px, ${(e.clientY / innerHeight - .5) * 16}px)`;
});

$('#quote-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const byEmail = e.submitter?.value === 'email';
  const body = ['Hello OZO, I would like a quote.', `Name: ${f.get('name')}`, `Service: ${f.get('service')}`,
    `Area: ${f.get('area')}`, f.get('date') && `Preferred day: ${f.get('date')}`,
    f.get('email') && `Email: ${f.get('email')}`, `Details: ${f.get('message')}`].filter(Boolean).join('\n');
  $('#form-status').textContent = `Opening ${byEmail ? 'your email app' : 'WhatsApp'}. Press send there to finish.`;
  if (byEmail) location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent('Cleaning quote: ' + f.get('service'))}&body=${encodeURIComponent(body)}`;
  else window.open(waLink(body), '_blank', 'noopener');
});

// Photo slideshow
const slides = [...document.querySelectorAll('.slides img')];
const dots = $('.dots'), pause = $('.pause'), box = $('.slides');
let current = 0, paused = still, timer, startX = 0;
function show(n) {
  current = (n + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('on', k === current));
  [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === current));
}
function play() {
  clearInterval(timer);
  pause.textContent = paused ? 'Play' : 'Pause';
  if (!paused) timer = setInterval(() => show(current + 1), 5000);
}
slides.forEach((_, k) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', 'Photo ' + (k + 1));
  b.onclick = () => { show(k); play(); };
  dots.append(b);
});
pause.onclick = () => { paused = !paused; play(); };
box.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
box.addEventListener('touchend', e => {
  const moved = e.changedTouches[0].clientX - startX;
  if (Math.abs(moved) > 40) { show(current + (moved < 0 ? 1 : -1)); play(); }
});
show(0);
play();

// Restore the navbar divider when the hero leaves the viewport.
const siteHeader = document.querySelector('header');
const heroSection = document.querySelector('.hero');
function updateHeaderGlass() {
  if (!siteHeader) return;
  const scrolled = heroSection
    ? heroSection.getBoundingClientRect().bottom <= siteHeader.offsetHeight
    : window.scrollY > 8;
  siteHeader.classList.toggle('nav-scrolled', scrolled);
}
window.addEventListener('scroll', updateHeaderGlass, { passive: true });
window.addEventListener('resize', updateHeaderGlass);
window.addEventListener('pageshow', updateHeaderGlass);
updateHeaderGlass();


// Mobile navigation: hide completely on downward scroll; reveal on upward scroll.
const mobileNav = matchMedia('(max-width: 860px)');
let lastNavY = Math.max(0, scrollY), navDirection = 0, navTravel = 0;
function revealMobileNav() {
  siteHeader.classList.remove('nav-hidden');
}
function mobileNavScroll() {
  const y = Math.max(0, scrollY);
  const delta = y - lastNavY;
  lastNavY = y;
  if (!mobileNav.matches || nav.classList.contains('open') || y < 80) {
    revealMobileNav(); navTravel = 0; navDirection = 0; return;
  }
  if (!delta) return;
  const direction = Math.sign(delta);
  if (direction !== navDirection) { navTravel = 0; navDirection = direction; }
  navTravel += Math.abs(delta);
  if (navTravel >= 12) {
    siteHeader.classList.toggle('nav-hidden', direction > 0);
    navTravel = 0;
  }
}
addEventListener('scroll', mobileNavScroll, { passive: true });
addEventListener('resize', () => { revealMobileNav(); lastNavY = Math.max(0, scrollY); });
addEventListener('pageshow', () => { revealMobileNav(); lastNavY = Math.max(0, scrollY); });
menu.addEventListener('click', revealMobileNav);
siteHeader.addEventListener('focusin', revealMobileNav);
