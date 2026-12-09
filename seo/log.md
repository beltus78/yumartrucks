# SEO log — yumartrucksconstructionequipment.us

## 2026-12-09 — launch
- Rebuilt from the WordPress backup as a Cloudflare Worker: 30 items (8 trucks/trailers, 14 containers, 5 tanks, 3 tire sizes), 4 category pages, 6 buying guides, how-to-buy, delivery, services, about, contact, FAQ.
- Old WordPress tire "article products" merged into /guides/truck-tire-sizes-explained; old blog post → /guides/heavy-equipment-buying-guide.
- 301 redirects for every old /product/, /product-category/ and page URL (src/redirects.ts), on both domains.
- Schema: Organization, WebSite, FAQPage, ItemList, Product/Offer, LocalBusiness, Article, BreadcrumbList. Sitemap /sitemap.xml, robots.txt, IndexNow key file.

## 2026-12-09 — truck brands
- Added /brands hub + 9 brand pages (/brands/kenworth, peterbilt, mack, freightliner, international, western-star, autocar, ford, battle-motors): current model lineups (checked against 2026 press coverage — Mack Keystone replaces Pinnacle; Western Star 57X retired; International S13 in LT/RH/HX/HV), Brand + FAQPage + BreadcrumbList schema, quote form prefilled via /quote?brand=<slug>.
- "Brands" in main nav and footer; brand section on home; brand chips on /inventory/trucks-equipment; Kenworth listings link to /brands/kenworth.
- Photos: Wikimedia Commons CC BY-SA (credits shown on each image). Sitemap now 60 URLs.
