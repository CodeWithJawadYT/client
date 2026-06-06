// Year in footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Hamburger menu
const ham     = document.getElementById('ham');
const hamIcon = document.getElementById('hamIcon');
const mobMenu = document.getElementById('mobMenu');

ham.addEventListener('click', () => {
  const open = mobMenu.classList.toggle('open');
  hamIcon.className = open ? 'fa-solid fa-x' : 'fa-solid fa-bars';
  document.body.style.overflow = open ? 'hidden' : '';
});

// Smooth scroll + close mobile menu on link click
document.querySelectorAll('.mob-menu a, .nav-links a').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      mobMenu.classList.remove('open');
      hamIcon.className = 'fa-solid fa-bars';
      document.body.style.overflow = '';
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Scroll reveal animation
const obs = new IntersectionObserver((entries) => {
  entries.forEach((en, i) => {
    if (en.isIntersecting) {
      setTimeout(() => en.target.classList.add('visible'), i * 60);
      obs.unobserve(en.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));