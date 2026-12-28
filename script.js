const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Navbar shadow on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 20));

// Close mobile menu after a link is clicked
const menu = document.getElementById('menu');
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// Typing animation
const roles = ['Java Full Stack Developer', 'Full Stack Developer', 'Problem Solver'];
const typed = document.getElementById('typed');
let role = 0, length = roles[0].length, deleting = true;
function type() {
  length += deleting ? -1 : 1;
  typed.textContent = roles[role].slice(0, length);
  let wait = deleting ? 40 : 80;
  if (!deleting && length === roles[role].length) { deleting = true; wait = 1800; }
  else if (deleting && length === 0) { deleting = false; role = (role + 1) % roles.length; }
  setTimeout(type, wait);
}
if (!reduceMotion) setTimeout(type, 2000);

// Reveal sections on scroll
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('show'); observer.unobserve(entry.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Project module tabs
const info = document.getElementById('module-info');
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed', 'false'); });
  tab.classList.add('active');
  tab.setAttribute('aria-pressed', 'true');
  info.textContent = tab.dataset.info;
  info.classList.remove('pop'); void info.offsetWidth; info.classList.add('pop');
}));

// Contact form: FormSubmit emails each message to Yamini
document.getElementById('contact-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector('button');
  const status = document.getElementById('form-status');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  button.disabled = true;
  status.textContent = 'Sending...';
  try {
    const response = await fetch('https://formsubmit.co/ajax/yaminiadapa18@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, message, _subject: 'Portfolio message from ' + name })
    });
    const data = await response.json();
    if (!response.ok || String(data.success) !== 'true') throw new Error(data.message);
    status.textContent = 'Message sent. Thank you!';
    form.reset();
  } catch (error) {
    status.textContent = 'Message not sent. Please email yaminiadapa18@gmail.com directly.';
  } finally {
    button.disabled = false;
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
