/* Luxx Race — the little JavaScript the static site needs:
   1. phone hamburger menu (the nav already exists in the HTML; this only toggles it)
   2. forms: submit to /api/contact without leaving the page, show errors / thanks,
      and pick the form type from ?type= on the contact page
   Everything works without JS too: the nav stays visible and forms post normally. */
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  /* ---------- 1. menu ---------- */
  const nav = document.querySelector('[data-m~="nav"]');
  const slot = document.querySelector('[data-m~="tel"]')?.parentElement;
  if (nav && slot) {
    const burger = document.createElement('button');
    burger.type = 'button';
    burger.className = 'lxm-burger';
    burger.setAttribute('aria-label', 'Open menu');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-controls', nav.id || (nav.id = 'site-nav'));
    burger.innerHTML = '<span></span><span></span><span></span>';
    const scrim = document.createElement('div');
    scrim.className = 'lxm-scrim';
    const isOpen = () => root.dataset.menu === 'open';
    const set = open => {
      if (open) root.dataset.menu = 'open'; else delete root.dataset.menu;
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) nav.querySelector('a')?.focus({ preventScroll: true });
    };
    burger.addEventListener('click', () => set(!isOpen()));
    scrim.addEventListener('click', () => set(false));
    addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { set(false); burger.focus(); } });
    addEventListener('resize', () => { if (innerWidth > 640 && isOpen()) set(false); });
    slot.append(burger);
    document.body.append(scrim);
  }

  /* ---------- 3. homepage options: header turns solid once the page scrolls ---------- */
  if (document.querySelector('.hdr2-overlay')) {
    const onScroll = () => root.classList.toggle('scrolled', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- background videos below the fold: load and play only while on screen.
     Visitors who ask for reduced motion keep the still poster. ---------- */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {}); else target.pause();
    }), { rootMargin: '300px 0px' });
    document.querySelectorAll('video[data-inview]').forEach(v => { v.muted = true; io.observe(v); });
  }

  /* ---------- 2. forms ---------- */
  const track = (name, props) => {
    try { window.va && window.va('event', { name, data: props }); } catch (e) {}
    try { window.gtag && window.gtag('event', name, props); } catch (e) {}
  };

  // contact page: ?type=quote|consult|contact and ?category=… preselect the form
  const params = new URLSearchParams(location.search);
  const want = params.get('type');
  if (want) {
    const r = document.querySelector(`input[name="type"][value="${CSS.escape(want)}"]`);
    if (r) r.checked = true;
  }
  const cat = params.get('category');
  if (cat) {
    const sel = document.querySelector('select[name="category"]');
    if (sel && [...sel.options].some(o => o.value === cat)) sel.value = cat;
  }

  // the intro line + button text follow the selected form type
  document.querySelectorAll('form[data-form]').forEach(form => {
    const sync = () => {
      const t = form.querySelector('input[name="type"]:checked');
      if (!t) return;
      const intro = form.querySelector('p[data-intro]');
      const cta = form.querySelector('button[type="submit"]');
      if (intro && t.dataset.intro) intro.textContent = t.dataset.intro;
      if (cta && t.dataset.cta) cta.textContent = t.dataset.cta;
      form.querySelectorAll('[data-consult] input, [data-consult] select').forEach(el => { el.disabled = t.value !== 'consult'; });
    };
    form.addEventListener('change', e => { if (e.target.name === 'type') sync(); });
    sync();

    const started = Date.now();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      const say = (text, kind) => { if (msg) { msg.textContent = text; msg.dataset.kind = kind || ''; } };
      form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
      const bad = [...form.querySelectorAll('[required]')].filter(el => !el.disabled && !el.checkValidity());
      if (bad.length) {
        bad.forEach(el => el.setAttribute('aria-invalid', 'true'));
        say(form.dataset.requiredMsg || 'Please fill in the required fields.', 'error');
        bad[0].focus();
        return;
      }
      const data = Object.fromEntries(new FormData(form));
      data.page = location.pathname;
      data.elapsed = Date.now() - started;
      form.dataset.formState = 'sending';
      say('Sending…');
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'Something went wrong.');
        track('form_submit', { form: data.type || form.dataset.form });
        const done = form.parentElement.querySelector('[data-done]');
        if (done) {
          const who = done.querySelector('[data-name]');
          if (who) who.textContent = data.name ? ', ' + String(data.name).split(' ')[0] : '';
          form.hidden = true;
          done.hidden = false;
          done.querySelector('h2, [tabindex]')?.focus?.();
        } else {
          say(form.dataset.doneMsg || 'Thanks, you are on the list.');
          form.reset();
        }
      } catch (err) {
        say((err && err.message) || 'Something went wrong. Please call us instead.', 'error');
      } finally {
        delete form.dataset.formState;
      }
    });
  });

  document.querySelectorAll('[data-again]').forEach(btn => btn.addEventListener('click', () => {
    const done = btn.closest('[data-done]');
    const form = done.parentElement.querySelector('form[data-form]');
    form.reset(); form.hidden = false; done.hidden = true;
    form.querySelector('.form-msg').textContent = '';
    form.querySelector('input:not([type=radio]):not([type=hidden]), select')?.focus();
  }));
})();
