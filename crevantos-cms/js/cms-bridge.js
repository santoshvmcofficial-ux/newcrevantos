/* ================================================
   CREVANTOS CMS BRIDGE
   Add this script to every page of your website.
   It reads content saved by the CMS admin panel
   and applies it live to the page.
   ================================================ */

(function() {
  'use strict';

  const DB_KEY = 'crv_cms_db';

  function getCMSData() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch(e) { return null; }
  }

  function applySettings(settings) {
    if (!settings) return;
    // Apply primary color
    if (settings.primary_color) {
      document.documentElement.style.setProperty('--a', settings.primary_color);
      const grd = `linear-gradient(135deg, ${settings.primary_color} 0%, ${settings.secondary_color || '#ffb347'} 100%)`;
      document.documentElement.style.setProperty('--grd', grd);
    }
    if (settings.secondary_color) {
      document.documentElement.style.setProperty('--a2', settings.secondary_color);
    }
    // Apply font
    if (settings.font_family) {
      document.documentElement.style.setProperty('--fd', `'${settings.font_family}', sans-serif`);
      document.documentElement.style.setProperty('--fb', `'${settings.font_family}', sans-serif`);
    }
  }

  function applyPageEdits(pageData) {
    if (!pageData || !pageData.editable) return;
    const fields = pageData.editable;

    const fieldMap = {
      hero_heading:    '[data-cms="hero_heading"], .hero h1',
      hero_sub:        '[data-cms="hero_sub"], .hero-sub',
      hero_cta:        '[data-cms="hero_cta"], .hero .btn-p span:first-child',
      hero_badge:      '[data-cms="hero_badge"], .hero-badge',
      heading:         '[data-cms="heading"], .ph h1',
      sub:             '[data-cms="sub"], .ph p:first-of-type',
    };

    Object.entries(fields).forEach(([key, value]) => {
      if (!value) return;
      const selectors = fieldMap[key];
      if (!selectors) return;
      selectors.split(',').forEach(sel => {
        const el = document.querySelector(sel.trim());
        if (el) el.textContent = value;
      });
    });

    // Apply meta
    if (pageData.meta_title) document.title = pageData.meta_title;
    if (pageData.meta_desc) {
      let meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', pageData.meta_desc);
    }
    // CTA overrides
    if (pageData.cta_text) {
      document.querySelectorAll('.hero .btn-p span').forEach(el => {
        if (el.textContent.includes('Consultation') || el.textContent.includes('Get')) {
          el.textContent = pageData.cta_text + ' →';
        }
      });
    }
    if (pageData.cta_link) {
      document.querySelectorAll('.hero .btn-p').forEach(el => {
        const href = pageData.cta_link;
        if (href) el.href = href.startsWith('/') ? '..' + href + '/index.html' : href;
      });
    }
  }

  function detectCurrentPage() {
    const path = window.location.pathname;
    if (path === '/' || path.endsWith('index.html') && !path.includes('/about') && !path.includes('/services') && !path.includes('/contact') && !path.includes('/blog')) return 'home';
    if (path.includes('/about')) return 'about';
    if (path.includes('/services')) return 'services';
    if (path.includes('/contact')) return 'contact';
    if (path.includes('/blog') && !path.includes('/blog/')) return 'blog';
    return null;
  }

  function applyBlogPosts() {
    // If on blog listing page, inject any new posts created in CMS
    const db = getCMSData();
    if (!db || !db.posts) return;

    // Store posts for blog page to consume
    localStorage.setItem('crv_live_posts', JSON.stringify(db.posts));
  }

  function init() {
    const db = getCMSData();
    if (!db) return;

    // Apply global settings
    applySettings(db.settings);

    // Apply page-specific edits
    const pageId = detectCurrentPage();
    if (pageId) {
      const page = db.pages.find(p => p.id === pageId);
      if (page) applyPageEdits(page);
    }

    // Make blog posts available
    applyBlogPosts();

    // Add admin edit button to every page (if logged in)
    const authKey = 'crv_cms_auth';
    const pwdKey = db.settings?.admin_password;
    const isAuth = pwdKey && sessionStorage.getItem(authKey) === btoa(pwdKey);
    if (isAuth) addAdminBar(pageId);
  }

  function addAdminBar(pageId) {
    if (document.getElementById('crv-admin-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'crv-admin-bar';
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#1a0a00;border-bottom:2px solid #ff6b2b;padding:8px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-family:Poppins,sans-serif;font-size:.78rem;flex-wrap:wrap;';

    const path = pageId ? `../admin.html?edit=${pageId}` : '../admin.html';
    bar.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;color:#ffb347;font-weight:700;">
        <span style="color:#ff6b2b">⚙</span> Crevantos CMS — Admin Mode
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${pageId ? `<a href="${path}" style="padding:5px 12px;border-radius:6px;background:linear-gradient(135deg,#ff6b2b,#ffb347);color:#fff;font-weight:700;text-decoration:none;font-size:.75rem;">✏️ Edit This Page</a>` : ''}
        <a href="../admin.html" style="padding:5px 12px;border-radius:6px;border:1px solid rgba(255,107,43,.4);color:#ff6b2b;text-decoration:none;font-size:.75rem">📊 Dashboard</a>
        <a href="../admin.html?panel=blog" style="padding:5px 12px;border-radius:6px;border:1px solid rgba(255,107,43,.4);color:#ff6b2b;text-decoration:none;font-size:.75rem">📰 Blog</a>
        <button onclick="sessionStorage.removeItem('crv_cms_auth');this.closest('#crv-admin-bar').remove();document.body.style.paddingTop=''" style="padding:5px 12px;border-radius:6px;border:1px solid rgba(255,100,100,.3);background:none;color:rgba(255,100,100,.7);font-family:inherit;font-size:.75rem;cursor:pointer">🚪 Exit</button>
      </div>`;

    document.body.insertBefore(bar, document.body.firstChild);
    document.body.style.paddingTop = (document.getElementById('nav') ? '44px' : '0');
    const nav = document.getElementById('nav');
    if (nav) nav.style.top = '44px';
  }

  // Run after DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
