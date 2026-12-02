// 301s from the old Shopify luxxrace.com URLs → the new site. Single source of truth:
// build.mjs writes these into vercel.json and check.mjs tests every OLD_URLS entry against them.
// Order matters: Vercel uses the first matching rule.
import { CATEGORIES } from './site.mjs';
import { POSTS } from './posts.mjs';

const cats = CATEGORIES.map(c => c.id);

export const REDIRECTS = [
  // collections → shop categories
  ['/collections', '/shop/'],
  ['/collections/all', '/shop/'],
  ['/collections/frontpage', '/shop/'],
  ['/collections/exhaust-mufflers-tips', '/shop/exhaust/'],
  ...cats.map(c => [`/collections/${c}`, `/shop/${c}/`]),
  ...cats.map(c => [`/collections/${c}/:rest*`, `/shop/${c}/`]),   // /collections/x/products/y, filters, paging
  ['/collections/:rest*', '/shop/'],
  // products (only two shirts were ever published)
  ['/products/luxx-race-logo-t-shirt', '/shop/apparel/'],
  ['/products/luxx-race-small-logo-t-shirt', '/shop/apparel/'],
  ['/products/:rest*', '/shop/'],
  // pages
  ['/pages/performance-service', '/services/'],
  ['/pages/request-for-quote', '/contact/?type=quote'],
  ['/pages/quotes-history', '/contact/?type=quote'],
  ['/pages/contact', '/contact/'],
  ['/pages/shop', '/shop/'],
  ['/pages/ccpa-opt-out', '/privacy/'],
  ['/pages/:rest*', '/'],
  // blog
  ...POSTS.map(p => [`/blogs/luxx-race/${p.slug}`, `/blog/${p.slug}/`]),
  ['/blogs/:rest*', '/blog/'],
  ['/blogs', '/blog/'],
  // Shopify system pages
  ['/policies/:rest*', '/privacy/'],
  ['/cart', '/shop/'],
  ['/cart/:rest*', '/shop/'],
  ['/checkout', '/shop/'],
  ['/account', '/contact/'],
  ['/account/:rest*', '/contact/'],
  ['/search', '/shop/'],
  ['/agents.md', '/llms.txt'],
  ['/sitemap_:file', '/sitemap.xml'],
];

// Every URL in the old Shopify sitemap (2026-12-01) plus footer links → where it must land.
export const OLD_URLS = [
  ['/', '/'],
  ['/agents.md', '/llms.txt'],
  ['/products/luxx-race-logo-t-shirt', '/shop/apparel/'],
  ['/products/luxx-race-small-logo-t-shirt', '/shop/apparel/'],
  ['/pages/contact', '/contact/'],
  ['/pages/shop', '/shop/'],
  ['/pages/ccpa-opt-out', '/privacy/'],
  ['/pages/request-for-quote', '/contact/?type=quote'],
  ['/pages/quotes-history', '/contact/?type=quote'],
  ['/pages/performance-service', '/services/'],
  ['/collections/frontpage', '/shop/'],
  ['/collections/apparel', '/shop/apparel/'],
  ['/collections/accessories', '/shop/accessories/'],
  ['/collections/air-intakes', '/shop/air-intakes/'],
  ['/collections/body-aero', '/shop/body-aero/'],
  ['/collections/driveline', '/shop/driveline/'],
  ['/collections/electronics', '/shop/electronics/'],
  ['/collections/engine', '/shop/engine/'],
  ['/collections/exhaust', '/shop/exhaust/'],
  ['/collections/fuel-system', '/shop/fuel-system/'],
  ['/collections/suspension', '/shop/suspension/'],
  ['/collections/supercharger', '/shop/supercharger/'],
  ['/collections/turbocharger', '/shop/turbocharger/'],
  ['/collections/tires', '/shop/tires/'],
  ['/collections/wheels', '/shop/wheels/'],
  ['/collections/exhaust-mufflers-tips', '/shop/exhaust/'],
  ['/blogs/news', '/blog/'],
  ['/blogs/luxx-race', '/blog/'],
  ['/blogs/luxx-race/cts-v3-cold-air-intake-kit-impressions', '/blog/cts-v3-cold-air-intake-kit-impressions/'],
  ['/blogs/luxx-race/mkiv-supra-cluster-lighting-upgrade', '/blog/mkiv-supra-cluster-lighting-upgrade/'],
  ['/blogs/luxx-race/zr1-intercooler-pump-not-working', '/blog/zr1-intercooler-pump-not-working/'],
  // not in the sitemap but linked from the old footer / Shopify defaults
  ['/collections/all', '/shop/'],
  ['/policies/privacy-policy', '/privacy/'],
  ['/policies/terms-of-service', '/privacy/'],
  ['/policies/refund-policy', '/privacy/'],
  ['/policies/shipping-policy', '/privacy/'],
  ['/cart', '/shop/'],
  ['/search', '/shop/'],
  ['/account/login', '/contact/'],
  ['/collections/exhaust/products/some-part', '/shop/exhaust/'],
  ['/sitemap_products_1.xml', '/sitemap.xml'],
];
