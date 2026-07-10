document.getElementById('year').textContent = new Date().getFullYear();

// Header scroll state
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Skill meter fill on scroll
const meters = document.querySelectorAll('.meter-fill');
const meterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const val = entry.target.getAttribute('data-value');
      entry.target.style.width = val + '%';
      meterIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
meters.forEach(m => meterIO.observe(m));

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- PROGRESS BAR PERTUMBUHAN ---------- */
const progressFill = document.getElementById('growthProgressFill');
const progressLeaf = document.getElementById('growthProgressLeaf');
function updateProgress(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if(progressFill) progressFill.style.width = pct + '%';
  if(progressLeaf) progressLeaf.style.left = pct + '%';
}
window.addEventListener('scroll', updateProgress);
updateProgress();

/* ---------- COUNTER ANGKA HERO ---------- */
const statEls = document.querySelectorAll('.hero-stats strong');
const statIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const raw = el.textContent.trim();
      const num = parseInt(raw.replace(/\D/g,''), 10);
      const suffix = raw.replace(/[0-9]/g,'');
      if(!isNaN(num) && !prefersReduced){
        let current = 0;
        const duration = 1000;
        const start = performance.now();
        function tick(now){
          const progress = Math.min((now - start) / duration, 1);
          current = Math.floor(progress * num);
          el.textContent = current + suffix;
          if(progress < 1) requestAnimationFrame(tick);
          else el.textContent = num + suffix;
        }
        requestAnimationFrame(tick);
      }
      statIO.unobserve(el);
    }
  });
}, { threshold: 0.6 });
statEls.forEach(el => statIO.observe(el));

/* ---------- PARALLAX HALUS PADA ILUSTRASI HERO ---------- */
const heroSection = document.querySelector('.hero');
const heroVisual = document.querySelector('.hero-visual');
if(heroSection && heroVisual && !prefersReduced && window.matchMedia('(pointer:fine)').matches){
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroVisual.style.transform = `translate(${x * 16}px, ${y * 14}px)`;
  });
  heroSection.addEventListener('mouseleave', () => {
    heroVisual.style.transform = 'translate(0,0)';
  });
}

/* ---------- TILT LEMBUT PADA KARTU PROYEK ---------- */
if(!prefersReduced && window.matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---------- PARTIKEL DAUN AMBIEN ---------- */
const ambientContainer = document.getElementById('ambientLeaves');
if(ambientContainer && !prefersReduced){
  const leafPath = 'M12 22C12 22 5 18 5 11C5 6 8 3 12 2C16 3 19 6 19 11C19 18 12 22 12 22Z';
  const total = 10;
  for(let i = 0; i < total; i++){
    const leaf = document.createElementNS('http://www.w3.org/2000/svg','svg');
    leaf.setAttribute('viewBox','0 0 24 24');
    leaf.classList.add('ambient-leaf');
    leaf.innerHTML = `<path d="${leafPath}" fill="currentColor"/>`;
    const left = Math.random() * 100;
    const duration = 14 + Math.random() * 16;
    const delay = Math.random() * 20;
    const size = 12 + Math.random() * 14;
    leaf.style.left = left + 'vw';
    leaf.style.width = size + 'px';
    leaf.style.height = size + 'px';
    leaf.style.animationDuration = duration + 's';
    leaf.style.animationDelay = '-' + delay + 's';
    ambientContainer.appendChild(leaf);
  }
}

/* ---------- PRELOADER ---------- */
const preloader = document.getElementById('preloader');
window.addEventListener('load', () => {
  setTimeout(() => { if(preloader) preloader.classList.add('hidden'); }, 500);
});
setTimeout(() => { if(preloader) preloader.classList.add('hidden'); }, 3000);

/* ---------- KURSOR CUSTOM ---------- */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
if(cursorDot && cursorRing && window.matchMedia('(pointer:fine)').matches){
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });
  function animateRing(){
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
  document.querySelectorAll('a, button, .skill-card, .project-card, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.classList.add('hovering');
      cursorRing.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('hovering');
      cursorRing.classList.remove('hovering');
    });
  });
}

/* ---------- HIGHLIGHT MENU AKTIF SAAT SCROLL ---------- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const navIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
sections.forEach(sec => navIO.observe(sec));

/* ---------- TOMBOL KEMBALI KE ATAS ---------- */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if(backToTop) backToTop.classList.toggle('show', window.scrollY > 600);
});
if(backToTop){
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
}

/* ---------- EFEK MAGNETIC PADA TOMBOL ---------- */
if(!prefersReduced && window.matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left) - rect.width / 2;
      const y = (e.clientY - rect.top) - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

/* ---------- LEAF BURST SAAT FORM DIKIRIM ---------- */
const contactForm = document.querySelector('.contact-form');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    if(prefersReduced) return;
    const rect = contactForm.querySelector('button[type="submit"]').getBoundingClientRect();
    const leafPath = 'M12 22C12 22 5 18 5 11C5 6 8 3 12 2C16 3 19 6 19 11C19 18 12 22 12 22Z';
    const colors = ['#9FD8B8','#2D6A4F','#D9F2E3','#6FA98B'];
    for(let i = 0; i < 18; i++){
      const piece = document.createElementNS('http://www.w3.org/2000/svg','svg');
      piece.setAttribute('viewBox','0 0 24 24');
      piece.classList.add('leaf-burst-piece');
      piece.innerHTML = `<path d="${leafPath}" fill="${colors[i % colors.length]}"/>`;
      piece.style.left = (rect.left + rect.width / 2) + 'px';
      piece.style.top = (rect.top + rect.height / 2) + 'px';
      document.body.appendChild(piece);
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 100;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 40;
      const rot = Math.random() * 360;
      piece.animate([
        { transform:'translate(0,0) rotate(0deg)', opacity:1 },
        { transform:`translate(${dx}px, ${dy}px) rotate(${rot}deg)`, opacity:0 }
      ], { duration: 900 + Math.random() * 500, easing:'cubic-bezier(0.22,1,0.36,1)' })
      .onfinish = () => piece.remove();
    }
  });
}