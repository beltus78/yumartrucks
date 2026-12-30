# Notes for AI agents — yumartrucksconstructionequipment.us
- Site for **YUMAR TRUCKS & CONSTRUCTION EQUIPMENTS L.L.C.** (Florida LLC, document no. L11000120293), 1325 NW 93rd Ct, Ste B105, Doral, FL 33172-2834 · phone/WhatsApp +1 (727) 591-0017 · info@yumartrucksconstructionequipment.us. All in `src/site.ts`. Never invent or change company details, reviews, certifications or stock figures.
- Plain Cloudflare Worker (TypeScript, server-rendered HTML, no framework), D1 `yumartrucks`, static files in `public/`. English only (en-US), no language prefix.
- Routing, forms, emails, sitemap: `src/index.ts` · pages: `src/pages.ts` · layout, cards, logo, truck drawings: `src/html.ts` · FAQ, terms, privacy + mini markdown: `src/content.ts` · old WordPress URL redirects: `src/redirects.ts` (never remove entries).
- Catalog: `src/catalog.ts` — `CATS` (/inventory/<slug>), `ITEMS` (/item/<slug>). Slugs are permanent URLs — never rename; add a redirect if one must change.
- Business rules (owner's decisions, Dec 9, 2026): buyers in the **USA and Canada** only. Prices shown in USD where the owner set one; otherwise "Price on request" — never invent a price. Exception he asked for on Dec 30, 2026: the 17 top-seller listings added that day carry prices set from cited US market prices (sources in `seo/log.md`), each with a `priceNote`. Every item has a quote request; **no online checkout**. Payments: bank wire / ACH, Zelle, Chime, Apple Pay, Cash App (details only in a written invoice). **No financing or lease-to-own** — never offer it. Product lines: trucks & heavy equipment (machinery sourced on request), shipping containers, water tanks, truck tires. **No scrap/commodities.**
- Truck listings: never show a dealer name, VIN, stock number or dealer screenshots. Trucks use vector illustrations (`truckArt`); photos are sent with quotes. Keep the "trademarks of their owners / independent seller" notes.
- Images: `public/img/c-*`, `t-*`, `tire-*` come from the owner's old site; `x-*` are Pexels photos (free licence); `brand-*` are Wikimedia Commons CC BY-SA photos — the credit (author, licence link, file page) in `src/brands.ts` MUST stay visible next to them. Don't put another truck maker's photo on a Kenworth listing.
- Brands: `src/brands.ts` → /brands and /brands/<slug> (kenworth, peterbilt, mack, freightliner, international, western-star, autocar, ford, battle-motors). Independent seller — never claim to be an authorized dealer.
- Design: "heavy-duty motion" — `public/motion.js` (data-reveal, data-split, data-hook, data-haz, data-count, data-stagger, data-steps, hero Ken Burns) + `public/styles.css`. No scroll-story hero on this site (owner's choice).
- Only domain: yumartrucksconstructionequipment.us (owner, Dec 9, 2026: the old .com is not used). Old WordPress paths (/product/…, /product-category/…) still 301 on this domain via `src/redirects.ts`.
- Run `npm run check` before committing. Bump `?v=` on styles.css/app.js/motion.js in `src/html.ts` after changing them.

## SEO (automated tasks run on this repo)
- Deploys from `main` (Cloudflare Workers Builds: push = deploy).
- Guides: `src/guides.ts` (format notes at top). Served at `/guides/<slug>`. Append to `GUIDES` with `published: "YYYY-MM-DD"`, unique slug, title ≤ 65 chars, description 110–160 chars, `img` = an existing file in public/img.
- Real internal URLs: `/`, `/inventory`, `/inventory/<cat>` (trucks-equipment, shipping-containers, water-tanks, truck-tires), `/item/<slug>`, `/quote`, `/how-to-buy`, `/delivery`, `/services`, `/about`, `/contact`, `/faq`, `/guides`, `/guides/<slug>`, `/brands`, `/brands/<slug>`.
- Sitemap `/sitemap.xml` is built in `src/index.ts`; static pages use `CONTENT_UPDATED` — bump it only when those pages really change. /thanks, /terms, /privacy are noindex on purpose.
- Schema: Organization (site-wide), WebSite + FAQPage on home, ItemList on listings, Product (+ Offer only when a price is set) and FAQPage on items, LocalBusiness on /contact, Article on guides, BreadcrumbList.
- Log every SEO change in `seo/log.md`. IndexNow key: `d67aa540798fe8de731f5668dc900f07` (file in `public/`).
- Market: US + Canadian contractors, fleets, owner-operators, farms, municipalities, dealers (American English). Topics: Kenworth model comparisons (T680 vs T880, W900), dump truck chassis specs, box trucks, step-deck trailers, container sizes / reefers / office containers / delivery prep / buying in a specific state or province, water tank materials and sizing, truck tire sizes and positions, heavy machinery buying checklists.
- Never: invented prices or statistics, financing offers, delivery-time promises, dealer names/VINs, claims of brand authorization, changing payment methods, contact or company details, or URLs.

## Local
`npm install && npx wrangler d1 migrations apply yumartrucks --local && npx wrangler dev --port 8787 --ip 127.0.0.1` · `npm run check`
