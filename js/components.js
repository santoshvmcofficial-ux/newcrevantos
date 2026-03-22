/* ================================================
   CREVANTOS — Shared Nav + Footer Components
   ================================================ */

function getPrefix() {
  const scripts = document.querySelectorAll('script[src]');
  let depth = 0;
  scripts.forEach(s => {
    const src = s.getAttribute('src') || '';
    if (src.includes('components.js')) {
      depth = (src.match(/\.\.\//g) || []).length;
    }
  });
  return depth === 0 ? './' : '../'.repeat(depth);
}

/* ─── INLINE SVG LOGO (no space — "Crevantos" as one word) ─── */
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 52" width="200" height="58" aria-label="Crevantos">
  <defs>
    <linearGradient id="nlg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ff6b2b"/>
      <stop offset="100%" stop-color="#ffb347"/>
    </linearGradient>
  </defs>
  <rect x="2" y="4" width="22" height="44" rx="6" fill="url(#nlg)"/>
  <rect x="26" y="4" width="22" height="44" rx="6" fill="rgba(255,107,43,0.18)" stroke="url(#nlg)" stroke-width="1.2"/>
  <text x="13" y="33" font-family="Poppins,sans-serif" font-weight="900" font-size="20" fill="#fff" text-anchor="middle">C</text>
  <text x="37" y="33" font-family="Poppins,sans-serif" font-weight="900" font-size="20" fill="#ff6b2b" text-anchor="middle">V</text>
  <text x="60" y="22" font-family="Poppins,sans-serif" font-weight="800" font-size="19" fill="var(--t,#f0ede8)">Crevantos</text>
  <circle cx="63" cy="32" r="1.8" fill="url(#nlg)"/>
  <text x="71" y="38" font-family="Poppins,sans-serif" font-weight="500" font-size="6.2" letter-spacing="2.5" fill="#6b6560">DIGITAL GROWTH AGENCY</text>
</svg>`;

/* ─── FOOTER LOGO (same but bigger) ─── */
const FOOTER_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 52" width="190" height="52" aria-label="Crevantos">
  <defs>
    <linearGradient id="flg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ff6b2b"/>
      <stop offset="100%" stop-color="#ffb347"/>
    </linearGradient>
  </defs>
  <rect x="2" y="4" width="22" height="44" rx="6" fill="url(#flg)"/>
  <rect x="26" y="4" width="22" height="44" rx="6" fill="rgba(255,107,43,0.18)" stroke="url(#flg)" stroke-width="1.2"/>
  <text x="13" y="33" font-family="Poppins,sans-serif" font-weight="900" font-size="20" fill="#fff" text-anchor="middle">C</text>
  <text x="37" y="33" font-family="Poppins,sans-serif" font-weight="900" font-size="20" fill="#ff6b2b" text-anchor="middle">V</text>
  <text x="60" y="22" font-family="Poppins,sans-serif" font-weight="800" font-size="19" fill="#f0ede8">Crevantos</text>
  <circle cx="63" cy="32" r="1.8" fill="url(#flg)"/>
  <text x="71" y="38" font-family="Poppins,sans-serif" font-weight="500" font-size="6.2" letter-spacing="2.5" fill="#6b6560">DIGITAL GROWTH AGENCY</text>
</svg>`;

function buildNav(p) {
  return `<nav id="nav" role="navigation" aria-label="Main navigation">
  <div class="nav-inner">
    <a href="${p}index.html" class="nav-logo" aria-label="Crevantos Home">${LOGO_SVG}</a>
    <ul class="nav-links" role="list">
      <li><a href="${p}index.html">Home</a></li>
      <li><a href="${p}about/index.html">About</a></li>
      <li class="has-dd">
        <a href="${p}services/index.html">Services &#9662;</a>
        <div class="dd" role="menu">
          <a href="${p}services/website-development/index.html" role="menuitem"><span class="di">💻</span> Website Development</a>
          <a href="${p}services/seo/index.html" role="menuitem"><span class="di">🔍</span> SEO</a>
          <a href="${p}services/digital-marketing/index.html" role="menuitem"><span class="di">📈</span> Digital Marketing</a>
          <a href="${p}services/ecommerce-solutions/index.html" role="menuitem"><span class="di">🛒</span> E-commerce Solutions</a>
          <a href="${p}services/ai-tools-automation/index.html" role="menuitem"><span class="di">🤖</span> AI Tools &amp; Automation</a>
          <a href="${p}services/ui-ux-design/index.html" role="menuitem"><span class="di">🎨</span> UI/UX Design</a>
          <a href="${p}services/website-maintenance/index.html" role="menuitem"><span class="di">🛠️</span> Website Maintenance</a>
          <a href="${p}services/branding-strategy/index.html" role="menuitem"><span class="di">✨</span> Branding &amp; Strategy</a>
        </div>
      </li>
      <li><a href="${p}blog/index.html">Blog</a></li>
      <li><a href="${p}contact/index.html">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <button class="theme-btn" onclick="CRV.toggleTheme()" aria-label="Toggle theme">☀️</button>
      <a href="${p}contact/index.html" class="btn-p btn-sm"><span>Get Started</span></a>
      <button class="ham" aria-label="Toggle menu"><span></span><span></span><span></span></button>
    </div>
  </div>
</nav>`;
}

function buildFooter(p) {
  return `<footer role="contentinfo">
  <div class="cw">
    <div class="row g-4 g-lg-5">
      <div class="col-lg-4 col-md-6">
        <a href="${p}index.html" style="display:inline-block;margin-bottom:16px;">${FOOTER_LOGO_SVG}</a>
        <p class="f-desc">A performance-driven digital agency helping ambitious brands grow online through design, data, and technology.</p>
        <div class="f-socials">
          <a href="https://twitter.com/crevantos" class="f-soc" aria-label="Twitter" target="_blank" rel="noopener">𝕏</a>
          <a href="https://linkedin.com/company/crevantos" class="f-soc" aria-label="LinkedIn" target="_blank" rel="noopener">in</a>
          <a href="https://instagram.com/crevantos" class="f-soc" aria-label="Instagram" target="_blank" rel="noopener">ig</a>
          <a href="https://facebook.com/crevantos" class="f-soc" aria-label="Facebook" target="_blank" rel="noopener">fb</a>
        </div>
      </div>
      <div class="col-lg-2 col-md-3 col-6">
        <p class="f-head">Services</p>
        <ul class="f-links">
          <li><a href="${p}services/website-development/index.html">Web Development</a></li>
          <li><a href="${p}services/seo/index.html">SEO</a></li>
          <li><a href="${p}services/digital-marketing/index.html">Digital Marketing</a></li>
          <li><a href="${p}services/ecommerce-solutions/index.html">E-commerce</a></li>
          <li><a href="${p}services/ai-tools-automation/index.html">AI Automation</a></li>
        </ul>
      </div>
      <div class="col-lg-2 col-md-3 col-6">
        <p class="f-head">Company</p>
        <ul class="f-links">
          <li><a href="${p}about/index.html">About Us</a></li>
          <li><a href="${p}blog/index.html">Blog</a></li>
          <li><a href="${p}contact/index.html">Contact</a></li>
          <li><a href="${p}services/index.html">All Services</a></li>
        </ul>
      </div>
      <div class="col-lg-4 col-md-6">
        <p class="f-head">Stay Updated</p>
        <p style="font-size:.875rem;margin-bottom:14px;color:var(--tm);">Weekly digital marketing insights, free tools, and growth strategies.</p>
        <form class="nl-form" onsubmit="return false;" style="max-width:100%;margin:0;">
          <input type="email" placeholder="Your email address" aria-label="Newsletter email" required>
          <button type="submit" class="btn-p btn-sm"><span>Join</span></button>
        </form>
      </div>
    </div>
    <div class="f-bottom">
      <p>© 2025 Crevantos. All rights reserved.</p>
      <p>Built for digital growth 🔥</p>
    </div>
  </div>
</footer>
<div id="admin-bar" role="banner">
  <span style="color:var(--a2);font-weight:700;font-family:var(--fd);font-size:.82rem;">⚙ Crevantos CMS — Admin Mode</span>
  <div class="admin-btns">
    <button onclick="CRV.saveEdits()" id="save-edits-btn" class="btn-p btn-sm" style="padding:6px 14px;"><span>Save Changes</span></button>
    <button onclick="CRV.disableAdmin()" class="btn-o btn-sm" style="padding:6px 14px;">Exit Admin</button>
  </div>
</div>
<a href="https://wa.me/18005550192" class="wa" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">💬</a>`;
}

function injectSchema(obj) {
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(obj);
  document.head.appendChild(s);
}

document.addEventListener('DOMContentLoaded', () => {
  const p = getPrefix();
  window._CRV_PREFIX = p;
  const navEl = document.getElementById('nav-placeholder');
  if (navEl) navEl.outerHTML = buildNav(p);
  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) footerEl.outerHTML = buildFooter(p);
  injectSchema({
    "@context":"https://schema.org","@type":"Organization",
    "name":"Crevantos","url":"https://crevantos.com",
    "logo":"https://crevantos.com/images/logo.svg",
    "description":"Full-service digital marketing agency — SEO, web development, AI automation, branding, e-commerce.",
    "email":"hello@crevantos.com","telephone":"+1-800-555-0192",
    "address":{"@type":"PostalAddress","streetAddress":"421 Digital Avenue, Suite 800","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94105","addressCountry":"US"},
    "sameAs":["https://twitter.com/crevantos","https://linkedin.com/company/crevantos","https://instagram.com/crevantos"]
  });
});
