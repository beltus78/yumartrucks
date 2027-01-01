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

## 2026-12-10 — areas we serve (location pages), batch 1
- New /locations hub, /locations/united-states and /locations/canada (buying notes: state rules, RIV/CBSA/GST-HST for Canada, sea-can wording), plus state pages from `src/regions/*.ts` rendered by `src/locpages.ts`.
- Batch 1: 14 Southern states (FL, GA, SC, NC, VA, AL, MS, LA, TX, TN, KY, AR, OK, WV). Each page has its own intro, cities, ports/rail/interstates, buyer table linking real items, climate, road rules, FAQ (FAQPage), Service + BreadcrumbList schema, nearby-state links. No prices invented, no local branch claimed.
- Competitor pattern checked (Comvoy, MyLittleSalesman, Penske Used Trucks, Purple Wave, BoxHub, Eveon, Container One, Conexwest): they rank with "[category] for sale in [state/city]" listing pages; ours answer the buying questions those pages don't.
- Footer "Areas we serve" link; /delivery links to /locations. Sitemap includes all location URLs (lastmod LOC_UPDATED).
- Fix Queue: http:// and www now 301 in one hop to https apex; Product JSON-LD only on items with a set price ("Price on request" items keep FAQ + breadcrumbs).

## 2026-12-10 — location pages, batches 2–3
- West & Mountain (13): CA (CARB Truck & Bus / Clean Truck Check note), OR (weight-mile tax), WA (chain requirement), NV, AZ, NM (weight-distance tax), CO (I-70 chain law, rainwater limits), UT, ID, MT, WY (I-80 wind closures), AK (Port of Alaska / Alaska Highway), HI (inter-island barge).
- Midwest & Plains (12): OH, IN, IL, MI (164,000 lb, frost laws), WI, MN, IA, MO, KS, NE, SD, ND.

## 2026-12-10 — location pages, batch 4
- Northeast & Mid-Atlantic (12): PA (posted & bonded roads), NY (NYC DOT container permit, Thruway, border crossings), NJ (Port Newark–Elizabeth, GSP truck ban), DE, MD (Port of Baltimore ro-ro, harbor tunnel hazmat), DC (DDOT public space permit), CT (parkway truck ban), RI, MA, VT (mud season postings), NH, ME. All 50 states + DC now covered.

## 2026-12-10 — location pages, batch 5 (Canada)
- 13 provinces and territories: ON (CVOR, speed limiters, reduced load period), QC (dégel, CTQ), BC (chains Oct 1–Mar 31), AB (sea cans, road bans, CVIP, GST only), SK, MB (CentrePort, winter roads), NB, NS, PE (Confederation Bridge), NL (Marine Atlantic), YT, NT (ice roads, Hay River barge), NU (sealift). Each with the province's sales-tax structure (no rates), RIV/CBSA import notes, "sea cans" wording.
- 67 location URLs in the sitemap (hub + 2 countries + 64 regions). All internal links on location pages checked: 117 unique, all 200.

## 2026-12-10 — 17 buyer-intent guides + home links
- New guides (`src/guides-more.ts`, appended to GUIDES): used semi truck inspection checklist, Kenworth T680 vs T880, Kenworth W900 buyer's guide, day cab vs sleeper, box truck buying guide (26,001 lb CDL threshold), step deck vs flatbed vs lowboy, importing a truck from the USA to Canada (RIV/CBSA/CUSMA/GST-HST), sea cans in Canada, container foundation & site prep, office containers, hazmat storage containers, livestock water tank sizing, rainwater tank sizing (0.623 gal/sq ft/in), rural fire reserve tanks, steer/drive/trailer tire positions, buying remotely without scams, used excavator/loader/dozer checklist.
- Guides cross-link to state/province pages and real items; all internal links checked (200).
- Home: new "Areas we serve" section linking /locations, USA, Canada and all 64 regions.
- Not done on purpose: separate city/town pages (the site has no town target list, and near-identical city pages risk being treated as doorway pages). Major cities are covered inside each state/province page.

## 2026-12-10 — submissions
- Google Search Console (domain property): sitemap resubmitted — read successfully, 144 pages discovered. Indexing requested for /locations; Google's daily URL-inspection quota was then hit, so other pages rely on the sitemap.
- IndexNow: all 144 sitemap URLs POSTed to api.indexnow.org with key d67aa540798fe8de731f5668dc900f07 (key file live at /d67aa540798fe8de731f5668dc900f07.txt) — HTTP 200.

## 2026-12-11 — guide: 20ft vs 40ft vs 40ft high cube
- Keyword: "40ft shipping container for sale delivered" (Competitor Watch row, High — conexwest.com / boxhub.com). New guide /guides/20ft-vs-40ft-vs-high-cube-container ("20ft vs 40ft vs 40ft High Cube Shipping Containers: Which to Buy"): side-by-side ISO dimensions (inside, door opening, volume, tare ranges — checked against DHL and Mainfreight spec tables), when each size fits, high cube use cases, reefer option, one-trip vs cargo-worthy vs WWT grades, delivery prep per size (truck run, base), delivered-quote steps. No prices, no delivery times; delivery "quoted to your ZIP or postal code".
- Links: /inventory/shipping-containers, /item/20ft-shipping-container, /item/20ft-high-cube-container, /item/40ft-shipping-container, /item/high-cube-shipping-container, /item/40ft-double-door-container, /item/20ft-refrigerated-container, /item/40ft-reefer-container, /delivery, /quote, plus sizes, site-prep and reefer guides. All 200 locally.
- New item pages: none needed — the 40 ft high cube (/item/high-cube-shipping-container), 20 ft high cube and 20/40 ft reefers already exist with dimensions and "quoted to your ZIP" delivery wording. Did not add other container types (none supplied per the repo).
- Search Console: not used (sheet row). Competitors: Conexwest frames 20 vs 40 by cubic volume/break-even; BoxHub ranks with location-priced "delivered" 40 ft listing pages. Gap vs them: no per-location delivered pricing (by design — quoted).
- Next ideas: 40 ft high cube item page could get a door-opening + tare spec row and an FAQ ("how much room for delivery?"); guide "one-trip vs used container grades"; "container delivery in [state]" sections already exist on location pages — link this guide from /locations hub.

- 2026-12-11: GA4 lead events added — successful quote/order/contact/wholesale forms send generate_lead, account sign-ups send sign_up. GA tag and consent setup unchanged.

- 2026-12-11: Added the uptime monitor for all 13 sites (src/monitor.ts, cron every 5 min, alerts to beltusngwese@gmail.com after 2 failed checks, and when back up). No change to the Yumar pages.

## 2026-12-14 — deep check
- Local build (tsc) passes; all 145 sitemap URLs crawled locally and live: 200, one h1, unique titles/descriptions, canonicals, OG tags, JSON-LD valid (Product only with offers), no broken links/images. http/www → https apex in one 301; HSTS, nosniff, X-Frame-Options present; GA4 and lead events intact; uptime monitor cron intact. No fixes needed.
- IndexNow: full sitemap submitted 2026-12-14 (145 URLs, HTTP 200).

## 2026-12-15 — Kenworth T880 Dump Truck Buyer's Guide: Used & New
- Keyword: "used Kenworth T880 dump truck for sale" (research angle: "Kenworth T880 dump truck buyer's guide"). Source: Competitor Watch sheet, row 35 (Medium). URL: /guides/kenworth-t880-dump-truck-buyers-guide.
- Content: T880 vs T880S hood/front-axle (116.5"/122.5" BBC; T880S 114" BBC, 14,600–22,800 lb set-forward front axle, 28/29.5/31.5" bumpers), axle layouts (tandem, tri-axle, quad, twin steer), engines by year (MX-13 standard; Cummins ISX15/X15 incl. 2025 T880S performance hood up to 605 hp; MX-11; PX-9; ISX12N 2018, X15N 2024), TX-12 / TX-12 PRO / TX-18 transmissions, body types, used dump inspection (frame, PTO/hoist, floor, suspension/lift axles, tires, DPF/emissions, records), general federal/state/provincial weight-law note. Facts checked against Kenworth news pages and trade press (Trucking Info, TT News). No prices, stats or financing.
- Links: /brands/kenworth, /item/2026-kenworth-t880-day-cab, /item/2026-kenworth-t480-dump-chassis, /inventory/trucks-equipment, /how-to-buy, /quote, /item/315-80r22-5-truck-tires, guides t680-vs-t880, dump-truck-chassis, used-semi inspection, import-to-Canada — all 200 locally.
- Search Console: not used (sheet row). Competitors: listing aggregators win on listing volume (hundreds of T880 dump units, filters by axle count); they don't explain specs or inspection. Product gap: no T880 dump-body unit in ITEMS (only a T880 day cab and T380/T480 dump chassis) — a real T880 tri-axle/quad dump listing from the owner would help this query.
- Next ideas: "tri-axle vs quad-axle dump truck" guide; "dump body types: steel vs aluminum"; Peterbilt 567 dump truck buyer's guide.

## 2026-12-15 — Gap products added
- 17 new "sourced to order" listings (no price → "Price on request", quote only, no Product/Offer markup; FAQ + breadcrumbs only). Trucks: Kenworth T880 tri-/quad-axle dump truck, Kenworth W990, Kenworth T680 sleeper, Peterbilt 389 (and 589), Peterbilt 567 dump truck, Mack Granite dump truck, Western Star 49X, Freightliner Cascadia, International HX520/HX620 dump truck, 26 ft non-CDL box truck, RGN lowboy trailer. Machinery: CAT 320 excavator, CAT D6 dozer, John Deere 310 backhoe, Bobcat skid steer loader, mid-size wheel loader. Tanks: water transport (leg) tank.
- Why: owner's gap list (dump trucks by make, long-hood/sleeper tractors, box trucks, lowboys, the machines buyers search by model); Search Console (28 days) shows brand-page impressions with no matching listing ("western star trucks for sale", "freightliner trucks", "mack truck models", "peterbilt trucks models") and water-tank queries with no product ("transport water tanks", "water hauling tank", "water tanks for transport"). The T880 dump guide (today) flagged the missing T880 dump listing.
- Specs are model-level only, checked against manufacturer pages and trade press (Kenworth news, cat.com, deere.com spec via CEG, bobcat.com, westernstartrucks.com, international.com, macktrucks.com, Trucking Info, CCJ, DTNA press). No unit year, mileage, hours, VIN, dealer name or price. Wording: "sourced to order", never "in stock". Independent-seller / trademark note on every page.
- Code: `Item.sourced/seoTitle/seoDesc/added` (optional, backwards-compatible); sourced pages get their own FAQ ("Do you have one on the lot?"), illustration caption and "typical model specifications" note. New vector illustrations in `truckArt`: lowboy, tank, excavator, dozer, backhoe, skidsteer, loader. Brand pages for Peterbilt, Mack, Freightliner, International and Western Star now list their items (heading "trucks we list & source"). Sitemap: per-item `added` lastmod; /inventory, category and listing brand pages lastmod 2026-12-15.
- Links: /inventory, /inventory/trucks-equipment, /inventory/water-tanks, /brands/<slug>; T880 dump guide → T880 dump + 567, Granite, HX, 49X; step-deck guide → RGN lowboy; box truck guide → 26 ft box truck; used equipment checklist → the five machines (updated: 2026-12-15). All 67 internal links on new/changed pages 200 locally.
- Left out: Peterbilt 579 and International LT (covered on brand pages; kept the batch to ~15), container types (40 ft high cube, 20/40 reefers, office and open-side already listed; flat rack skipped — lower lead value and no suitable image), more tank sizes (existing images don't match specific sizes).

- 2026-12-17: GA4 WhatsApp tracking — every click on a WhatsApp link (wa.me / api.whatsapp.com) or WhatsApp button now sends the event whatsapp_click (link_url, link_text, page_path). GA tag and consent setup unchanged.

## 2026-12-18 — 5,500 & 10,000 gallon water tanks (guide + 2 listings + category sizes table)
- Keyword: "5500 gallon water tank" (cluster: "10000 gallon water tank / poly tank", "transport water tanks"). Source: Search Demand rows 136, 137, 138 + Competitor Watch row 83 (High, ntotank.com).
- New guide /guides/5500-10000-gallon-water-tank-guide ("5,500 vs 10,000 Gallon Water Tanks: Sizes & Buying Guide"): liters vs gallons (10,000 L ≈ 2,640 gal), typical dimensions (5,500 gal ≈ 102 in × 160–166 in; 10,000 gal ≈ 140 in × 160 in — checked against Norwesco/Bayteccontainers spec pages), water weight full, ~800 lb/sq ft on the pad, 102 in legal width vs over-dimensional delivery, one big tank vs two 5,500s, fittings, NSF/ANSI 61 for potable, specific gravity for fertilizer/brine, transport tank pointer, quote checklist. No prices, no delivery times.
- New sourced-to-order listings (price on request, no Offer markup): /item/5500-gallon-water-tank, /item/10000-gallon-water-tank — model-level specs only ("varies by maker"). New vector illustration `vtank` (vertical tank) in truckArt.
- /inventory/water-tanks: intro now says "2,640 to 10,000 gallons" + "transport water tanks for trucks and trailers" (SD 138); new "Water tank sizes in gallons" table (gallons/liters/typical size for every tank listing) and a "Transport water tanks for trucks and trailers" section linking the leg tank (Cat.extra, rendered under the listings).
- /item/10000-liter-water-tank: seoTitle/seoDesc now show "2,640-Gallon" (price unchanged, $2,109), about text links the 5,500 and 10,000 gallon tanks. CATALOG_UPDATED → 2026-12-18.
- All internal links on the 5 new/changed pages (39 unique) 200 locally; one h1, title, description, canonical OK; guide on /guides and in sitemap.
- Search Console (from the sheet rows): "5500 gallon water tank" 22 impr pos 59 (top query of the month, no page); "10000 gallon water tank" 24 impr pos 76 landing on the 10,000-LITER page (unit mismatch); "transport water tanks" 8 impr pos 10.5.
- Competitors: NTO Tank ranks with one page per size and color (Norwesco 5,500 gal black/green/white, cone bottom) with dimensions and shipping info; we now have per-size pages but no color/cone-bottom variants.
- Next ideas: SD 139 (day cab vs sleeper comparison table near top), SD 142 (Freightliner title/H1 "Cascadia, M2 106, 114SD"), SD 141 / CW 84 (hazmat container listing), SD 140 (solar container wording), 2,500 / 3,000 gallon tank listings, cone-bottom tanks, water tank trucks (CW 85) if Beltus can source them.

## 2026-12-21 — Site check (deep)
- Local build (tsc) passes; all 166 sitemap URLs (+ /thanks, /terms, /privacy, /quote, /contact) crawled locally and live: 200, one h1, unique titles ≤ 65 / descriptions 110–160, canonicals, OG tags, JSON-LD valid (Product only with offers), no broken internal links/images, no placeholders. /thanks, /terms, /privacy noindex as intended. http/www → https apex in one 301; old WordPress paths still 301; HSTS, nosniff, X-Frame-Options present; TLS valid to 2027-01-17. Uptime monitor cron intact.
- GA4 (owner saw 0 sessions yesterday, 19 in 7 days): the tag is in every page's server HTML (gtag.js?id=G-JNV9S5D7CZ + gtag('config','G-JNV9S5D7CZ')), no CSP or consent-default-denied blocks it, gtag.js loads (200) with the ID configured, and the generate_lead / whatsapp_click blocks are live in /app.js. Tag is not the cause — low numbers reflect low traffic (or a GA property/stream/filter setting). No fixes needed.

## 2026-12-22 — Hazmat storage containers (guide rewrite + 10/40 ft listing + 20 ft listing SEO)
- Keyword: "hazmat storage container" (cluster: "hazardous material storage container(s)"). Source: Search Demand row 141 (rising) + Competitor Watch row 84 (Medium, unitedrentals.com / globalindustrial.com Securall). Type: page improvement + gap listing.
- /guides/hazmat-chemical-storage-container-guide rewritten (≈350 → ≈1,070 words; updated 2026-12-22): new title "Hazmat Storage Containers: Sizes, Drum Capacity & Buying Guide", sizes table (10/20/40 ft footprints), 55-gal drum layout math (≈23 in drum, 4 per 48×40 pallet, aisle, racking), sump sizing per 40 CFR 264.175 (10% of total or largest container, worked 16-drum example), SPCC/Canada pointer, ventilation/fire rating/explosion relief/grounding/segregation options, users, fire-code questions (NFPA 30 / IFC), delivery and site prep. No prices, no drum counts claimed for our units.
- New sourced-to-order listing /item/10ft-40ft-hazmat-storage-container (price on request, no Offer markup; footprint-level specs only, drum capacity "confirmed in your quote").
- /item/20ft-hazmat-storage-container: seoTitle/seoDesc (price unchanged, $3,400), new "Drum capacity and sump size" section linking the guide and the 10/40 ft listing. CATALOG_UPDATED → 2026-12-22.
- Checks: tsc passes; 3 pages 200, one h1, title/description/canonical OK; all 32 unique links on them 200 locally; guide on /guides, new item on /inventory/shipping-containers and in the sitemap.
- Search Console (28 days): hazmat cluster all on the guide/listing, 0 clicks — "hazardous material storage containers" 10 impr pos 27.5, "hazmat storage container" 7 impr pos 58.7 (guide) / 4 impr pos 81 (item), "hazardous material storage container" 5 impr pos 22.8 (item). Still notable: "10000 gallon poly tank" 39 impr pos 61 and "10000 gallon water tank" 37 impr pos 80 still land on the 10,000-LITER page (new 10,000-gallon page not yet picked up — request indexing); "storage tanks" 20 impr pos 10.9 on /inventory/water-tanks.
- Competitors: Securall/Global Industrial list prefab lockers by drum count (4, 6, 12, 16, 32 drum) with sump gallons, FM/UL approval and explosion-relief panels; United Rentals lists a 10×8×8.5 ft unit for rent or buy. Gap: we can't state drum counts/sump gallons or FM approval without a real supplier spec — quote-based layout instead. No rental (not offered).
- Next ideas: SD 142 (Freightliner title/H1 "Cascadia, M2 106, 114SD"), SD 139 (day cab vs sleeper table), SD 140 (solar container wording — only if 10 ft is real), prefab drum hazmat lockers listing if the owner can source them with real specs, "storage tanks" hub wording.

## 2026-12-25 — Freightliner brand page (page improvement)
- Keyword: "freightliner trucks for sale" (cluster: "freightliner trucks", "daimler freightliner trucks for sale", misspellings frightliner / friegtliner / freightkiner). Source: Search Demand row 142 (low CTR — 42 impr, 0 clicks, avg pos 54, landing /brands/freightliner). URL: /brands/freightliner.
- Title → "Freightliner Trucks for Sale — Cascadia, M2 106, 114SD"; H1 → "Freightliner trucks for sale — Cascadia, M2 106, 114SD"; new meta description (158 chars). Misspellings not stuffed into copy; "Daimler Freightliner" covered naturally (built by Daimler Truck North America).
- New sections (~800 words): "Freightliner models we source on request" table (Cascadia, M2 106 Plus, 108SD Plus, 114SD Plus — cab BBCs, engine families and hp ranges from freightliner.com spec pages; Plus series facts from Trucking Info, Sept 2022), Cascadia day cab vs sleeper, M2 106 medium duty (up to 66,000 lb GVWR; 26 ft non-CDL box truck), 108SD/114SD severe duty (114SD: DD13 + DT12-V, tandem drives to 58,000 lb, tridem option, set-forward/set-back front axle), used Freightliner checklist; 2 new FAQs ("Which Freightliner trucks can you get?", "Do you have Freightliner trucks on your lot?" → sourced to order). Independent-seller wording kept; no prices, no stock claims.
- Code: `Brand.seoTitle/seoDesc/h1/more/faq/updated` (optional; other brand pages unchanged). Sitemap lastmod for the brand = later of CATALOG_UPDATED and `updated`.
- Links: /item/freightliner-cascadia, /item/26ft-box-truck, /quote?brand=freightliner, guides day-cab-vs-sleeper-truck, box-truck-buying-guide, dump-truck-chassis-buying-guide, steer-drive-trailer-tire-positions, used-semi-truck-inspection-checklist, import-truck-from-usa-to-canada. All 39 unique links on the page 200 locally; one h1; title/description/canonical OK.
- Competitors: listing aggregators win "freightliner trucks for sale" with unit volume; Freightliner's own site owns model/spec queries. Our angle: model-by-model sourcing guide + quote. Product gap: no M2 106 or 114SD listing page (only Cascadia) — sourced-to-order M2 106 box/flatbed and 114SD dump/mixer listings would match these searches.
- Next ideas: SD 139 (day cab vs sleeper comparison table near the top + T880 day cab / T680 sleeper links), SD 140 (solar container wording — only if 10 ft units are real), SD 143 (home: quote + 4 lines above the fold on mobile), M2 106 / 114SD sourced listings.

## 2026-12-28 — Deep site check + markdown table fix
- Local build (tsc) passes; all 167 sitemap URLs (+ /thanks, /terms, /privacy, /quote, /contact) crawled locally and live: 200, one h1, unique titles ≤ 65 / descriptions 110–170, canonicals, OG tags, JSON-LD valid (Product only with offers), all 228 internal links/images 200, GA4 tag in head. http/www → https apex in one 301; HSTS, nosniff, X-Frame-Options present; TLS valid to 2027-01-22. Uptime monitor cron and __leadEvents/__waTrack intact. /thanks, /terms, /privacy noindex as intended.
- Fixed: markdown tables written directly under a heading or paragraph (no blank line) were shown as raw "| a | b | |---|" text on 15 pages (/delivery, /locations/united-states, /locations/canada and 12 guides: shipping-container-sizes, truck-tire-sizes-explained, dump-truck-chassis-buying-guide, choosing-a-water-storage-tank, refrigerated-container-guide, kenworth-t680-vs-t880, day-cab-vs-sleeper-truck, box-truck-buying-guide, step-deck-vs-flatbed-vs-lowboy, sea-cans-canada-buying-guide, shipping-container-foundation-site-prep, steer-drive-trailer-tire-positions). `md()` in src/content.ts now splits table runs into their own block; no copy changed.

## 2026-12-28 — Lead conversion: shorter quote form, prefilled quote CTAs, mobile quote/WhatsApp bar
- Data (GA4 568771005, 28 days): 2 form_start, 0 leads, 2 whatsapp_click; ~70 sessions, many 0–1 s "Direct" bot visits. GSC: 2,885 impressions / 5 clicks — almost all at average position 20–50 (page 2+), so a ranking issue, not a snippet issue.
- Forms tested locally end to end (Playwright iPhone 13, local D1): /quote and /contact both worked before (row saved, /thanks or success message, generate_lead fired before redirect, email failure is caught and never loses the lead). No JS errors.
- /quote friction: required fields 6 (name, email, phone, state, city, ZIP) + item/description → now name, email OR phone/WhatsApp, state/province, and what you need (quote-list item or description/message). Company, city, ZIP, buyer type, timing, payment and message moved under "Optional details" (still stored; empty email/phone/city/zip saved as ""). Buyer confirmation email only sent when an email is given; sales email says to reply by phone/WhatsApp when no email. Clear error messages per case; typed data kept. Quote redirect waits 400 ms so the GA4 lead hit can go out. Thanks page wording: "If you gave an email, a copy…".
- Path: every /item/<slug> has a "Request a quote" button (→ /quote?item=<slug>, item added to the list) next to "Add to quote list"; every /inventory/<cat> header has "Request a quote" (→ /quote?cat=<slug>, description prefilled) + WhatsApp. Mobile (≤700 px) sticky bar "Request a quote" + "WhatsApp" (+1 727 591 0017, the real number) on all pages except /quote, /thanks, /contact; it replaces the floating WhatsApp bubble on mobile. Item/category bars prefill the item/category. styles.css v3, app.js v5. Lead-event and WhatsApp tracking code untouched; monitor untouched.

## 2026-12-30 — 17 top-selling products added with prices
- Why: owner asked for the top-selling products in the niche (USA first, then Canada), whether the site has them, and to add the missing ones with a price. All are "sourced to order", quote only, and each page says what the price covers (`priceNote`). Prices are set inside the market range seen on 2026-12-30.
- Demand sources: Equipment World / EDA financed sales (compact track loaders and skid steers May 2025–Apr 2026, mini excavators Jun 2025–May 2026, first half 2026 video); Modern Tire Dealer / USTMA top replacement truck tire sizes (2018 shipments, the newest ranking found); National Tank top 10 poly tanks; Tank Depot best sellers; Loewen 1776 Trailers (7x14 14K); Haul Terminal (dry van most common).

| Listing | Price | Market prices seen (source) |
|---|---|---|
| Kubota SVL75-3 | $77,900 | $75,600–$90,300 new with cab (forestrytrader.com, kitsaptractor.net) |
| Cat 255 | $79,500 | $72,500–$101,000, most $76,100–$82,900 (petersoncat.com) |
| Kubota KX040-5 | $79,900 | $72,185–$83,499 confirmed new with cab; other 2026 units to $96,481 (machinerytrader.com) |
| Cat 305 CR | $86,900 | $80,900–$88,900 for 2026 units with 88–257 hours; no priced unused unit found (tractorhouse.com) |
| 7x14 14K dump trailer | $9,795 | $8,799–$10,699 (aacenter.net), $9,295 (texaspridetrailers.com) |
| 53 ft dry van | $44,900 | $36,759–$62,900 new (haulterminal.com, truckpaper.com, nationwidehaul.com) |
| 500 gal tank | $1,050 | $1,050 (ntotank.com) |
| 1,000 gal tank | $1,600 | $1,550–$1,700 (ntotank.com) |
| 1,500 gal tank | $1,850 | $1,800–$2,200 (ntotank.com, bayteccontainers.com) |
| 2,500 gal tank | $2,299 | $2,200–$2,500 (bayteccontainers.com, tank-depot.com, ntotank.com) |
| 3,000 gal tank | $2,900 | $2,701–$3,000 (tank-depot.com, bayteccontainers.com, ntotank.com) |
| 5,000 gal tank | $5,400 | $5,100–$6,100 (ntotank.com, bayteccontainers.com, tank-depot.com) |
| 525 gal leg tank | $1,299 | $1,280 (tank-depot.com, plastic-mart.com) |
| 1,025 gal leg tank | $2,399 | $2,100–$2,500 (tank-depot.com; the low end is a 1,035 gal tank) |
| 11R24.5 tire | $329 | $289–$520 (digitire.com), $429–$739 (prioritytire.com) |
| 225/70R19.5 tire | $149 | $128–$148 value brands, $351–$387 premium, before FET (tires-easy-truck.com) |
| 275/80R22.5 tire | $399 | $363–$445 before FET (tires-easy.com) |

- Existing "Price on request" items were not changed.
- Code: `Item.priceNote`; drawings for track loader, dump trailer and dry van; the home page "containers from" figure now uses containers only (a tire price would have shown there). Water tank sizes table, category intros and tire category title updated. CATALOG_UPDATED → 2026-12-30.
- Covers Competitor Watch 2026-12-26 "poly water tanks for trucks" (more transport tank sizes).

## 2027-01-01 — Snippet rewrite: /guides/kenworth-t680-vs-t880 (low CTR)
- Search Console (Dec 2026): 154 impressions, 0 clicks, avg position 11; related query "t880 vs t680" (position 14).
- New optional `seoTitle`/`seoDesc` on Guide (used for <title>/meta description only; H1, lead and Article headline unchanged).
- Title "Kenworth T680 vs T880: Which Truck Fits Your Work? | Yumar Trucks" → "Kenworth T680 vs T880: Differences, Specs & Which to Buy". Description → "T680 vs T880: Kenworth's aero highway tractor vs its vocational truck. Hood, axle ratings, suspension and tires side by side, and which one to buy." (147 chars). Facts from the guide's own table; no prices, stats, financing or dealer claims. monitor.ts and app.js untouched.
- Checks: `npm run check`; local page 200, one H1, canonical OK. IndexNow ping after deploy.

## 2027-01-01 — Poly Water Tanks for Trucks & Trailers: Sizing Guide (+ transport tank page)
- Keyword: "poly water tanks for trucks" (cluster: "poly transport tank", "water tanks for trucks/trailers"). Source: Search Demand row 226 (43 impr, 0 clicks, pos 16–31, landing on the reservoir tank) + Competitor Watch row 130 (High; truck/trailer sizing guide was the open part). URL: /guides/poly-water-tanks-for-trucks-trailers.
- New guide (~1,200 words): water weight table (8.34 lb/gal), payload math from the door-jamb placard / trailer GVWR with a worked example, GAWR and tank position, pickup bed tanks vs leg tanks vs elliptical/baffled vs vertical tanks (not for hauling), surge and baffles, tie-downs (49 CFR Part 393 pointer), FMCSA tank-vehicle definition (≥1,000 gal single tank, or >119 gal tanks totaling ≥1,000 gal, temporary attachment counts; N endorsement only where a CDL is needed; check state/province), potable (FDA-compliant / NSF/ANSI 61), fittings and pumps, size-by-job list, quote checklist. No prices, stats, delivery times or financing.
- Page improvement (SD 226): /item/water-transport-tank seoTitle → "Poly Water Transport Tank for Trucks & Trailers — Leg Tanks", new seoDesc (157 chars), about links the guide; /item/pvc-reservoir-water-tank now says it's a stationary tank and links the transport tank + guide (prices unchanged). New optional `Item.updated` → sitemap lastmod (both items 2027-01-01).
- Links: /item/water-transport-tank, /item/525-gallon-water-transport-tank, /item/1025-gallon-water-transport-tank, /item/chemical-resistant-tank, /inventory/water-tanks, /quote?item=water-transport-tank, guides choosing-a-water-storage-tank, livestock-water-tank-sizing, fire-protection-water-tank-rural — all 200 locally; one h1, title, description, canonical OK; guide on /guides and in the sitemap.
- Competitors: NTO Tank / US Plastic / Tractor Supply win with many pickup-bed tank SKUs (roughly 200–450 gal, 39–48 in bottom width, FDA resin) but little sizing advice; our angle is payload math + licensing. Product gap: no pickup-bed (slip-in / low-profile round) tank listings and no elliptical/baffled transport tanks — adding real sizes as price-on-request listings would match these searches.
- Next ideas: SD 225 ("storage tanks" 43 impr pos 10.7 → water-tanks H1/intro + FAQ), SD 227 / CW 132 (315/80R22.5 vs 11R22.5 H2 + table), SD 228 / CW 131 / SD 140 (mobile solar container wording + use cases), SD 229 (sea can vs C-can answer), SD 230 (chemical storage container wording), SD 139 (day cab vs sleeper table).
