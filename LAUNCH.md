# Launch checklist: moving luxxrace.com from Shopify to this site

Until launch the site lives on its `*.vercel.app` preview, hidden from search: every page is `noindex`, robots.txt disallows everything, and there's an `X-Robots-Tag` header.

## Before launch
- [ ] Client reviews the preview and signs off on the copy. Items marked `REVIEW` in `content/site.mjs`:
  - [ ] Suite number: the contact page says **Ste. 19**, the old privacy policy says **ste 4a**
  - [ ] FAQ answers
  - [ ] The one-line intro on each shop category
  - [ ] Privacy page (replaces Shopify's boilerplate policy)
- [ ] Vercel: upgrade the account to **Pro**, since Hobby is non-commercial only.
- [ ] Vercel env vars set (see README): `RESEND_API_KEY`, `FORM_TO`. Send a test from every form: quote, consultation, general question, part request, newsletter.
- [ ] Vercel → Analytics turned on.
- [ ] Shopify: export products for the future store (Products → Export → All products → CSV).

## Launch day
1. **Turn indexing on:**
   - set `allowIndexing: true` in `content/site.mjs`;
   - regenerate `vercel.json`, which drops the X-Robots-Tag header;
   - push.
2. **Vercel → Project → Domains:** add `luxxrace.com` and `www.luxxrace.com`, and set www to redirect to the apex.
3. **GoDaddy → DNS** for luxxrace.com:
   - **change only these records:**
     - `A` record `@` from Shopify's `23.227.38.32` to the A value Vercel shows;
     - `CNAME` `www` from `luxx-race.myshopify.com` to `cname.vercel-dns.com`.
   - **Do NOT touch the `MX` records** (Google Workspace email) or the `TXT` records (google-site-verification, SPF).
4. Wait for Vercel to show both domains as valid and issue SSL, usually minutes.
5. **Spot-check:**
   - the old URLs redirect, e.g. `/pages/performance-service`, `/collections/exhaust`, `/blogs/luxx-race/zr1-intercooler-pump-not-working`;
   - a test form arrives in the inbox.
6. **Google Search Console:**
   - the domain is already verified by the google-site-verification TXT record;
   - submit `https://luxxrace.com/sitemap.xml`;
   - request indexing for the homepage.
7. **Shopify:** remove luxxrace.com from Shopify → Settings → Domains. Keep the store paused or cancel it once the product CSV is saved.

## After launch (optional)
- Verify luxxrace.com in Resend by adding its DKIM/SPF records at GoDaddy, then set `FORM_FROM` to an @luxxrace.com sender so form emails don't come from Resend's test address.
- Add a GA4 property, set `GA_ID`, and redeploy.
