# luxxrace.com

The Luxx Race website: plain static HTML pages, plus one serverless function that emails form submissions.

## How it deploys

Push to `main`. Vercel runs `npm run build && npm run check`, then serves the `site/` folder.
- **Build:** `scripts/build.mjs` → `scripts/render.mjs` writes every page into `site/`.
- **Check:** `scripts/check.mjs` fails the deploy on:
  - broken links;
  - missing or duplicate titles and descriptions;
  - bad schema;
  - images without alt text or a size;
  - sitemap drift;
  - any old Shopify URL that doesn't redirect to the right page.

`site/` is not committed. There are no npm dependencies.

## Where things live

| What | File |
| --- | --- |
| Phone, address, hours, services, FAQ, categories, indexing switch | `content/site.mjs` |
| Blog posts (HTML body + images in `static/img/blog/`) | `content/posts.mjs` |
| 301s from the old Shopify URLs | `content/redirects.mjs` |
| Page templates | `scripts/render.mjs` |
| Styles / menu + form script | `src/site.css`, `src/site.js` |
| Images, video, icons | `static/` |
| Form → email | `api/contact.js` |

**Add a blog post:**
1. Add an entry to `content/posts.mjs` (slug, title, dates, excerpt, body HTML, image).
2. Put its images in `static/img/blog/`.
3. Push.

The post shows up on the blog page, the homepage, the sitemap and `llms.txt` automatically.

**After changing `content/redirects.mjs` or the indexing switch,** regenerate `vercel.json`: run `npm run build`, and if the check fails, paste in the config it prints. You can also ask whoever maintains the site to do this. The check fails the deploy if `vercel.json` and `render.mjs` disagree.

## Form email (Vercel → Settings → Environment Variables)

| Variable | |
| --- | --- |
| `RESEND_API_KEY` | API key from resend.com (free tier: 3,000 emails/month) |
| `FORM_TO` | Where submissions go. Comma-separated, any addresses |
| `FORM_TO_QUOTE`, `FORM_TO_CONSULT`, `FORM_TO_CONTACT`, `FORM_TO_NEWSLETTER` | Optional per-form override |
| `FORM_FROM` | Optional. e.g. `Luxx Race Website <web@luxxrace.com>` once the domain is verified in Resend |
| `GA_ID` | Optional GA4 id (`G-…`). Needs a redeploy to take effect |

Without `RESEND_API_KEY` and `FORM_TO`, the forms show visitors the phone number instead of failing silently.

Analytics: turn on **Vercel → Analytics** for the project. The tracking script is already on every page.
