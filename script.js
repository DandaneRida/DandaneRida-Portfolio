/* ===========================
   NAVBAR SCROLL EFFECT
=========================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(13, 13, 26, 0.98)';
  } else {
    navbar.style.background = 'rgba(13, 13, 26, 0.85)';
  }
});

/* ===========================
   MOBILE MENU
=========================== */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const icon = menuToggle.querySelector('i');
  icon.className = mobileMenu.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  menuToggle.querySelector('i').className = 'fas fa-bars';
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
    closeMobileMenu();
  }
});

/* ===========================
   ACTIVE NAV LINK
=========================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}`
      ? 'var(--gold)'
      : '';
  });
});

/* ===========================
   REVEAL ON SCROLL
=========================== */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger sibling reveals
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

/* ===========================
   SKILL BARS ANIMATION
=========================== */
const fills = document.querySelectorAll('.fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const width = target.getAttribute('data-w');
      target.style.width = width + '%';
      barObserver.unobserve(target);
    }
  });
}, { threshold: 0.5 });

fills.forEach(fill => barObserver.observe(fill));

/* ===========================
   CERT MODALS
=========================== */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on backdrop click
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.open').forEach(modal => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

/* ===========================
   CONTACT FORM
=========================== */
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.submit-btn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
    btn.disabled = true;

    // Simulate sending (replace with real EmailJS or backend call)
    setTimeout(() => {
      formNote.textContent = '✅ Message envoyé avec succès ! Je vous répondrai bientôt.';
      btn.innerHTML = 'Envoyer <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      contactForm.reset();
      setTimeout(() => { formNote.textContent = ''; }, 5000);
    }, 1500);
  });
}

/* ===========================
   SMOOTH HERO PARALLAX
=========================== */
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.2}px)`;
  }
});

/* ===========================
   TYPING CURSOR EFFECT (Hero role)
=========================== */
const roles = [
  'Ingénierie Logicielle & Systèmes Intelligents',
  'Développeur Web Full-Stack',
  'Passionné d\'Intelligence Artificielle',
  'Étudiant Ingénieur — ENSAM Meknès'
];
let roleIdx = 0;
let charIdx = 0;
let deleting = false;
const roleEl = document.querySelector('.hero-role');

function typeRole() {
  if (!roleEl) return;
  const current = roles[roleIdx];

  if (!deleting) {
    roleEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeRole, 2200);
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 40 : 70);
}

// Start typing after page load
window.addEventListener('load', () => {
  setTimeout(typeRole, 1200);
});