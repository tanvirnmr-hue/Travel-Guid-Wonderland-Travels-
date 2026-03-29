// Custom cursor logic
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; 
  mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.transform = `translate(${followerX - 18}px, ${followerY - 18}px)`;
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .dest-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform += ' scale(1.8)';
    follower.style.transform += ' scale(1.4)';
  });
});

// Navbar scroll behavior
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Intersection Observer for scroll reveal animations
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// Count up animation for hero stats
function countUp(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { 
      el.textContent = target.toLocaleString(); 
      clearInterval(timer); 
    }
    else el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('[data-count]').forEach(el => {
      countUp(el, parseInt(el.dataset.count));
    });
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

// Destination filtering logic
function filterDest(region, btn) {
  document.querySelectorAll('.dest-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.dest-card').forEach(card => {
    const cardRegion = card.dataset.region;
    if (region === 'all' || cardRegion === region) {
      card.style.opacity = '1';
      card.style.transform = 'scale(1)';
      card.style.pointerEvents = 'auto';
    } else {
      card.style.opacity = '0.2';
      card.style.transform = 'scale(0.97)';
      card.style.pointerEvents = 'none';
    }
    card.style.transition = 'opacity 0.4s, transform 0.4s';
  });
}

// Toast notification display
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// Newsletter subscription handling
function subscribeNewsletter() {
  const emailInput = document.getElementById('nlEmail');
  const email = emailInput.value;
  if (!email || !email.includes('@')) {
    showToast('Please enter a valid email address 📧');
    return;
  }
  showToast('Welcome to Wanderland! 🌍 Check your inbox!');
  emailInput.value = '';
}

// Handle Enter key for newsletter
document.getElementById('nlEmail').addEventListener('keydown', e => {
  if (e.key === 'Enter') subscribeNewsletter();
});

// Mobile menu placeholder
document.getElementById('hamburger').addEventListener('click', () => {
  showToast('Mobile menu coming soon!');
});

// Simple parallax effect on hero background shapes
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('.shape').forEach((s, i) => {
    s.style.transform = `translateY(${y * (0.1 + i * 0.05)}px)`;
  });
});

