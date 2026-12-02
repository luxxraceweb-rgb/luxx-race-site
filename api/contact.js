// POST /api/contact — every form on the site posts here and it is emailed to the shop.
//
// Env (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY   required — resend.com API key
//   FORM_TO          required — where submissions go, comma-separated (any addresses)
//   FORM_TO_QUOTE / FORM_TO_CONSULT / FORM_TO_CONTACT / FORM_TO_NEWSLETTER
//                    optional — per-form override of FORM_TO
//   FORM_FROM        optional — sender, e.g. "Luxx Race Website <web@luxxrace.com>" once the domain
//                    is verified in Resend. Default is Resend's shared test sender.
//   FORM_DRY_RUN=1   optional — log instead of sending (local testing)

const TYPES = {
  quote: 'Quote request',
  consult: 'Consultation request',
  contact: 'General question',
  newsletter: 'Build-updates sign-up',
};
const FIELDS = [
  ['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['platform', 'Platform'], ['vehicle', 'Vehicle / mods'],
  ['category', 'Parts category'], ['goal', 'Goal'], ['date', 'Preferred day'], ['slot', 'Preferred time'], ['message', 'Message'], ['page', 'Sent from'],
];
const MAX = { message: 5000, default: 300 };
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (v, k) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, MAX[k] || MAX.default);

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return parse(req.body, req.headers['content-type']);
  const chunks = [];
  let size = 0;
  for await (const c of req) { size += c.length; if (size > 50_000) throw new Error('too large'); chunks.push(c); }
  return parse(Buffer.concat(chunks).toString('utf8'), req.headers['content-type']);
}
function parse(text, type = '') {
  if (type.includes('application/json')) return JSON.parse(text || '{}');
  return Object.fromEntries(new URLSearchParams(text));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  const wantsJson = String(req.headers.accept || '').includes('application/json');
  const reply = (status, body) => {
    if (wantsJson) return res.status(status).json(body);
    // no-JS fallback: plain page
    res.status(status).setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Luxx Race</title><body style="font:16px/1.6 system-ui;background:#0a0a0d;color:#f2f1f5;padding:48px 20px;max-width:560px;margin:auto"><h1>${body.ok ? 'Thanks — it’s in our inbox.' : 'That didn’t send.'}</h1><p>${esc(body.ok ? 'We’ll reach out within one business day.' : body.error)}</p><p><a style="color:#8f6bff" href="/">Back to luxxrace.com</a> · Call <a style="color:#8f6bff" href="tel:+12143056153">(214) 305-6153</a></p></body>`);
  };

  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return reply(405, { ok: false, error: 'Use POST.' }); }

  let raw;
  try { raw = await readBody(req); } catch { return reply(400, { ok: false, error: 'Could not read the form.' }); }

  // Bots: the hidden "company" field is filled, or the form came back faster than a person can type.
  // Pretend it worked so they don't retry.
  const elapsed = Number(raw.elapsed);
  if (clean(raw.company) || (raw.elapsed !== undefined && elapsed >= 0 && elapsed < 2500)) return reply(200, { ok: true });

  const type = TYPES[raw.type] ? raw.type : 'contact';
  const d = Object.fromEntries(FIELDS.map(([k]) => [k, clean(raw[k], k)]));

  if (!EMAIL_RE.test(d.email)) return reply(400, { ok: false, error: 'Please enter a valid email address.' });
  if (type !== 'newsletter' && (!d.name || !d.phone)) return reply(400, { ok: false, error: 'Name, phone and email are required.' });

  const to = (process.env[`FORM_TO_${type.toUpperCase()}`] || process.env.FORM_TO || '').split(',').map(s => s.trim()).filter(Boolean);
  const from = process.env.FORM_FROM || 'Luxx Race Website <onboarding@resend.dev>';
  const label = TYPES[type];
  const subject = `${label}${d.name ? ' — ' + d.name : ''}${d.platform ? ' (' + d.platform + ')' : ''}${d.category ? ' · ' + d.category : ''}`.slice(0, 180);
  const rows = FIELDS.filter(([k]) => d[k]);
  const text = `${label} from luxxrace.com\n\n` + rows.map(([k, l]) => `${l}: ${d[k]}`).join('\n') + '\n\nReply to this email to answer them directly.';
  const html = `<div style="font:15px/1.5 -apple-system,Segoe UI,sans-serif;color:#1b1a22"><h2 style="margin:0 0 12px;font-size:18px">${esc(label)} from luxxrace.com</h2><table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, l]) => `<tr><td style="color:#6b6978;vertical-align:top;white-space:nowrap">${esc(l)}</td><td style="white-space:pre-wrap">${k === 'phone' ? `<a href="tel:${esc(d.phone.replace(/[^\d+]/g, ''))}">${esc(d.phone)}</a>` : k === 'email' ? `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>` : esc(d[k])}</td></tr>`).join('')}</table><p style="color:#6b6978;font-size:13px">Reply to this email to answer them directly.</p></div>`;

  if (process.env.FORM_DRY_RUN === '1') {
    console.log('[contact] dry run', JSON.stringify({ to, from, subject, data: d }));
    return reply(200, { ok: true, dryRun: true });
  }
  if (!process.env.RESEND_API_KEY || !to.length) {
    console.error('[contact] RESEND_API_KEY or FORM_TO is not set; submission not sent', JSON.stringify({ type, email: d.email }));
    return reply(503, { ok: false, error: 'Our form is not connected yet — please call (214) 305-6153 or email sales@luxxrace.com.' });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, reply_to: d.email, subject, text, html, tags: [{ name: 'form', value: type }] }),
    });
    if (!r.ok) {
      console.error('[contact] resend error', r.status, (await r.text()).slice(0, 500));
      return reply(502, { ok: false, error: 'We couldn’t send that just now — please call (214) 305-6153.' });
    }
  } catch (e) {
    console.error('[contact] send failed', e && e.message);
    return reply(502, { ok: false, error: 'We couldn’t send that just now — please call (214) 305-6153.' });
  }
  return reply(200, { ok: true });
}
