// Luxx Race page renderer — pure JavaScript, no Node APIs, so it runs anywhere
// (Vercel's Node build via scripts/build.mjs, or any JS engine for a local preview).
//   render({ cssV, jsV, buildDate }) → { files: { 'services/index.html': '…', … }, vercel: {…} }
// Content lives in content/*.mjs, page templates are below, styles in src/site.css.
import { site, PLATFORMS, HOME_SERVICES, SERVICES, GOALS, FAQ, REVIEWS, CATEGORIES, FORM_TYPES } from '../content/site.mjs';
import { POSTS as ORIGINAL_POSTS } from '../content/posts.mjs';
import { GUIDES } from '../content/guides.mjs';
const POSTS = [...ORIGINAL_POSTS, ...GUIDES];
import { REDIRECTS } from '../content/redirects.mjs';

let BUILD_DATE = new Date().toISOString().slice(0, 10);
const ASSET_V = {};

/* ---------------- helpers ---------------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const abs = p => site.origin + p;
const fmtDate = iso => new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric', year: 'numeric' });
const readMins = html => Math.max(1, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 220));
const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
const catImg = id => `/img/cat/${id}.webp`;
const CAT_IMG_SIZE = { apparel: [800, 800], accessories: [800, 450] };
const catDims = id => CAT_IMG_SIZE[id] || [800, 600];

// shared inline styles from the design
const S = {
  eyebrow: "font:600 11px/1 'JetBrains Mono',monospace;letter-spacing:.22em;text-transform:uppercase;color:var(--acc);margin-bottom:14px",
  h2: "margin:0;font:700 clamp(28px,4vw,46px)/1.02 'Chakra Petch',sans-serif;text-transform:uppercase",
  btn: "display:inline-flex;align-items:center;gap:10px;padding:16px 26px;background:var(--acc);color:#0a0a0d;font:700 13px/1 'Chakra Petch',sans-serif;letter-spacing:.14em;text-transform:uppercase;border:0;cursor:pointer;clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)",
  btnGhost: "display:inline-flex;align-items:center;gap:10px;padding:16px 26px;background:rgba(255,255,255,.06);color:#fff;font:700 13px/1 'Chakra Petch',sans-serif;letter-spacing:.14em;text-transform:uppercase;border:1px solid rgba(255,255,255,.22);cursor:pointer;clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)",
  btnSm: "display:inline-block;padding:14px 22px;background:transparent;border:1px solid rgba(255,255,255,.22);color:#fff;font:700 12px/1 'Chakra Petch',sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer",
  tel: "padding:16px 26px;border:1px solid rgba(255,255,255,.22);color:#fff;font:700 13px/1 'Chakra Petch',sans-serif;letter-spacing:.14em;text-transform:uppercase",
  sec: 'max-width:1280px;margin:0 auto;padding:96px 28px 0',
  main: 'max-width:1280px;width:100%;margin:0 auto',
  card: 'background:#121217;border:1px solid rgba(255,255,255,.08)',
  mono10: "font:600 10px/1 'JetBrains Mono',monospace;letter-spacing:.16em;text-transform:uppercase",
};

/* ---------------- schema ---------------- */
const BUSINESS_ID = abs('/#business');
const business = () => ({
  '@type': 'AutoRepair',
  '@id': BUSINESS_ID,
  name: site.name,
  description: site.description,
  url: abs('/'),
  telephone: '+1-214-305-6153',
  email: site.email,
  image: abs('/img/hero-zr1.webp'),
  logo: abs('/img/logo.png'),
  priceRange: '$$',
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.zip, addressCountry: site.address.country },
  areaServed: { '@type': 'City', name: 'Dallas' },
  openingHoursSpecification: site.hours.filter(h => h.opens).map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  sameAs: Object.values(site.social),
  knowsAbout: ['Engine builds', 'Forced induction', 'Superchargers', 'Turbochargers', 'Dyno tuning', 'Fuel systems', 'E85 flex fuel', ...PLATFORMS.map(p => p.name)],
});
const website = () => ({ '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, publisher: { '@id': BUSINESS_ID }, inLanguage: 'en-US' });
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) });
const webpage = (p, type = 'WebPage') => ({ '@type': type, '@id': abs(p.path) + '#webpage', url: abs(p.path), name: p.title, description: p.description, isPartOf: { '@id': abs('/#website') }, about: { '@id': BUSINESS_ID }, inLanguage: 'en-US' });

/* ---------------- layout ---------------- */
const NAV = [['Home', '/'], ['Services', '/services/'], ['Shop', '/shop/'], ['Blog', '/blog/'], ['Contact', '/contact/']];
const navOn = (href, path) => (href === '/' ? path === '/' : path.startsWith(href));

function header(path) {
  return `<header style="position:sticky;top:0;z-index:20;background:rgba(10,10,13,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.08)">
  <div data-m="header-row" style="max-width:1280px;margin:0 auto;padding:12px 28px;min-height:68px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px">
    <a data-m="logo" href="/" aria-label="Luxx Race home" style="display:flex;align-items:center;gap:12px;color:#fff">
      <span aria-hidden="true" style="display:block;width:28px;height:28px;background:var(--acc);clip-path:polygon(0 0,100% 0,70% 100%,0 100%)"></span>
      <span style="font:700 20px/1 'Chakra Petch',sans-serif;letter-spacing:.18em">LUXX<span style="color:var(--acc)">RACE</span></span>
    </a>
    <nav data-m="nav" id="site-nav" aria-label="Main" style="display:flex;flex-wrap:wrap;gap:10px 22px;font:600 12px/1 'Chakra Petch',sans-serif;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap">
      ${NAV.map(([name, href]) => `<a href="${href}"${navOn(href, path) ? ' aria-current="page"' : ''} data-hover="link" style="color:${navOn(href, path) ? '#fff' : '#9a98a6'}">${name}</a>`).join('\n      ')}
    </nav>
    <div style="display:flex;align-items:center;gap:14px;margin-left:auto;white-space:nowrap">
      <a data-m="tel" href="${site.phoneHref}" aria-label="Call Luxx Race at ${site.phone}" style="font:600 12px/1 'JetBrains Mono',monospace;letter-spacing:.06em;color:#c9c7d3;white-space:nowrap">${site.phone}</a>
      <a data-m="hdr-cta" href="/contact/?type=quote" style="display:flex;align-items:center;gap:8px;padding:11px 14px;background:var(--acc);color:#0a0a0d;font:700 12px/1 'Chakra Petch',sans-serif;letter-spacing:.14em;text-transform:uppercase">Get a quote</a>
    </div>
  </div>
</header>`;
}

function footer() {
  const a = site.address;
  return `<footer style="margin-top:auto;border-top:1px solid rgba(255,255,255,.08);background:#060608">
  <div data-m="pad" style="max-width:1280px;margin:0 auto;padding:56px 28px 32px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:40px">
    <div style="display:grid;gap:14px;align-content:start">
      <span style="font:700 22px/1 'Chakra Petch',sans-serif;letter-spacing:.18em">LUXX<span style="color:var(--acc)">RACE</span></span>
      <span style="font:400 13px/1.6 'Manrope',sans-serif;color:#9a98a6">High-performance automotive modifications &amp; custom builds. Dallas, TX.</span>
      <address style="font:400 13px/1.7 'Manrope',sans-serif;color:#c9c7d3;font-style:normal">${esc(a.street)}<br>${a.city}, ${a.region} ${a.zip}<br><a href="${site.phoneHref}" style="color:#c9c7d3">${site.phone}</a><br><a href="mailto:${site.email}" style="color:#c9c7d3">${site.email}</a></address>
    </div>
    <nav aria-label="Footer" style="display:grid;gap:10px;align-content:start;font:600 12px/1 'Chakra Petch',sans-serif;letter-spacing:.12em;text-transform:uppercase">
      <span style="font:600 10px/1 'JetBrains Mono',monospace;color:#5f5d6b;letter-spacing:.2em;margin-bottom:6px">Site</span>
      <a href="/services/" data-hover="link" style="color:#c9c7d3">Services</a><a href="/shop/" data-hover="link" style="color:#c9c7d3">Shop</a><a href="/blog/" data-hover="link" style="color:#c9c7d3">Blog</a><a href="/contact/" data-hover="link" style="color:#c9c7d3">Contact</a><a href="/privacy/" data-hover="link" style="color:#c9c7d3">Privacy</a>
    </nav>
    <div style="display:grid;gap:10px;align-content:start;font:500 13px/1.5 'Manrope',sans-serif;color:#9a98a6">
      <span style="font:600 10px/1 'JetBrains Mono',monospace;color:#5f5d6b;letter-spacing:.2em;margin-bottom:6px;text-transform:uppercase">Hours</span>
      ${site.hours.map(h => `<span><span style="color:#c9c7d3">${h.label}</span> · ${h.value}</span>`).join('\n      ')}
      <span style="display:flex;gap:14px;margin-top:6px;font:600 12px/1 'Chakra Petch',sans-serif;letter-spacing:.1em"><a href="${site.social.instagram}" rel="noopener">INSTAGRAM</a><a href="${site.social.youtube}" rel="noopener">YOUTUBE</a></span>
    </div>
    <div style="display:grid;gap:12px;align-content:start">
      <span id="news-label" style="font:600 10px/1 'JetBrains Mono',monospace;color:#5f5d6b;letter-spacing:.2em;text-transform:uppercase">Build updates</span>
      <form data-form="newsletter" action="/api/contact/" method="post" aria-labelledby="news-label" data-done-msg="You’re on the list." data-required-msg="Enter your email address." style="display:grid;gap:8px">
        <input type="hidden" name="type" value="newsletter">
        <div class="hp" aria-hidden="true"><label>Leave this empty <input name="company" tabindex="-1" autocomplete="off"></label></div>
        <div style="display:flex"><label class="sr" for="news-email">Email address</label><input id="news-email" class="fld" type="email" name="email" required autocomplete="email" placeholder="Email address" style="flex:1;font-size:14px;padding:12px"><button type="submit" style="padding:12px 16px;background:var(--acc);color:#0a0a0d;border:0;font:700 11px/1 'Chakra Petch',sans-serif;letter-spacing:.12em;cursor:pointer">JOIN</button></div>
        <p class="form-msg" role="status" aria-live="polite" style="margin:0"></p>
      </form>
      <span style="font:400 11px/1.5 'Manrope',sans-serif;color:#5f5d6b">New builds, dyno results, shop news. No spam.</span>
    </div>
  </div>
  <div data-m="pad" style="max-width:1280px;margin:0 auto;padding:18px 28px;border-top:1px solid rgba(255,255,255,.06);display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font:400 11px/1 'JetBrains Mono',monospace;color:#5f5d6b"><span>© ${new Date().getFullYear()} Luxx Race. All rights reserved.</span><span>Dallas, TX · ${site.phone}</span></div>
</footer>`;
}

function layout(p) {
  const robots = site.allowIndexing && !p.noindex ? 'index, follow, max-image-preview:large' : 'noindex, nofollow';
  const ogImg = p.ogImage || '/img/og.jpg';
  const graph = { '@context': 'https://schema.org', '@graph': [business(), website(), ...(p.schema || [])] };
  const ga = site.gaId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(site.gaId)}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(site.gaId)}');</script>` : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${abs(p.path)}">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="Luxx Race">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${abs(p.path)}">
<meta property="og:image" content="${abs(ogImg)}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a0a0d">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap">
<link rel="stylesheet" href="/css/site.css?v=${ASSET_V.css}">
${p.preload || ''}<script src="/js/site.js?v=${ASSET_V.js}" defer></script>
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>
<script src="/_vercel/insights/script.js" defer></script>
${ga}<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div style="min-height:100vh;display:flex;flex-direction:column">
${p.headerHtml || header(p.path)}
${p.body}
${footer()}
</div>
</body>
</html>
`;
}

/* ---------------- reusable blocks ---------------- */
const crumbBar = list => `<nav aria-label="Breadcrumb" style="margin-bottom:22px;font:600 10px/1.6 'JetBrains Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:#5f5d6b">${list.map(([n, h], i) => i === list.length - 1 ? `<span aria-current="page" style="color:#9a98a6">${esc(n)}</span>` : `<a href="${h}" style="color:#9a98a6" data-hover="link">${esc(n)}</a> <span aria-hidden="true">/</span> `).join('')}</nav>`;

const catTiles = (lazy = true) => `<ul data-m="cats" style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">
  ${CATEGORIES.map(c => { const [w, h] = catDims(c.id); return `<li><a href="/shop/${c.id}/" data-hover="card" style="display:grid;overflow:hidden;background:#0e0e12;border:1px solid rgba(255,255,255,.08);color:#fff">
    <img src="${catImg(c.id)}" alt="" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''} decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;background:#000">
    <span style="display:block;padding:12px 14px;border-top:1px solid rgba(255,255,255,.06);font:700 12px/1.2 'Chakra Petch',sans-serif;letter-spacing:.12em;text-transform:uppercase">${esc(c.name)}</span>
  </a></li>`; }).join('\n  ')}
</ul>`;

const postCard = (b, lazy = true) => `<article style="${S.card};display:flex;flex-direction:column;position:relative" data-hover="card">
  <img src="${b.image.src}" alt="${esc(b.image.alt)}" width="${b.image.w}" height="${b.image.h}"${lazy ? ' loading="lazy"' : ''} decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;opacity:.85;background:#000">
  <div style="padding:20px;display:grid;gap:10px;align-content:start;flex:1">
    <div style="display:flex;justify-content:space-between;${S.mono10}"><span style="color:var(--acc)">${esc(b.tag)}</span><time datetime="${b.published}" style="color:#5f5d6b">${fmtDate(b.published)}</time></div>
    <h3 style="margin:0;font:700 18px/1.25 'Chakra Petch',sans-serif;text-transform:uppercase"><a href="/blog/${b.slug}/" style="color:#fff">${esc(b.title)}<span aria-hidden="true" style="position:absolute;inset:0"></span></a></h3>
    <p style="margin:0;font:400 13px/1.55 'Manrope',sans-serif;color:#9a98a6">${esc(b.excerpt)}</p>
  </div>
</article>`;

const platformOptions = sel => ['Corvette', 'CTS-V', 'Camaro', 'Mustang', 'Viper', 'Pontiac', 'Other'].map(x => `<option${x === sel ? ' selected' : ''}>${x}</option>`).join('');

// The quote / consult / contact form. `fixedCategory` = category pages (no tabs, quote only).
function leadForm({ idp = 'lf', fixedCategory = null, defaultType = 'quote' } = {}) {
  const types = fixedCategory ? FORM_TYPES.filter(t => t.id === 'quote') : FORM_TYPES;
  const cur = FORM_TYPES.find(t => t.id === defaultType);
  const cat = fixedCategory && CATEGORIES.find(c => c.id === fixedCategory);
  const L = (id, text, req) => `<label for="${idp}-${id}" style="display:block;margin-bottom:6px;font:600 10px/1 'JetBrains Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:#9a98a6">${text}${req ? ' <span style="color:var(--acc)">*</span>' : ''}</label>`;
  return `<div style="${S.card}">
  <form data-form="${fixedCategory ? 'part-quote' : 'contact'}" action="/api/contact/" method="post" novalidate data-required-msg="Name, phone and email are required.">
    ${fixedCategory
      ? `<input type="hidden" name="type" value="quote"><input type="hidden" name="category" value="${esc(cat.name)}">
    <div style="padding:18px 28px;border-bottom:1px solid rgba(255,255,255,.08);font:700 12px/1.2 'Chakra Petch',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#fff">Ask us for a part · ${esc(cat.name)}</div>`
      : `<fieldset data-m="ftabs"><legend class="sr">What do you need?</legend><div style="display:grid;grid-template-columns:repeat(${types.length},1fr);border-bottom:1px solid rgba(255,255,255,.08)">
      ${types.map(t => `<label><input type="radio" name="type" value="${t.id}"${t.id === defaultType ? ' checked' : ''} data-intro="${esc(t.intro)}" data-cta="${esc(t.cta)}">${esc(t.name)}</label>`).join('\n      ')}
    </div></fieldset>`}
    <div style="padding:28px;display:grid;gap:16px">
      <p data-intro style="margin:0;font:400 13px/1.5 'Manrope',sans-serif;color:#9a98a6">${esc(fixedCategory ? `Tell us the car and the ${cat.name.toLowerCase()} part you are after. We reply with availability, fitment and a price—parts only or installed—within one business day.` : cur.intro)}</p>
      <div class="hp" aria-hidden="true"><label>Leave this empty <input name="company" tabindex="-1" autocomplete="off"></label></div>
      <div data-m="fgrid" style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <div>${L('name', 'Full name', 1)}<input id="${idp}-name" class="fld" name="name" required autocomplete="name"></div>
        <div>${L('phone', 'Phone', 1)}<input id="${idp}-phone" class="fld" name="phone" type="tel" required autocomplete="tel"></div>
        <div style="grid-column:1/-1">${L('email', 'Email', 1)}<input id="${idp}-email" class="fld" name="email" type="email" required autocomplete="email"></div>
        <div>${L('platform', 'Platform')}<select id="${idp}-platform" class="fld" name="platform"><option value="">Choose…</option>${platformOptions()}</select></div>
        <div>${L('vehicle', 'Year / model / current mods')}<input id="${idp}-vehicle" class="fld" name="vehicle"></div>
        ${fixedCategory ? '' : `<div data-consult>${L('date', 'Preferred day')}<input id="${idp}-date" class="fld" type="date" name="date" min="${BUILD_DATE}"></div>
        <div data-consult>${L('slot', 'Preferred time')}<select id="${idp}-slot" class="fld" name="slot"><option value="">Any time</option><option>Morning (11–1)</option><option>Afternoon (1–4)</option><option>Late (4–6)</option></select></div>
        <div style="grid-column:1/-1">${L('category', 'Parts category (optional)')}<select id="${idp}-category" class="fld" name="category"><option value="">Not about a part</option>${CATEGORIES.map(c => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}</select></div>
        <div style="grid-column:1/-1">${L('goal', 'Primary goal')}<select id="${idp}-goal" class="fld" name="goal"><option value="">Choose…</option><option>More power, keep drivability</option><option>Diagnose an issue (misfire / fueling / boost)</option><option>Cam / boost / fueling / engine build</option><option>Tune after install</option><option>Something else</option></select></div>`}
        <div style="grid-column:1/-1">${L('message', fixedCategory ? 'Which part? (brand, part number or link)' : 'Message')}<textarea id="${idp}-message" class="fld" name="message" rows="4" style="resize:vertical"></textarea></div>
      </div>
      <button type="submit" style="${S.btn};justify-content:center;padding:18px">${esc(fixedCategory ? 'Send part request' : cur.cta)}</button>
      <p class="form-msg" role="status" aria-live="polite" style="margin:0"></p>
      <p style="margin:0;font:400 11px/1.5 'JetBrains Mono',monospace;color:#5f5d6b">Goes straight to the Luxx Race inbox. Never shared or sold. <a href="/privacy/" style="color:#9a98a6">Privacy</a></p>
    </div>
  </form>
  <div data-done hidden class="form-done">
    <span aria-hidden="true" style="width:40px;height:40px;background:var(--acc);clip-path:polygon(0 0,100% 0,70% 100%,0 100%)"></span>
    <h2 tabindex="-1" style="margin:0;font:700 26px/1.1 'Chakra Petch',sans-serif;text-transform:uppercase;outline:none">Received.</h2>
    <p style="margin:0;max-width:380px;font:400 14px/1.6 'Manrope',sans-serif;color:#9a98a6">Thanks<span data-name></span>. It’s in our inbox and we’ll reach out within one business day. Need us sooner? Call <a href="${site.phoneHref}">${site.phone}</a>.</p>
    <button type="button" data-again style="${S.btnSm}">Send another</button>
  </div>
</div>`;
}

// The original photo version, now only on /home-a/.
const ctaBand = (h = 'Tell us your platform and your goal. We’ll map the path.') => `<section data-m="cta" style="margin:96px 0 0;position:relative;overflow:hidden;background:#000">
  <img src="/img/hero-zr1.webp" alt="" width="2000" height="1379" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35">
  <div style="position:absolute;inset:0;background:linear-gradient(90deg,#0a0a0d 20%,rgba(10,10,13,.5) 70%,transparent)"></div>
  <div style="position:relative;max-width:1280px;margin:0 auto;padding:110px 28px;display:grid;gap:24px">
    <h2 style="margin:0;max-width:640px;font:700 clamp(30px,4.6vw,56px)/1 'Chakra Petch',sans-serif;text-transform:uppercase;text-wrap:balance">${esc(h)}</h2>
    <div style="display:flex;flex-wrap:wrap;gap:12px">
      <a href="/contact/?type=consult" style="${S.btn}">Book a consultation</a>
      <a href="${site.phoneHref}" style="${S.tel}" data-hover="ghost">Call ${site.phone}</a>
    </div>
  </div>
</section>`;

// Bottom call to action on the homepage, over the client's Mustang garage clip (2026-12-22).
// The whole car stays in frame: on the right on desktop, above the copy on phones.
const ctaVideo = (h = 'Tell us your platform and your goal. We’ll map the path.') => `<section data-m="cta" class="cta2">
  <div class="cta2-media">
    <video data-inview src="/video/cta-mustang.mp4" poster="/video/cta-mustang-poster.jpg" width="1216" height="736" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>
    <div class="cta2-shade"></div>
  </div>
  <div class="cta2-in">
    <h2 style="margin:0;max-width:640px;font:700 clamp(30px,4.6vw,56px)/1 'Chakra Petch',sans-serif;text-transform:uppercase;text-wrap:balance">${esc(h)}</h2>
    <div style="display:flex;flex-wrap:wrap;gap:12px">
      <a href="/contact/?type=consult" style="${S.btn}">Book a consultation</a>
      <a href="${site.phoneHref}" style="${S.tel}" data-hover="ghost">Call ${site.phone}</a>
    </div>
  </div>
</section>`;

const NAV_CLASSIC = [['Home', '/'], ['Performance Services', '/services/'], ['Shop', '/shop/'], ['Contact', '/contact/'], ['Blog', '/blog/']];
// home = where Home + the logo go (the option pages point at themselves).
function headerClassic({ path, home = '/', mode = 'overlay' }) {
  const current = href => (href === '/' ? path === home : path.startsWith(href));
  return `<header data-m="hdr2" class="hdr2 hdr2-${mode}">
  <div data-m="header-row" class="hdr2-row">
    <nav data-m="nav" id="site-nav" aria-label="Main" class="hdr2-nav">
      ${NAV_CLASSIC.map(([name, href]) => `<a href="${href === '/' ? home : href}"${current(href) ? ' aria-current="page"' : ''}>${name}</a>`).join('\n      ')}
    </nav>
    <a href="${home}" class="hdr2-logo"><img src="/img/logo-wordmark.webp" alt="Luxx Race" width="934" height="121" fetchpriority="high"></a>
    <div class="hdr2-right">
      <a data-m="tel" href="${site.phoneHref}" aria-label="Call Luxx Race at ${site.phone}" class="hdr2-tel">${site.phone}</a>
      <a data-m="hdr-cta" href="/contact/?type=quote" class="hdr2-cta">Get a quote</a>
    </div>
  </div>
</header>`;
}

// Short interior page header (client, 2026-12-19): ZR1 photo + the homepage gradient.
// Blog posts pass their own image.
const ZR1 = { src: '/img/intro-zr1.webp', w: 2000, h: 1379, alt: '' };
const pageHero = ({ crumbs: list, eyebrow, title, intro, meta, img = ZR1 }) => `<section class="phero">
    <img class="phero-bg${img === ZR1 ? '' : ' phero-own'}" src="${img.src}" alt="${esc(img.alt)}" width="${img.w}" height="${img.h}" fetchpriority="high" decoding="async">
    <div class="phero-glow"></div>
    <div class="phero-shade"></div>
    <div class="phero-in" data-m="pad">
      ${list ? crumbBar(list) : ''}
      ${meta || (eyebrow ? `<div style="${S.eyebrow}">${eyebrow}</div>` : '')}
      <h1 class="phero-h1">${title}</h1>
      ${intro ? `<p class="phero-p">${intro}</p>` : ''}
    </div>
  </section>`;

function buildPages() {
const pages = [];
// Every page uses the original-style header unless it brings its own (client, 2026-12-19).
const add = p => pages.push(p.headerHtml ? p : { ...p, headerHtml: headerClassic({ path: p.path }) });

const HERO_COPY = `<div>
        <div style="display:flex;align-items:center;gap:12px;font:600 11px/1 'JetBrains Mono',monospace;letter-spacing:.22em;text-transform:uppercase;color:var(--acc);margin-bottom:22px"><span style="width:36px;height:1px;background:var(--acc)"></span>Luxx Race · Dallas, TX</div>
        <h1 style="margin:0;font:700 clamp(40px,6.4vw,88px)/.95 'Chakra Petch',sans-serif;text-transform:uppercase;letter-spacing:-.015em;text-wrap:balance">Precision-built<br>performance.<br><span style="color:var(--acc)">Without compromise.</span></h1>
        <p style="margin:26px 0 0;max-width:540px;font:400 17px/1.6 'Manrope',sans-serif;color:#c9c7d3">High-performance automotive modifications &amp; custom builds, specializing in Corvettes, Camaros, CTS-Vs, Mustangs, Vipers, and modern performance platforms. Clean work. Real data. No shortcuts.</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:34px">
          <a href="/contact/?type=quote" style="${S.btn}">Request a quote</a>
          <a href="${site.phoneHref}" style="${S.btnGhost}">Call for availability</a>
        </div>
      </div>
      <div data-m="stats" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid rgba(255,255,255,.14);background:rgba(10,10,13,.55);backdrop-filter:blur(10px)">
        <div style="padding:22px 20px;border-right:1px solid rgba(255,255,255,.1);display:grid;gap:10px;align-content:start"><div style="font:700 34px/1 'Chakra Petch',sans-serif">250<span style="color:var(--acc)">+</span></div><div style="font:700 13px/1.3 'Manrope',sans-serif">Performance jobs completed</div><div style="font:400 12px/1.5 'Manrope',sans-serif;color:#9a98a6">Engine builds, forced induction, exhaust, and supporting mods.</div></div>
        <div data-m="stars" tabindex="0" aria-describedby="lx-quotes" style="position:relative;cursor:pointer;padding:22px 20px;border-right:1px solid rgba(255,255,255,.1);display:grid;gap:10px;align-content:start"><div data-m="quote-pop" id="lx-quotes" role="tooltip"><div style="font:600 10px/1 'JetBrains Mono',monospace;letter-spacing:.2em;color:var(--acc);margin-bottom:12px">★★★★★ CUSTOMER REVIEWS</div><div data-m="quote-rot">${REVIEWS.map(r => `<p style="margin:0">“${esc(r)}”</p>`).join('')}</div></div><div style="font:700 34px/1 'Chakra Petch',sans-serif">5<span style="color:var(--acc)">★</span></div><div style="font:700 13px/1.3 'Manrope',sans-serif">Reputation you can verify</div><div style="font:400 12px/1.5 'Manrope',sans-serif;color:#9a98a6">Trusted by enthusiasts who expect things done right.</div><div data-m="stars-hint" style="font:600 10px/1 'JetBrains Mono',monospace;letter-spacing:.16em;color:var(--acc);text-transform:uppercase">Read reviews ↗</div></div>
        <div style="padding:22px 20px;display:grid;gap:10px;align-content:start"><div style="font:700 34px/1 'Chakra Petch',sans-serif">72<span style="color:var(--acc)">hr</span></div><div style="font:700 13px/1.3 'Manrope',sans-serif">Fast scheduling on many installs</div><div style="font:400 12px/1.5 'Manrope',sans-serif;color:#9a98a6">Job-dependent—expectations set clearly.</div></div>
      </div>
      <ul style="grid-column:1/-1;list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px 28px;font:500 13px/1 'Manrope',sans-serif;color:#c9c7d3"><li><span style="color:var(--acc)">✓</span> Build photos &amp; updates</li><li><span style="color:var(--acc)">✓</span> Honest recommendations</li><li><span style="color:var(--acc)">✓</span> Consistent results</li></ul>`;

const HOME_REST = `<div data-m="marquee" aria-hidden="true" style="overflow:hidden;border-top:1px solid rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.08);background:#0e0e12">
    <div data-m="marquee-track" style="display:flex;width:max-content;font:600 12px/1 'Chakra Petch',sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#9a98a6;white-space:nowrap">
      ${[0, 1].map(() => `<div style="display:flex;flex-shrink:0;gap:40px;padding:14px 40px 14px 0">${['Engine builds', 'Forced induction', 'Dyno tuning', 'Fuel systems', 'Cam &amp; valvetrain', 'Cooling &amp; reliability', 'Suspension', 'Exhaust'].map(x => `<span>${x}</span><span style="color:var(--acc)">◆</span>`).join('')}</div>`).join('\n      ')}
    </div>
  </div>

  <section data-m="pad sec" style="${S.sec}" aria-labelledby="h-platforms">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;margin-bottom:36px">
      <div><div style="${S.eyebrow}">01 — Specialization</div><h2 id="h-platforms" style="${S.h2}">Specialized<br>platforms.</h2></div>
      <p style="margin:0;max-width:380px;font:400 15px/1.6 'Manrope',sans-serif;color:#9a98a6">We focus on the platforms we know inside and out—so your build gets the right parts, the right plan, and the right execution.</p>
    </div>
    <ul style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:1px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08)">
      ${PLATFORMS.map((p, i) => `<li><a href="/services/#${p.id}" data-hover="tile" style="height:100%;padding:28px 22px;background:#0e0e12;color:#fff;display:flex;flex-direction:column;gap:38px">
        <span style="font:600 11px/1 'JetBrains Mono',monospace;color:#5f5d6b;letter-spacing:.1em">0${i + 1}</span>
        <span><span style="display:block;font:700 22px/1 'Chakra Petch',sans-serif;text-transform:uppercase;letter-spacing:.02em">${esc(p.name)}</span><span style="display:block;margin-top:8px;font:500 11px/1.4 'JetBrains Mono',monospace;color:#9a98a6;letter-spacing:.04em">${esc(p.gens)}</span></span>
      </a></li>`).join('\n      ')}
    </ul>
  </section>

  <section data-m="pad sec" style="${S.sec}" aria-labelledby="h-services">
    <div style="${S.eyebrow}">02 — Performance services</div>
    <h2 id="h-services" style="${S.h2};margin-bottom:40px">Built for power, reliability,<br>and real-world results.</h2>
    <ul style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">
      ${HOME_SERVICES.map(s => `<li style="padding:26px;${S.card};display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;justify-content:space-between;align-items:center"><span style="font:600 11px/1 'JetBrains Mono',monospace;color:var(--acc);letter-spacing:.1em">${s.code}</span><span aria-hidden="true" style="width:10px;height:10px;background:var(--acc);clip-path:polygon(0 0,100% 0,100% 100%)"></span></div>
        <h3 style="margin:0;font:700 19px/1.2 'Chakra Petch',sans-serif;text-transform:uppercase">${esc(s.title)}</h3>
        <p style="margin:0;font:400 14px/1.6 'Manrope',sans-serif;color:#9a98a6">${esc(s.desc)}</p>
      </li>`).join('\n      ')}
    </ul>
    <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:28px"><a href="/services/" style="${S.btnSm}" data-hover="ghost">All services →</a><a href="/contact/?type=quote" style="${S.btnSm}" data-hover="ghost">Request a quote →</a></div>
  </section>

  <section data-m="pad sec" style="${S.sec}" aria-labelledby="h-reviews">
    <div style="${S.eyebrow}">Reviews · 5.0 ★★★★★</div>
    <h2 id="h-reviews" style="${S.h2};margin-bottom:40px">Straight from<br>the people we build for.</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px">
      ${REVIEWS.map(r => `<figure style="margin:0;padding:28px;${S.card};display:flex;flex-direction:column;gap:18px">
        <div role="img" aria-label="5 out of 5 stars" style="color:var(--acc);font-size:14px;letter-spacing:.2em">★★★★★</div>
        <blockquote style="margin:0;flex:1;font:600 clamp(17px,1.6vw,20px)/1.45 'Manrope',sans-serif;color:#f2f1f5">“${esc(r)}”</blockquote>
        <figcaption style="font:600 10px/1 'JetBrains Mono',monospace;letter-spacing:.2em;text-transform:uppercase;color:#9a98a6">Luxx Race customer</figcaption>
      </figure>`).join('\n      ')}
    </div>
  </section>

  <section data-m="pad sec" style="${S.sec}" aria-labelledby="h-shop">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;margin-bottom:36px">
      <div><div style="${S.eyebrow}">03 — Parts</div><h2 id="h-shop" style="${S.h2}">Shop by category.</h2></div>
      <a href="/shop/" style="${S.btnSm}" data-hover="ghost">All categories →</a>
    </div>
    ${catTiles()}
  </section>

  <section data-m="pad sec" style="${S.sec}" aria-labelledby="h-journal">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;margin-bottom:36px">
      <div><div style="${S.eyebrow}">04 — Shop journal</div><h2 id="h-journal" style="${S.h2}">Latest from the shop.</h2></div>
      <a href="/blog/" style="${S.btnSm}" data-hover="ghost">All posts →</a>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px">
      ${posts.slice(0, 3).map(b => postCard(b)).join('\n      ')}
    </div>
  </section>`;

// HOME = option B, picked by the client 2026-12-22: full-screen video under the
// original-style header, then the intro over the ZR1 night-drive video.
const scrollCue = `<a href="#intro" class="scroll-cue" aria-label="Scroll down for more">
      <span>Scroll</span>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>`;
const introSection = `<section id="intro" class="intro2" aria-label="About Luxx Race">
    <video class="intro2-bg" data-inview src="/video/intro-zr1.mp4" poster="/video/intro-zr1-poster.jpg" width="1152" height="768" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>
    <div style="position:absolute;inset:0;background:radial-gradient(60% 70% at 85% 45%,color-mix(in oklch,var(--acc) 22%,transparent),transparent 70%);pointer-events:none"></div>
    <div class="intro2-shade"></div>
    <div data-m="stack hero-grid" style="position:relative;max-width:1280px;width:100%;margin:0 auto;padding:88px 28px 80px;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:40px;align-items:end">${HERO_COPY}
    </div>
  </section>`;
const heroVideo = `<video src="/video/hero-viper.mp4" poster="/video/hero-viper-poster.jpg" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>`;

const heroFull = `<section class="hero2 hero2-full">${heroVideo}<div class="hero2-shade"></div>${scrollCue}</section>`;
const heroFrame = `<section class="hero2 hero2-frame">${heroVideo}<div class="hero2-shade"></div>${scrollCue}</section>`;
const homeBody = hero => `<main id="main">
  ${hero}
  ${introSection}
  ${HOME_REST}

  ${ctaVideo()}
</main>`;

add({
  path: '/',
  title: 'Luxx Race | Performance Shop in Dallas, TX — Engine Builds, Boost & Tuning',
  ogTitle: 'Luxx Race — Precision-built performance, without compromise',
  description: 'Dallas, TX performance shop for Corvette, CTS-V, Camaro, Mustang, Viper and Pontiac: engine builds, superchargers and turbos, fuel systems and dyno tuning. Call (214) 305-6153.',
  preload: '<link rel="preload" as="image" href="/video/hero-viper-poster.jpg" fetchpriority="high">\n',
  schema: [],
  body: homeBody(heroFull),
});

// OTHER HOMEPAGE VERSIONS, kept for reference. Unlinked, noindex, not in the sitemap.
// /home-a/ is the original homepage, /home-b/ the link the client reviewed (same as /), /home-c/ the runner-up.
const homePreload = '<link rel="preload" as="image" href="/video/hero-viper-poster.jpg" fetchpriority="high">\n';
add({
  path: '/home-a/',
  noindex: true,
  sitemap: false,
  title: 'Homepage option A: original | Luxx Race',
  description: 'Original homepage version A, kept for reference: the copy sits over the Viper video under the first version of the site header.',
  preload: homePreload,
  headerHtml: header('/'),
  schema: [],
  body: `<main id="main">
  <section style="position:relative;min-height:88vh;display:grid;align-items:end;overflow:hidden;background:#000">
    <video src="/video/hero-viper.mp4" poster="/video/hero-viper-poster.jpg" autoplay muted loop playsinline preload="metadata" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;opacity:.78"></video>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,13,.2) 0%,rgba(10,10,13,.1) 40%,rgba(10,10,13,.95) 100%)"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(60% 50% at 80% 80%,color-mix(in oklch,var(--acc) 28%,transparent),transparent 70%)"></div>
    <div data-m="stack hero-grid" style="position:relative;max-width:1280px;width:100%;margin:0 auto;padding:120px 28px 72px;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:40px;align-items:end">${HERO_COPY}
    </div>
  </section>

  ${HOME_REST}

  ${ctaBand()}
</main>`,
});

for (const opt of [
  { id: 'b', mode: 'overlay', label: 'B: full-screen video', hero: heroFull },
  { id: 'c', mode: 'solid', label: 'C: whole video frame', hero: heroFrame },
]) {
  const path = `/home-${opt.id}/`;
  add({
    path,
    noindex: true,
    sitemap: false,
    title: `Homepage option ${opt.label} | Luxx Race`,
    description: `Draft homepage option ${opt.id.toUpperCase()} (${opt.label.slice(3)}) for client review: original-style header, the Viper video, then the Luxx Race intro.`,
    preload: '<link rel="preload" as="image" href="/video/hero-viper-poster.jpg" fetchpriority="high">\n',
    headerHtml: headerClassic({ path, home: path, mode: opt.mode }),
    schema: [],
    body: homeBody(opt.hero),
  });
}

// SERVICES
add({
  path: '/services/',
  title: 'Performance Services in Dallas, TX | Engine Builds, Boost, Tuning | Luxx Race',
  description: 'Diagnostics, engine builds, cam and valvetrain, supercharger and turbo installs, fuel systems and dyno tuning for Corvette, CTS-V, Camaro, Mustang, Viper and Pontiac in Dallas, TX.',
  schema: [
    webpage({ path: '/services/', title: 'Performance Services', description: 'Performance services at Luxx Race, Dallas TX.' }),
    crumbs([['Home', '/'], ['Services', '/services/']]),
    { '@type': 'FAQPage', '@id': abs('/services/#faq'), mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@type': 'ItemList', '@id': abs('/services/#services'), name: 'Performance services', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: s.title, description: s.desc, provider: { '@id': BUSINESS_ID }, areaServed: { '@type': 'City', name: 'Dallas' } } })) },
  ],
  body: `<main id="main">
  ${pageHero({ crumbs: [['Home', '/'], ['Services', '/services/']], eyebrow: 'Performance services', title: 'Diagnose first.<br>Then build.', intro: `Performance modifications built for power, reliability, and real-world results. Most builds are custom—based on your platform, current setup, and goals—so we provide a clear plan and recommendations after an initial evaluation.` })}
  <div data-m="pad mainpad" style="${S.main};padding:56px 28px 96px">
  <ul style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px">
    ${SERVICES.map(s => `<li style="padding:28px;${S.card};display:grid;gap:16px;align-content:start">
      <div style="display:flex;justify-content:space-between"><span style="font:600 11px/1 'JetBrains Mono',monospace;color:var(--acc);letter-spacing:.1em">${s.code}</span><span style="font:600 10px/1 'JetBrains Mono',monospace;color:#5f5d6b;letter-spacing:.1em;text-transform:uppercase">${esc(s.lead)}</span></div>
      <h2 style="margin:0;font:700 22px/1.15 'Chakra Petch',sans-serif;text-transform:uppercase">${esc(s.title)}</h2>
      <p style="margin:0;font:400 14px/1.6 'Manrope',sans-serif;color:#c9c7d3">${esc(s.desc)}</p>
      <ul style="margin:0;padding:16px 0 0;list-style:none;display:grid;gap:8px;border-top:1px solid rgba(255,255,255,.08)">
        ${s.items.map(it => `<li style="display:flex;gap:10px;font:500 13px/1.4 'Manrope',sans-serif;color:#9a98a6"><span aria-hidden="true" style="color:var(--acc)">—</span>${esc(it)}</li>`).join('')}
      </ul>
    </li>`).join('\n    ')}
  </ul>

  <section style="margin-top:80px" aria-labelledby="h-platforms">
    <div style="${S.eyebrow}">Specialization</div>
    <h2 id="h-platforms" style="${S.h2};margin-bottom:12px">Specialized platforms we build.</h2>
    <p style="margin:0 0 32px;max-width:620px;font:400 15px/1.6 'Manrope',sans-serif;color:#9a98a6">We focus on the platforms we know inside and out—so your build gets the right parts, the right plan, and the right execution.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px">
      ${PLATFORMS.map(p => `<section id="${p.id}" style="padding:26px;${S.card};display:grid;gap:10px;align-content:start;scroll-margin-top:96px">
        <h3 style="margin:0;font:700 20px/1.2 'Chakra Petch',sans-serif;text-transform:uppercase">${esc(p.name === 'CTS-V' ? 'Cadillac CTS-V' : p.name)}</h3>
        <div style="font:500 11px/1.4 'JetBrains Mono',monospace;color:var(--acc);letter-spacing:.04em">${esc(p.gens)}</div>
        <p style="margin:0;font:400 14px/1.6 'Manrope',sans-serif;color:#9a98a6">${esc(p.desc)}</p>
      </section>`).join('\n      ')}
    </div>
  </section>

  <section style="margin-top:80px" aria-labelledby="h-goals">
    <div style="${S.eyebrow}">Common build goals</div>
    <h2 id="h-goals" style="${S.h2};margin-bottom:12px">Goals we see every week.</h2>
    <p style="margin:0 0 32px;max-width:620px;font:400 15px/1.6 'Manrope',sans-serif;color:#9a98a6">If you’re chasing a specific outcome, we’ll map the cleanest path and execute it the right way.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px">
      ${GOALS.map(g => `<div style="padding:26px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(160deg,#121217,#0e0e12)"><h3 style="margin:0;font:700 18px/1.3 'Chakra Petch',sans-serif;color:#fff">“${esc(g.q)}”</h3><p style="margin:12px 0 0;font:400 14px/1.6 'Manrope',sans-serif;color:#9a98a6">${esc(g.a)}</p></div>`).join('\n      ')}
    </div>
  </section>

  <section style="margin-top:80px;max-width:800px" aria-labelledby="h-faq">
    <div style="${S.eyebrow}">FAQ</div>
    <h2 id="h-faq" style="${S.h2};margin-bottom:24px">Performance services FAQ.</h2>
    ${FAQ.map((f, i) => `<details data-m="faq"${i === 0 ? ' open' : ''} style="padding:22px 0;border-top:1px solid rgba(255,255,255,.1)"><summary><h3 style="margin:0;font:700 16px/1.4 'Manrope',sans-serif">${esc(f.q)}</h3></summary><p style="margin:10px 0 0;font:400 14px/1.6 'Manrope',sans-serif;color:#9a98a6">${esc(f.a)}</p></details>`).join('\n    ')}
    <div style="border-top:1px solid rgba(255,255,255,.1);padding-top:28px;display:flex;flex-wrap:wrap;gap:12px"><a href="/contact/?type=quote" style="${S.btn}">Request a quote</a><a href="${site.phoneHref}" style="${S.tel}" data-hover="ghost">Call ${site.phoneDashed}</a></div>
    <p style="margin:24px 0 0;font:400 12px/1.6 'JetBrains Mono',monospace;color:#5f5d6b">Services vary by platform, year, and vehicle condition. Supporting modifications may be required. Final recommendations are made after evaluation.</p>
  </section>
</div>
</main>`,
});

// SHOP INDEX
add({
  path: '/shop/',
  title: 'Performance Parts by Category | Luxx Race Shop, Dallas TX',
  description: 'Air intakes, exhaust, superchargers, turbos, fuel system, engine, driveline, suspension, wheels and tires—sourced, fitted and tuned by Luxx Race in Dallas, TX. Ask us for any part.',
  schema: [
    webpage({ path: '/shop/', title: 'Shop', description: 'Performance parts by category.' }, 'CollectionPage'),
    crumbs([['Home', '/'], ['Shop', '/shop/']]),
    { '@type': 'ItemList', name: 'Part categories', itemListElement: CATEGORIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: abs(`/shop/${c.id}/`) })) },
  ],
  body: `<main id="main">
  ${pageHero({ crumbs: [['Home', '/'], ['Shop', '/shop/']], eyebrow: 'Shop', title: 'Parts, sourced<br>and fitted right.', intro: `Our online store is on the way. Until then, pick a category and tell us what you need—we’ll check fitment for your car and quote it, parts only or installed, within one business day.` })}
  <div data-m="pad mainpad" style="${S.main};padding:48px 28px 96px">
  ${catTiles(false)}
  <div style="margin-top:40px;padding:24px;${S.card};display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
    <p style="margin:0;font:400 14px/1.6 'Manrope',sans-serif;color:#c9c7d3">Not sure what fits? Ask for a fitment check—we reply within one business day.</p>
    <a href="/contact/?type=quote" style="${S.btn}">Ask about a part</a>
  </div>
</div>
</main>`,
});

// SHOP CATEGORY PAGES
for (const c of CATEGORIES) {
  const [w, h] = catDims(c.id);
  const others = CATEGORIES.filter(x => x.id !== c.id);
  add({
    path: `/shop/${c.id}/`,
    title: `${c.name} | Performance Parts & Install in Dallas, TX | Luxx Race`,
    description: `${c.intro} Ask Luxx Race in Dallas, TX for ${c.name.toLowerCase()} for Corvette, CTS-V, Camaro, Mustang, Viper and Pontiac.`.slice(0, 300),
    schema: [
      webpage({ path: `/shop/${c.id}/`, title: c.name, description: c.intro }, 'CollectionPage'),
      crumbs([['Home', '/'], ['Shop', '/shop/'], [c.name, `/shop/${c.id}/`]]),
    ],
    body: `<main id="main">
  ${pageHero({ crumbs: [['Home', '/'], ['Shop', '/shop/'], [c.name, `/shop/${c.id}/`]], eyebrow: 'Shop · Parts', title: esc(c.name), intro: esc(c.intro) })}
  <div data-m="pad mainpad" style="${S.main};padding:48px 28px 96px">
  <div data-m="stack" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:48px;align-items:start">
    <div style="display:grid;gap:24px;align-content:start">
      <img src="${catImg(c.id)}" alt="${esc(c.name)} parts" width="${w}" height="${h}" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border:1px solid rgba(255,255,255,.08);background:#000">
      <p style="margin:0;font:400 13px/1.6 'Manrope',sans-serif;color:#9a98a6">Online ordering is coming soon. Every part is fitment-checked for your platform, and we can install and tune it in the shop.</p>
    </div>
    ${leadForm({ idp: 'pq', fixedCategory: c.id })}
  </div>
  <section style="margin-top:72px" aria-labelledby="h-more">
    <h2 id="h-more" style="margin:0 0 20px;${S.mono10};font-size:11px;color:#9a98a6">Other categories</h2>
    <ul style="list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px">${others.map(o => `<li><a href="/shop/${o.id}/" data-hover="ghost" style="display:inline-block;padding:10px 14px;border:1px solid rgba(255,255,255,.12);color:#c9c7d3;font:600 11px/1 'Chakra Petch',sans-serif;letter-spacing:.12em;text-transform:uppercase">${esc(o.name)}</a></li>`).join('')}</ul>
  </section>
</div>
</main>`,
  });
}

// CONTACT
const a = site.address;
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`Luxx Race, ${a.street}, ${a.city}, ${a.region} ${a.zip}`);
add({
  path: '/contact/',
  title: 'Contact Luxx Race | Request a Quote or Book a Consultation — Dallas, TX',
  description: 'Call (214) 305-6153 or send a quote request. Luxx Race, 17811 Davenport Rd., Dallas, TX 75252. Open Monday–Friday 11 AM–6 PM, Saturday by appointment.',
  schema: [webpage({ path: '/contact/', title: 'Contact', description: 'Contact Luxx Race.' }, 'ContactPage'), crumbs([['Home', '/'], ['Contact', '/contact/']])],
  body: `<main id="main">
  ${pageHero({ crumbs: [['Home', '/'], ['Contact', '/contact/']], eyebrow: 'Contact', title: 'Start your build.', intro: `Call or e-mail us today to receive an estimate on your build! We tailor every job around the customer’s specific goals and budget. Every form submission lands directly in our shop inbox, and you’ll hear back within one business day.` })}
  <div data-m="pad mainpad" style="${S.main};padding:48px 28px 96px">
  <div data-m="stack" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:56px">
  <div style="display:grid;gap:28px;align-content:start">
    <dl style="margin:0;display:grid;gap:1px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08)">
      ${[
        ['Phone', `<a href="${site.phoneHref}" style="color:#fff;font:600 14px/1 'JetBrains Mono',monospace">${site.phone}</a>`],
        ['Email', `<a href="mailto:${site.email}" style="color:#fff">${site.email}</a>`],
        ['Shop', `<address style="font-style:normal">${esc(a.street)}<br>${a.city}, ${a.region} ${a.zip}<br><a href="${mapsUrl}" rel="noopener" style="font:600 11px/2 'JetBrains Mono',monospace;letter-spacing:.1em">GET DIRECTIONS ↗</a></address>`],
        ['Hours', site.hours.map(h => `${h.label}: ${h.value}`).join('<br>')],
        ['Social', `<span style="display:inline-flex;gap:14px;font:600 12px/1 'Chakra Petch',sans-serif;letter-spacing:.1em"><a href="${site.social.instagram}" rel="noopener">INSTAGRAM</a><a href="${site.social.youtube}" rel="noopener">YOUTUBE</a></span>`],
      ].map(([k, v]) => `<div style="padding:18px;background:#0e0e12;display:flex;justify-content:space-between;gap:16px"><dt style="font:600 10px/1.4 'JetBrains Mono',monospace;letter-spacing:.2em;color:#5f5d6b;text-transform:uppercase">${k}</dt><dd style="margin:0;font:500 14px/1.5 'Manrope',sans-serif;text-align:right">${v}</dd></div>`).join('\n      ')}
    </dl>
  </div>
  ${leadForm({ idp: 'cf' })}
  </div>
</div>
</main>`,
});

// BLOG INDEX
const [feat, ...rest] = posts;
add({
  path: '/blog/',
  title: 'Shop Journal — Builds, Tech Tips & Reviews | Luxx Race',
  description: 'Tech tips, install write-ups and parts reviews from the Luxx Race shop in Dallas, TX: ZR1 intercooler pump fixes, MKIV Supra cluster lighting, CTS-V3 cold air intakes and more.',
  schema: [
    webpage({ path: '/blog/', title: 'Shop journal', description: 'Luxx Race blog.' }, 'CollectionPage'),
    crumbs([['Home', '/'], ['Blog', '/blog/']]),
    { '@type': 'Blog', '@id': abs('/blog/#blog'), name: 'Luxx Race shop journal', url: abs('/blog/'), publisher: { '@id': BUSINESS_ID }, blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: abs(`/blog/${p.slug}/`), datePublished: p.published })) },
  ],
  body: `<main id="main">
  ${pageHero({ crumbs: [['Home', '/'], ['Blog', '/blog/']], eyebrow: 'Shop journal', title: 'Builds, tech tips<br>&amp; shop news.' })}
  <div data-m="pad mainpad" style="${S.main};padding:48px 28px 96px">
  <article data-hover="card" style="position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));${S.card};margin-bottom:16px">
    <img src="${feat.image.src}" alt="${esc(feat.image.alt)}" width="${feat.image.w}" height="${feat.image.h}" decoding="async" fetchpriority="high" style="display:block;width:100%;height:100%;min-height:320px;object-fit:cover;opacity:.85;background:#000">
    <div style="padding:36px;display:grid;gap:16px;align-content:center">
      <div style="display:flex;flex-wrap:wrap;gap:8px 14px;${S.mono10};color:var(--acc)"><span>${esc(feat.tag)}</span><span style="color:#5f5d6b;white-space:nowrap"><time datetime="${feat.published}">${fmtDate(feat.published)}</time> · ${readMins(feat.body)} min read</span></div>
      <h2 style="margin:0;font:700 clamp(24px,2.8vw,36px)/1.1 'Chakra Petch',sans-serif;text-transform:uppercase;text-wrap:balance"><a href="/blog/${feat.slug}/" style="color:#fff">${esc(feat.title)}<span aria-hidden="true" style="position:absolute;inset:0"></span></a></h2>
      <p style="margin:0;font:400 15px/1.6 'Manrope',sans-serif;color:#9a98a6">${esc(feat.excerpt)}</p>
      <span aria-hidden="true" style="font:700 12px/1 'Chakra Petch',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff">Read →</span>
    </div>
  </article>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px">
    ${rest.map(b => postCard(b)).join('\n    ')}
  </div>
</div>
</main>`,
});

// BLOG POSTS
for (const p of posts) {
  const more = [...posts.filter(x => x !== p && x.tag === p.tag), ...posts.filter(x => x !== p && x.tag !== p.tag)].slice(0, 5);
  const faq = p.faq || [];
  const path = `/blog/${p.slug}/`;
  add({
    path,
    title: `${p.title} | Luxx Race`,
    ogTitle: p.title,
    ogType: 'article',
    ogImage: p.image.src,
    description: p.excerpt,
    preload: `<link rel="preload" as="image" href="${p.image.src}" fetchpriority="high">\n`,
    schema: [
      crumbs([['Home', '/'], ['Blog', '/blog/'], [p.title, path]]),
      {
        '@type': 'BlogPosting', '@id': abs(path) + '#article', mainEntityOfPage: abs(path), url: abs(path),
        headline: p.title, description: p.excerpt, image: [abs(p.image.src), ...p.gallery.map(g => abs(g.src))],
        datePublished: p.published, dateModified: p.modified, author: { '@type': 'Organization', name: 'Luxx Race', url: abs('/') }, publisher: { '@id': BUSINESS_ID },
        articleSection: p.tag, ...(p.keywords ? { keywords: p.keywords.join(', ') } : {}), wordCount: p.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, inLanguage: 'en-US',
      },
      ...(faq.length ? [{ '@type': 'FAQPage', '@id': abs(path) + '#faq', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
    ],
    body: `<main id="main">
  ${pageHero({ crumbs: [['Home', '/'], ['Blog', '/blog/'], [p.title, path]], title: esc(p.title), img: p.image, meta: `<div style="display:flex;gap:14px;${S.mono10};color:var(--acc);margin-bottom:14px"><span>${esc(p.tag)}</span><span style="color:#c9c7d3"><time datetime="${p.published}">${fmtDate(p.published)}</time> · ${readMins(p.body)} min read</span></div>` })}
  <div data-m="pad mainpad stack" style="max-width:860px;margin:0 auto;padding:48px 28px 96px;display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:48px">
    <article style="display:grid;gap:22px;align-content:start">
      <div class="prose">${p.body}</div>
      ${faq.length ? `<section aria-labelledby="faq-h" style="display:grid;gap:0;padding-top:8px">
        <h2 id="faq-h" style="margin:0 0 6px;font:700 24px/1.15 'Chakra Petch',sans-serif;text-transform:uppercase">Frequently asked questions</h2>
        ${faq.map(f => `<details data-m="faq" style="padding:18px 0;border-top:1px solid rgba(255,255,255,.1)"><summary><h3 style="margin:0;font:700 16px/1.4 'Manrope',sans-serif">${esc(f.q)}</h3></summary><p style="margin:10px 0 0;font:400 15px/1.65 'Manrope',sans-serif;color:#9a98a6">${esc(f.a)}</p></details>`).join('\n        ')}
      </section>` : ''}
      ${p.gallery.length ? `<div class="gallery">${p.gallery.map(g => `<a href="${g.src}"><img src="${g.src}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"></a>`).join('')}</div>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)">
        <a href="/contact/?type=quote" style="display:inline-block;padding:14px 22px;background:var(--acc);color:#0a0a0d;font:700 12px/1 'Chakra Petch',sans-serif;letter-spacing:.14em;text-transform:uppercase">Get help with your car</a>
        <a href="/shop/" style="${S.btnSm}" data-hover="ghost">Shop parts</a>
      </div>
    </article>
    <aside data-m="unstick" style="display:grid;gap:14px;align-content:start;position:sticky;top:92px">
      <div style="padding:18px;${S.card};display:grid;gap:10px">
        <div style="font:600 10px/1 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase;color:#5f5d6b">Questions?</div>
        <p style="margin:0;font:500 13px/1.5 'Manrope',sans-serif;color:#9a98a6">We’re always here to help. Call <a href="${site.phoneHref}">${site.phone}</a>.</p>
      </div>
      <nav aria-label="More posts" style="padding:18px;${S.card};display:grid;gap:10px"><div style="font:600 10px/1 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase;color:#5f5d6b">More posts</div>
        ${more.map(m => `<a href="/blog/${m.slug}/" data-hover="link" style="font:600 13px/1.4 'Manrope',sans-serif;color:#c9c7d3">${esc(m.title)}</a>`).join('\n        ')}
      </nav>
    </aside>
  </div>
</main>`,
  });
}

// PRIVACY — REVIEW with the client before launch. Describes what this site actually does.
add({
  path: '/privacy/',
  title: 'Privacy Policy | Luxx Race',
  description: 'How the Luxx Race website handles the information you send through its forms, and how to ask us to delete it. We do not sell personal information.',
  schema: [webpage({ path: '/privacy/', title: 'Privacy policy', description: 'Luxx Race privacy policy.' }), crumbs([['Home', '/'], ['Privacy', '/privacy/']])],
  body: `<main id="main">
  ${pageHero({ crumbs: [['Home', '/'], ['Privacy', '/privacy/']], eyebrow: 'Legal', title: 'Privacy policy' })}
  <div data-m="pad mainpad" class="legal" style="max-width:820px;width:100%;margin:0 auto;padding:40px 28px 96px">
  <p style="font:400 12px/1.6 'JetBrains Mono',monospace;color:#5f5d6b">Last updated ${fmtDate(BUILD_DATE + 'T12:00:00Z')}</p>
  <p>This policy explains what information the Luxx Race website (luxxrace.com) collects and what we do with it.</p>
  <h2>What we collect</h2>
  <ul>
    <li><strong>Information you send us.</strong> When you use a form on this site (quote request, consultation request, general question or build-update sign-up) we receive what you type: for example your name, phone number, email address, vehicle details and message.</li>
    <li><strong>Basic visit statistics.</strong> We use privacy-friendly analytics to count page views and see which pages are useful. It does not use cookies to identify you personally.</li>
  </ul>
  <h2>How we use it</h2>
  <p>We use form information only to reply to you, quote and schedule work, and—if you signed up—send occasional build updates. Form submissions are emailed to the shop and are not used for anything else.</p>
  <h2>Sharing</h2>
  <p>We do not sell or rent personal information, and we do not share it for advertising. Our website host and email provider process form submissions on our behalf so they can be delivered to us.</p>
  <h2>Your choices</h2>
  <p>You can ask us what information we hold about you, ask us to correct or delete it, or unsubscribe from build updates at any time by emailing <a href="mailto:${site.email}">${site.email}</a> or calling <a href="${site.phoneHref}">${site.phone}</a>.</p>
  <h2>Do not sell or share my personal information</h2>
  <p>We do not sell or share personal information as those terms are defined under California law (CCPA/CPRA). If you would still like to register an opt-out request, contact us using the details above and we will confirm it.</p>
  <h2>Contact</h2>
  <p>Luxx Race · ${esc(a.street)}, ${a.city}, ${a.region} ${a.zip} · <a href="mailto:${site.email}">${site.email}</a></p>
</div>
</main>`,
});

// 404
add({
  path: '/404.html',
  file: '404.html',
  noindex: true,
  sitemap: false,
  title: 'Page not found | Luxx Race',
  description: 'That page does not exist on luxxrace.com.',
  body: `<main id="main">
  ${pageHero({ eyebrow: '404', title: 'Wrong turn.', intro: `That page isn’t here. Try one of these instead, or call us at <a href="${site.phoneHref}">${site.phone}</a>.` })}
  <div data-m="pad mainpad" style="${S.main};padding:40px 28px 120px;display:grid;gap:22px;justify-items:start">
  <div style="display:flex;flex-wrap:wrap;gap:12px"><a href="/" style="${S.btn}">Home</a><a href="/services/" style="${S.btnSm}" data-hover="ghost">Services</a><a href="/shop/" style="${S.btnSm}" data-hover="ghost">Shop</a><a href="/contact/" style="${S.btnSm}" data-hover="ghost">Contact</a></div>
</div>
</main>`,
});

return pages;
}

// Pages kept out of the sitemap on purpose (404, draft homepage options). check.mjs exempts them.
export const unlistedPaths = () => buildPages().filter(p => p.sitemap === false || p.noindex).map(p => p.path);

/* ---------------- render ---------------- */
export function render({ cssV = 'dev', jsV = 'dev', buildDate } = {}) {
if (buildDate) BUILD_DATE = buildDate;
ASSET_V.css = cssV; ASSET_V.js = jsV;
const pages = buildPages();
const a = site.address;
const files = {};
for (const p of pages) files[p.file || p.path.slice(1) + 'index.html'] = layout(p);

const indexable = pages.filter(p => p.sitemap !== false && !p.noindex);
files['sitemap.xml'] = (`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(p => {
  const post = posts.find(x => `/blog/${x.slug}/` === p.path);
  return `  <url><loc>${abs(p.path)}</loc><lastmod>${post ? post.modified.slice(0, 10) : BUILD_DATE}</lastmod></url>`;
}).join('\n')}
</urlset>
`);

files['robots.txt'] = (site.allowIndexing
  ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${abs('/sitemap.xml')}\n`
  : `# Pre-launch preview: keep out of search until luxxrace.com points here (see LAUNCH.md).\nUser-agent: *\nDisallow: /\n`);

files['llms.txt'] = (`# Luxx Race

> ${site.description}

- Phone: ${site.phone}
- Email: ${site.email}
- Address: ${a.street}, ${a.city}, ${a.region} ${a.zip}
- Hours: ${site.hours.map(h => `${h.label} ${h.value}`).join('; ')}
- Platforms: ${PLATFORMS.map(p => `${p.name} (${p.gens})`).join(', ')}

## Pages

- [Services](${abs('/services/')}): ${SERVICES.map(s => s.title).join(', ')}
- [Shop by category](${abs('/shop/')}): ${CATEGORIES.map(c => c.name).join(', ')}. Parts are quoted on request (online ordering coming soon).
- [Contact / request a quote](${abs('/contact/')})
- [Blog](${abs('/blog/')})
${posts.map(p => `  - [${p.title}](${abs(`/blog/${p.slug}/`)}): ${p.excerpt}`).join('\n')}

## FAQ

${FAQ.map(f => `- **${f.q}** ${f.a}`).join('\n')}
`);

return { files, vercel: vercelConfig(), pages: pages.map(p => p.path) };
}

// vercel.json is committed (Vercel reads it before building); check.mjs fails if it drifts from this.
const isFile = p => /\.[a-z0-9]+$/i.test(p.split('/').pop());
export const withSlash = p => (p.endsWith('/') || isFile(p) || p.includes('sitemap_') ? p : p + '/');

export function vercelConfig() {
return {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  buildCommand: 'npm run build && npm run check',
  installCommand: '',
  framework: null,
  outputDirectory: 'site',
  cleanUrls: true,
  trailingSlash: true,
  // trailingSlash adds the "/" BEFORE redirects run, so every source except file-like paths must end in "/".
  redirects: REDIRECTS.map(([source, destination]) => ({ source: withSlash(source), destination, permanent: true })),
  headers: [
    { source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ...(site.allowIndexing ? [] : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
    ] },
    { source: '/(css|js)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/(img|video)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
  ],
};
}
