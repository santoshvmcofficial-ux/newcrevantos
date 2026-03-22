/* ================================================
   CREVANTOS.COM — Main JavaScript
   ================================================ */

'use strict';

// ── THEME ──────────────────────────────────────
(function initTheme() {
  const saved = localStorage.getItem('crv-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('crv-theme', next);
  updateThemeIcon();
}

function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.innerHTML = isDark ? '☀️' : '🌙';
    btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });
}

// ── NAVBAR ─────────────────────────────────────
function initNav() {
  const nav = document.getElementById('nav');
  const ham = document.querySelector('.ham');
  const links = document.querySelector('.nav-links');
  if (!nav) return;

  // Scroll behavior
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
  if (window.scrollY > 30) nav.classList.add('scrolled');

  // Hamburger
  if (ham && links) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      links.classList.toggle('open');
      document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
    });
  }

  // Active link
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const cleanHref = href.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
    if (cleanHref === path || (path !== '/' && cleanHref !== '/' && path.startsWith(cleanHref))) {
      a.classList.add('active');
    }
  });

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    if (links && links.classList.contains('open') && !nav.contains(e.target)) {
      links.classList.remove('open');
      ham && ham.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ── SCROLL REVEAL ──────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.rev, .rev-s');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

// ── COUNTER ANIMATION ──────────────────────────
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const start = performance.now();
  const isFloat = target.toString().includes('.');
  const numTarget = parseFloat(target);
  
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = numTarget * ease;
    el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const raw = el.getAttribute('data-count');
        const suffix = el.getAttribute('data-suffix') || '';
        animateCounter(el, raw, suffix);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// ── FAQ ACCORDION ──────────────────────────────
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = q.classList.contains('open');
      
      // Close all
      document.querySelectorAll('.faq-q.open').forEach(oq => {
        oq.classList.remove('open');
        oq.closest('.faq-item').querySelector('.faq-a').classList.remove('open');
      });
      
      // Open clicked if was closed
      if (!isOpen) {
        q.classList.add('open');
        answer.classList.add('open');
      }
    });
  });
}

// ── BLOG SEARCH & FILTER ───────────────────────
function initBlogSearch() {
  const searchInput = document.getElementById('blog-search');
  const filterBtns = document.querySelectorAll('.cat-filter');
  const cards = document.querySelectorAll('.blog-card-wrap');
  if (!searchInput && !filterBtns.length) return;

  let activeCategory = 'all';
  let searchTerm = '';

  function filterCards() {
    cards.forEach(card => {
      const category = (card.getAttribute('data-category') || '').toLowerCase();
      const text = card.textContent.toLowerCase();
      const catMatch = activeCategory === 'all' || category === activeCategory.toLowerCase();
      const searchMatch = !searchTerm || text.includes(searchTerm.toLowerCase());
      card.style.display = catMatch && searchMatch ? '' : 'none';
    });
    updateNoResults();
  }

  function updateNoResults() {
    const noRes = document.getElementById('no-results');
    if (!noRes) return;
    const visible = [...cards].some(c => c.style.display !== 'none');
    noRes.style.display = visible ? 'none' : 'block';
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      filterCards();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-cat') || 'all';
      filterCards();
    });
  });
}

// ── PAGINATION ─────────────────────────────────
function initPagination() {
  const pagBtns = document.querySelectorAll('.pag-btn');
  pagBtns.forEach(btn => {
    if (!btn.classList.contains('active')) {
      btn.addEventListener('click', function() {
        pagBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        window.scrollTo({ top: document.getElementById('blog-list')?.offsetTop - 100 || 0, behavior: 'smooth' });
      });
    }
  });
}

// ── CONTACT FORM ───────────────────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.innerHTML = '<span>✓ Message Sent!</span>';
      btn.style.background = 'linear-gradient(125deg, #06d6a0, #059669)';
      form.reset();
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.disabled = false;
        btn.style.background = '';
      }, 3000);
    }, 1500);
  });
}

// ── NEWSLETTER FORM ────────────────────────────
function initNewsletter() {
  document.querySelectorAll('.nl-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const input = form.querySelector('input');
      const orig = btn.innerHTML;
      btn.innerHTML = '<span>✓ Subscribed!</span>';
      btn.style.background = 'linear-gradient(125deg, #06d6a0, #059669)';
      input.value = '';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
      }, 3000);
    });
  });
}

// ── ADMIN PANEL ────────────────────────────────
function initAdmin() {
  const adminBar = document.getElementById('admin-bar');
  const toggleBtn = document.getElementById('admin-toggle');
  
  if (!adminBar) return;
  
  // Check if admin mode was previously enabled
  const adminEnabled = sessionStorage.getItem('crv-admin') === 'true';
  if (adminEnabled) enableAdmin();
  
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const active = document.body.classList.contains('admin-on');
      active ? disableAdmin() : enableAdmin();
    });
  }
}

function enableAdmin() {
  const adminBar = document.getElementById('admin-bar');
  if (!adminBar) return;
  document.body.classList.add('admin-on');
  adminBar.classList.add('show');
  sessionStorage.setItem('crv-admin', 'true');
  
  // Make editable elements
  document.querySelectorAll('[data-editable]').forEach(el => {
    el.setAttribute('contenteditable', 'true');
  });
}

function disableAdmin() {
  const adminBar = document.getElementById('admin-bar');
  document.body.classList.remove('admin-on');
  if (adminBar) adminBar.classList.remove('show');
  sessionStorage.setItem('crv-admin', 'false');
  document.querySelectorAll('[contenteditable]').forEach(el => {
    el.removeAttribute('contenteditable');
  });
}

function saveEdits() {
  const saved = {};
  document.querySelectorAll('[data-editable]').forEach(el => {
    const key = el.getAttribute('data-editable');
    saved[key] = el.innerHTML;
  });
  localStorage.setItem('crv-edits', JSON.stringify(saved));
  
  // Show feedback
  const btn = document.getElementById('save-edits-btn');
  if (btn) {
    btn.textContent = '✓ Saved!';
    setTimeout(() => btn.textContent = 'Save Changes', 2000);
  }
}

function loadSavedEdits() {
  const saved = localStorage.getItem('crv-edits');
  if (!saved) return;
  try {
    const edits = JSON.parse(saved);
    Object.entries(edits).forEach(([key, val]) => {
      const el = document.querySelector(`[data-editable="${key}"]`);
      if (el) el.innerHTML = val;
    });
  } catch(e) {}
}

// ── HERO CHART ANIMATION ───────────────────────
function animateBars() {
  const bars = document.querySelectorAll('.hbar');
  const heights = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95];
  bars.forEach((bar, i) => {
    setTimeout(() => {
      bar.style.height = (heights[i % heights.length]) + '%';
    }, i * 80);
  });
}

// ── SMOOTH SCROLL FOR ANCHORS ──────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nh')) || 70;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });
}

// ── INIT ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initCounters();
  initFAQ();
  initBlogSearch();
  initPagination();
  initContactForm();
  initNewsletter();
  initAdmin();
  initSmoothScroll();
  loadSavedEdits();
  updateThemeIcon();
  
  // Animate hero bars after load
  setTimeout(animateBars, 400);
  
  // Typing cursor effect for hero if present
  const cursor = document.querySelector('.typing-cursor');
  if (cursor) {
    setInterval(() => cursor.classList.toggle('hidden'), 530);
  }
});

// ── UTILITY EXPORTS ────────────────────────────
window.CRV = { toggleTheme, enableAdmin, disableAdmin, saveEdits };

// ── HERO SLIDER ──────────────────────────────────
function initHeroSlider() {
  const slider = document.getElementById('heroSlider');
  if (!slider) return;

  const track = slider.querySelector('.slider-track');
  if (!track) return;

  const dots = slider.parentElement.querySelectorAll('.slider-dot');
  const prevBtn = slider.parentElement.querySelector('#sliderPrev') ||
                  document.getElementById('sliderPrev');
  const nextBtn = slider.parentElement.querySelector('#sliderNext') ||
                  document.getElementById('sliderNext');

  let current = 0;
  const total = slider.querySelectorAll('.slide').length;
  let autoTimer = null;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 3800);
  }

  function resetAuto() { startAuto(); }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  dots.forEach(d => {
    d.addEventListener('click', () => { goTo(parseInt(d.dataset.index)); resetAuto(); });
  });

  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(autoTimer));
  slider.addEventListener('mouseleave', () => startAuto());

  // Touch swipe
  let touchX = 0;
  slider.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
  });

  goTo(0);
  startAuto();
}

// ── SERVICE / HOME SLIDER ────────────────────────
function initServiceSlider() {
  const sliders = document.querySelectorAll('.svc-hero-slider');
  sliders.forEach(slider => {
    const slides = slider.querySelectorAll('.svc-slide');
    // Tabs can use data-slide attribute OR just their index
    const tabs   = slider.querySelectorAll('.svc-tab');
    let cur = 0;
    let timer = null;

    function showSlide(i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle('active', idx === cur));
      tabs.forEach((t, idx)   => t.classList.toggle('active', idx === cur));
    }

    // Click on tab
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.slide !== undefined ? parseInt(tab.dataset.slide) : i;
        showSlide(target);
        clearInterval(timer);
        timer = setInterval(() => showSlide(cur + 1), 3400);
      });
    });

    showSlide(0);
    timer = setInterval(() => showSlide(cur + 1), 3400);
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', () => { timer = setInterval(() => showSlide(cur + 1), 3400); });

    // Touch swipe support
    let tx = 0;
    slider.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', e => {
      const diff = tx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) { showSlide(diff > 0 ? cur + 1 : cur - 1); clearInterval(timer); timer = setInterval(() => showSlide(cur + 1), 3400); }
    });
  });
}

// Call sliders on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initServiceSlider();
});
