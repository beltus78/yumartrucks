import { BY_SLUG, CATS, CAT_BY, ITEMS, MACHINERY, img, inCat, money, type Item } from "./catalog";
import { FAQ, PRIVACY, TERMS, md } from "./content";
import { GUIDES } from "./guides";
import { BRANDS, BRAND_BY, type Brand } from "./brands";
import { REGIONS } from "./locations";
import { HAZ, card, crumbLd, crumbs, esc, itemImg, priceTag, truckArt, type Page } from "./html";
import { BUYER, CA_PROVINCES, PAY, PAY_LABEL, PROMISES, SITE, TIMING, US_STATES, addressLine, tel, waLink } from "./site";

export const abs = (p: string) => SITE.url + p;
export const ogImg = (name: string) => abs(img(name));
export const faqLd = (qs: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") } })),
});
export const faqHtml = (qs: [string, string][]) => `<div class="faq">${qs.map(([q, a]) => `<details data-reveal><summary>${esc(q)}</summary><div>${md(a)}</div></details>`).join("")}</div>`;
const listLd = (items: Item[], name: string) => ({
  "@context": "https://schema.org", "@type": "ItemList", name,
  itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, url: abs(`/item/${i.slug}`), name: i.name })),
});
/** Items for the quote list widget (client side). */
export const quoteData = () => Object.fromEntries(ITEMS.map((i) => [i.slug, { n: i.name, p: i.price ?? 0, c: i.cond, i: i.img ? img(i.img[0]!) : "" }]));

export const head = (eyebrow: string, h1: string, lead: string, extra = "") =>
  `<section class="ph"><div class="wrap"><p class="eyebrow" data-hook>${eyebrow}</p><h1 data-split>${h1}</h1><p class="lead">${lead}</p>${extra}</div>${HAZ}</section>`;

const steps = () => `<ol class="steps" data-steps>
<li data-reveal><b>01</b><h3>Pick your equipment</h3><p>Add trucks, containers, tanks or tires to your quote list — or describe what you need.</p></li>
<li data-reveal><b>02</b><h3>Get a written quote</h3><p>Within ${PROMISES.replyHours}: the exact unit, current photos and delivery to your ZIP or postal code.</p></li>
<li data-reveal><b>03</b><h3>Approve &amp; pay</h3><p>Accept the quote and pay the invoice by wire / ACH, Zelle, Chime, Apple Pay or Cash App.</p></li>
<li data-reveal><b>04</b><h3>Delivered to your gate</h3><p>We arrange transport to your yard, site or terminal anywhere in the USA or Canada.</p></li>
</ol>`;

export const cta = (h = "Tell us what you need on site.", p = `Send your list and we'll reply within ${PROMISES.replyHours} with a written quote and delivery price.`) =>
  `<section class="cta">${HAZ}<div class="wrap cta-in"><div><h2 data-split>${h}</h2><p>${p}</p></div><div class="cta-b"><a class="btn btn-y" href="/quote">Request a quote</a><a class="btn btn-ghost" href="${waLink("Hello Yumar, I'd like a quote for: ")}">WhatsApp us</a></div></div></section>`;

// ---------------- home ----------------
export function home(): Page {
  const trucks = inCat("trucks-equipment").slice(0, 4);
  const conts = ["20ft-shipping-container", "high-cube-shipping-container", "20ft-refrigerated-container", "20ft-mobile-office-container-trailer"].map((s) => BY_SLUG.get(s)!);
  const priced = inCat("shipping-containers").filter((i) => i.price).map((i) => i.price!);
  const body = `
<section class="hero" data-hero>
<div class="hero-bg" aria-hidden="true">${["x-excavator", "c-40ft-blue", "x-dump-truck", "t-10000-yard"].map((n, i) => `<img src="${img(n)}" alt="" width="1400" height="934"${i ? ' loading="lazy"' : ' fetchpriority="high"'} class="kb${i ? "" : " on"}">`).join("")}<span class="hero-shade"></span></div>
<div class="wrap hero-in">
<p class="eyebrow" data-hook>Doral, Florida · Selling across the USA &amp; Canada</p>
<h1 class="hero-h" data-split>Trucks, containers<br>&amp; tanks — <em>ready to roll.</em></h1>
<p class="hero-p">Kenworth trucks, shipping containers, water tanks and commercial truck tires with prices shown, real specs and delivery to your yard. One quote, one invoice, no surprises.</p>
<div class="hero-b"><a class="btn btn-y" href="/inventory">Browse inventory</a><a class="btn btn-ghost" href="/quote">Request a quote</a></div>
</div>
<div class="gauge wrap" aria-label="At a glance">
<div><b data-count="${ITEMS.length}">${ITEMS.length}</b><span>items listed with specs</span></div>
<div><b>${money(Math.min(...priced))}</b><span>containers from</span></div>
<div><b data-count="64">64</b><span>states &amp; provinces served</span></div>
<div><b data-count="2011">2011</b><span>Florida company since</span></div>
</div>
</section>
${HAZ}
<section class="sec"><div class="wrap">
<div class="sec-h"><p class="eyebrow" data-hook>What we sell</p><h2 data-split>Four lines. Heavy duty.</h2></div>
<div class="tiles">${CATS.map((c) => `<a class="tile" href="/inventory/${c.slug}" data-reveal><img src="${img(c.img)}" alt="" width="600" height="420" loading="lazy"><span class="tile-t"><b>${esc(c.name)}</b><small>${inCat(c.slug).length} listed · ${esc(c.line)}</small></span><i class="tile-a" aria-hidden="true">→</i></a>`).join("")}</div>
</div></section>

<section class="sec sec-dark"><div class="wrap">
<div class="sec-h row"><div><p class="eyebrow" data-hook>Trucks &amp; trailers</p><h2 data-split>On the lot now</h2></div><a class="link" href="/inventory/trucks-equipment">All trucks &amp; equipment →</a></div>
<div class="grid g4" data-stagger>${trucks.map((t, n) => card(t, n < 2)).join("")}</div>
</div></section>

<section class="sec brands-sec"><div class="wrap">
<div class="sec-h row"><div><p class="eyebrow" data-hook>Every major American make</p><h2 data-split>Name the brand. We'll find the truck.</h2></div><a class="link" href="/brands">All truck brands →</a></div>
<div class="grid g3 bgrid" data-stagger>${BRANDS.slice(0, 6).map(brandCard).join("")}</div>
${brandStrip()}
</div></section>

<section class="sec sec-steel"><div class="wrap split">
<div><p class="eyebrow" data-hook>How buying works</p><h2 data-split>From quote to gate in four moves.</h2><p class="lead">No checkout, no surprises. Every order is confirmed in writing — unit, condition, photos, delivery and the total — before you pay a cent.</p><a class="btn btn-dark" href="/how-to-buy">How to buy &amp; pay</a></div>
${steps()}
</div></section>

<section class="sec"><div class="wrap">
<div class="sec-h row"><div><p class="eyebrow" data-hook>Shipping containers</p><h2 data-split>Storage that shows up on a truck.</h2></div><a class="link" href="/inventory/shipping-containers">All containers →</a></div>
<div class="grid g4" data-stagger>${conts.map((t) => card(t)).join("")}</div>
</div></section>

<section class="sec"><div class="wrap feat">
<figure class="feat-img" data-reveal><img src="${img("t-10000-yard")}" alt="10,000-liter black poly water tank in a gravel yard" width="1400" height="1050" loading="lazy"></figure>
<div><p class="eyebrow" data-hook>Water tanks &amp; truck tires</p><h2 data-split>Everything the site runs on.</h2>
<p>From a <a href="/item/10000-liter-water-tank">10,000-liter poly tank</a> to stainless thermocline and chemical-resistant tanks — plus <a href="/inventory/truck-tires">11R22.5, 295/75R22.5 and 315/80R22.5 truck tires</a> by the set or the trailer load.</p>
<ul class="ticks"><li>Real specs on every listing</li><li>Current photos and video before you pay</li><li>One invoice for equipment and delivery</li><li>Independent seller — straight answers, no dealer games</li></ul>
<div class="hero-b"><a class="btn btn-dark" href="/inventory/water-tanks">Water tanks</a><a class="btn btn-line" href="/inventory/truck-tires">Truck tires</a></div></div>
</div></section>

<section class="sec sec-dark machinery"><div class="wrap">
<div class="sec-h"><p class="eyebrow" data-hook>Heavy machinery on request</p><h2 data-split>Need iron that isn't listed?</h2><p class="lead">Tell us the machine, size class and budget — we source it and quote it with photos and delivery.</p></div>
<ul class="chips" data-stagger>${MACHINERY.map((m) => `<li data-reveal>${esc(m)}</li>`).join("")}</ul>
<a class="btn btn-y" href="/quote#other">Ask for a machine</a>
</div></section>

<section class="sec"><div class="wrap">
<div class="sec-h row"><div><p class="eyebrow" data-hook>Areas we serve</p><h2 data-split>Delivered to every state and province.</h2></div><a class="link" href="/locations">All areas →</a></div>
<p><a class="link" href="/locations/united-states">Buying in the USA →</a> <a class="link" href="/locations/canada">Buying in Canada →</a></p>
<ul class="bstrip">${REGIONS.map((r) => `<li><a href="/locations/${r.slug}">${esc(r.name)}</a></li>`).join("")}</ul>
</div></section>

<section class="sec"><div class="wrap">
<div class="sec-h row"><div><p class="eyebrow" data-hook>Buying guides</p><h2 data-split>Know before you buy.</h2></div><a class="link" href="/guides">All guides →</a></div>
<div class="grid g3">${GUIDES.slice(0, 3).map(guideCard).join("")}</div>
</div></section>

<section class="sec sec-steel"><div class="wrap narrow"><div class="sec-h"><p class="eyebrow" data-hook>Questions</p><h2 data-split>Straight answers</h2></div>${faqHtml(FAQ.slice(0, 5))}<p><a class="link" href="/faq">All questions →</a></p></div></section>
${cta()}`;
  return {
    path: "/", rawTitle: true,
    title: "Yumar Trucks — Trucks, Shipping Containers, Tanks & Tires",
    description: "Kenworth trucks, shipping containers, water tanks and commercial truck tires with prices and full specs. Doral, FL — delivery across the USA and Canada.",
    image: ogImg("x-excavator"), body,
    jsonLd: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.fullName, url: SITE.url }, faqLd(FAQ.slice(0, 5))],
    scriptData: { items: quoteData() },
  };
}

// ---------------- inventory ----------------
const filters = (withCats: boolean) => `<form class="filters" data-filters role="search" onsubmit="return false">
${withCats ? `<div class="seg" role="radiogroup" aria-label="Category"><label><input type="radio" name="cat" value="" checked><span>All</span></label>${CATS.map((c) => `<label><input type="radio" name="cat" value="${c.slug}"><span>${esc(c.short)}</span></label>`).join("")}</div>` : `<input type="hidden" name="cat" value="">`}
<label class="search"><span class="sr">Search</span><input type="search" name="q" placeholder="Search: T880, 20ft, reefer, 315/80…" autocomplete="off"></label>
<label class="sort"><span class="sr">Sort</span><select name="sort"><option value="">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></label>
<output data-count-out></output></form>`;

export function inventory(): Page {
  const body = `${head("Inventory", "All inventory", `${ITEMS.length} trucks, trailers, containers, tanks and tire sizes — prices in USD, delivery quoted to your ZIP or postal code.`)}
<section class="sec"><div class="wrap">${filters(true)}
<div class="grid g4" data-list>${ITEMS.map((i, n) => card(i, n < 4)).join("")}</div><p class="empty" data-empty hidden>Nothing matches. <a href="/quote#other">Ask us to source it →</a></p>
</div></section>${cta()}`;
  return {
    path: "/inventory", title: "Inventory — Trucks, Containers, Tanks & Truck Tires",
    description: "Browse Yumar's inventory: Kenworth trucks and trailers, 10–40 ft shipping containers, water tanks and commercial truck tires. Prices in USD, USA & Canada.",
    body, jsonLd: [listLd(ITEMS, "Yumar inventory"), crumbLd([["/inventory", "Inventory"]])], scriptData: { items: quoteData() },
  };
}

export function category(slug: string): Page | null {
  const c = CAT_BY.get(slug);
  if (!c) return null;
  const items = inCat(slug);
  const others = CATS.filter((x) => x.slug !== slug);
  const guides = GUIDES.filter((g) => g.body.includes(`/inventory/${slug}`)).slice(0, 3);
  const body = `${head(c.short, c.h1, c.intro, `<p class="ph-meta">${items.length} listed · ${esc(c.body)}</p><div class="hero-b"><a class="btn btn-y" href="/quote?cat=${slug}">Request a quote</a><a class="btn btn-ghost" href="${waLink(`Hello Yumar, I'd like a quote for ${c.name.toLowerCase()}: `)}">WhatsApp us</a></div>`)}
<section class="sec"><div class="wrap">${crumbs([["/inventory", "Inventory"], [`/inventory/${slug}`, c.name]])}${filters(false)}
<div class="grid g4" data-list>${items.map((i, n) => card(i, n < 4)).join("")}</div><p class="empty" data-empty hidden>Nothing matches. <a href="/quote#other">Ask us to source it →</a></p>
${c.extra ? `<div class="prose" data-reveal>${md(c.extra)}</div>` : ""}
${slug === "trucks-equipment" ? `<div class="note" data-reveal><h3>Shop by truck brand</h3>${brandStrip()}</div><div class="note" data-reveal><h3>Machinery sourced on request</h3><p>${MACHINERY.map(esc).join(" · ")}</p><a class="btn btn-dark" href="/quote#other">Ask for a machine</a></div><p class="small muted">Truck listings show the build specification of each unit. Availability, current photos and condition are confirmed in your written quote. Vehicle drawings are illustrations.</p>` : ""}
</div></section>
${guides.length ? `<section class="sec sec-steel"><div class="wrap"><div class="sec-h"><p class="eyebrow" data-hook>Read first</p><h2>Buying guides</h2></div><div class="grid g3">${guides.map(guideCard).join("")}</div></div></section>` : ""}
<section class="sec"><div class="wrap"><div class="sec-h"><h2>More from Yumar</h2></div><div class="tiles t3">${others.map((o) => `<a class="tile" href="/inventory/${o.slug}" data-reveal><img src="${img(o.img)}" alt="" width="600" height="420" loading="lazy"><span class="tile-t"><b>${esc(o.name)}</b><small>${inCat(o.slug).length} listed</small></span><i class="tile-a" aria-hidden="true">→</i></a>`).join("")}</div></div></section>
${cta()}`;
  return {
    path: `/inventory/${slug}`, title: c.title, bar: { quote: `/quote?cat=${slug}`, wa: `Hello Yumar, I'd like a quote for ${c.name.toLowerCase()}: ` }, description: `${c.intro}`.slice(0, 160),
    image: ogImg(c.img), body, jsonLd: [listLd(items, c.name), crumbLd([["/inventory", "Inventory"], [`/inventory/${slug}`, c.name]])], scriptData: { items: quoteData() },
  };
}

export function item(slug: string): Page | null {
  const i = BY_SLUG.get(slug);
  if (!i) return null;
  const c = CAT_BY.get(i.cat)!;
  const related = inCat(i.cat).filter((x) => x.slug !== slug).slice(0, 4);
  const pics = i.img ?? [];
  const gallery = i.art
    ? `<div class="gal gal-art" data-reveal>${truckArt(i.art, i.color)}<p class="small muted">${i.sourced ? "Illustration only — we source this to order. Current photos and a walk-around video of each available unit are sent with your quote." : "Illustration — current photos and a walk-around video of this unit are sent with your quote."}</p></div>`
    : `<div class="gal" data-gal data-reveal><div class="gal-main"><img src="${img(pics[0]!)}" alt="${esc(i.name)}" width="900" height="675" fetchpriority="high" data-gal-main></div>${pics.length > 1 ? `<div class="gal-th">${pics.map((p, n) => `<button type="button" data-gal-src="${img(p)}"${n ? "" : ' aria-current="true"'} aria-label="Photo ${n + 1}"><img src="${img(p)}" alt="" width="120" height="90" loading="lazy"></button>`).join("")}</div>` : ""}</div>`;
  const isTruck = i.cat === "trucks-equipment";
  const brand = isTruck ? i.specs.find(([k]) => k === "Make / model")?.[1].split(" ")[0] : undefined;
  const product = {
    "@context": "https://schema.org", "@type": "Product", name: i.name, description: i.blurb, sku: i.slug,
    image: i.img ? i.img.map((p) => abs(img(p))) : [abs("/og-default.jpg")], category: c.name,
    ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
    additionalProperty: i.specs.slice(0, 12).map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
    ...(i.price ? { offers: { "@type": "Offer", url: abs(`/item/${slug}`), price: i.price, priceCurrency: "USD", itemCondition: i.cond === "Used" ? "https://schema.org/UsedCondition" : "https://schema.org/NewCondition", seller: { "@id": `${SITE.url}/#org` }, areaServed: ["US", "CA"] } } : {}),
  };
  const qs: [string, string][] = [
    i.sourced
      ? [`Do you have a ${i.name} on the lot?`, `We source this to order rather than keep one on the lot. Tell us the ${i.price ? "options and quantity" : "spec, year range and budget"} you have in mind and we reply within ${PROMISES.replyHours} with the units we can find, current photos${isTruck ? ", a walk-around video" : ""} and the delivered price.`]
      : [`Is the ${i.name} available now?`, `Availability is confirmed in your written quote, together with current photos${isTruck ? " and a walk-around video" : ""}. We reply within ${PROMISES.replyHours}.`],
    ["How much is delivery?", `Delivery depends on your ZIP or postal code and access at your site. Send your location on the quote form and the delivery price is included in your quote. We deliver across the USA and Canada.`],
    ["How do I pay?", `After you accept the quote we email an invoice. We accept bank wire / ACH, Zelle, Chime, Apple Pay and Cash App. We don't offer financing.`],
  ];
  const body = `
<section class="item"><div class="wrap">${crumbs([["/inventory", "Inventory"], [`/inventory/${c.slug}`, c.name], [`/item/${slug}`, i.name]])}
<div class="item-g">
${gallery}
<div class="item-i">
<p class="eyebrow">${esc(c.short)} · ${esc(i.cond)}${i.tag ? ` · ${esc(i.tag)}` : ""}</p>
<h1 data-split>${esc(i.name)}</h1>
<p class="item-p">${priceTag(i)}</p>
${i.priceNote ? `<p class="small muted">${i.sourced ? "Sourced to order. " : ""}${esc(i.priceNote)}</p>
` : ""}<p class="lead">${esc(i.blurb)}</p>
<ul class="kstrip">${i.key.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>
<div class="buy"><label class="qty"><span>Qty</span><button type="button" data-q="-1" aria-label="Less">−</button><input type="number" min="1" max="500" value="1" data-qty aria-label="Quantity"><button type="button" data-q="1" aria-label="More">+</button></label>
<button class="btn btn-y add" type="button" data-add="${slug}" data-withqty>Add to quote list</button><a class="btn btn-dark" href="/quote?item=${slug}">Request a quote</a></div>
<p class="buy-alt"><a href="/quote" class="link">Go to quote list →</a>${brand ? (() => { const bb = BRANDS.find((x) => x.short === brand || x.name.startsWith(brand)); return bb ? ` <a class="link" href="/brands/${bb.slug}">More ${esc(bb.short)} trucks →</a>` : ""; })() : ""} <a class="link" href="${waLink(`Hello Yumar, I'm interested in: ${i.name} (${abs(`/item/${slug}`)})`)}">Ask on WhatsApp →</a></p>
<ul class="ticks small"><li>Written quote with delivery to your ZIP / postal code</li><li>Current photos${isTruck ? " and video" : ""} before you pay</li><li>Pay by wire / ACH, Zelle, Chime, Apple Pay or Cash App</li></ul>
</div></div></div></section>
${HAZ}
<section class="sec"><div class="wrap item-d">
<div class="prose" data-reveal><h2>About this ${esc(c.unit)}</h2>${md(i.about)}<h2>Questions</h2>${faqHtml(qs)}</div>
<aside data-reveal><h2>Specifications</h2><table class="specs">${i.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
${i.sourced ? `<p class="small muted">Typical model specifications — the exact build, year, hours or mileage of each available unit is confirmed in your quote. Brand names are trademarks of their owners; Yumar is an independent seller, not a dealer for any brand.</p>` : isTruck ? `<p class="small muted">Specifications as built. Brand names are trademarks of their owners; Yumar is an independent seller.</p>` : `<p class="small muted">Dimensions are approximate; your quote confirms the exact unit.</p>`}</aside>
</div></section>
${related.length ? `<section class="sec sec-steel"><div class="wrap"><div class="sec-h row"><h2>More ${esc(c.name.toLowerCase())}</h2><a class="link" href="/inventory/${c.slug}">See all →</a></div><div class="grid g4">${related.map((r) => card(r)).join("")}</div></div></section>` : ""}
${cta(`Want the ${i.name}?`, "Add it to your list and request a quote — we reply with photos, availability and the delivered price.")}`;
  return {
    path: `/item/${slug}`, ogType: "product", bar: { quote: `/quote?item=${slug}`, wa: `Hello Yumar, I'm interested in: ${i.name} (${abs(`/item/${slug}`)})` },
    title: i.seoTitle ?? `${i.name}${i.price ? ` — ${money(i.price)}` : ""}`,
    description: i.seoDesc ?? `${i.name}: ${i.blurb} ${i.price ? `${money(i.price)} USD.` : "Price on request."} Delivery across the USA and Canada.`,
    image: i.img ? ogImg(i.img[0]!) : undefined, body,
    // Product markup only when the owner set a price (Offer); "Price on request" items keep FAQ + breadcrumbs.
    jsonLd: [...(i.price ? [product] : []), faqLd(qs), crumbLd([["/inventory", "Inventory"], [`/inventory/${c.slug}`, c.name], [`/item/${slug}`, i.name]])],
    scriptData: { items: quoteData() },
  };
}

// ---------------- quote ----------------
export function quote(): Page {
  const opt = (l: readonly string[]) => l.map((x) => `<option>${esc(x)}</option>`).join("");
  const body = `${head("Quote", "Request a quote", `Send your list — we reply within ${PROMISES.replyHours} with a written quote, current photos and the delivered price. No obligation.`)}
<section class="sec"><div class="wrap quote-g">
<div class="qbox" data-reveal><h2>Your quote list</h2><div class="qlist" data-qlist><p class="muted" data-qempty>Your list is empty. <a href="/inventory">Browse inventory</a> and press <b>+ Quote</b>, or describe what you need in the form.</p></div><p class="qtotal" data-qtotal hidden></p><p class="small muted">Listed prices in USD, before delivery and taxes. Your quote confirms the total.</p></div>
<form class="form" data-quote novalidate>
<fieldset><legend>Your details</legend>
<label>Full name *<input name="name" required autocomplete="name"></label>
<p class="small muted form-note">Email or phone / WhatsApp * — one is enough.</p>
<div class="row2"><label>Email<input type="email" name="email" autocomplete="email" data-reach></label><label>Phone / WhatsApp<input type="tel" name="phone" autocomplete="tel" data-reach></label></div>
<label>Deliver to — state / province *<select name="region" required><option value="">Choose…</option><optgroup label="United States">${US_STATES.map(([c, n]) => `<option value="${c}">${esc(n)}</option>`).join("")}</optgroup><optgroup label="Canada">${CA_PROVINCES.map(([c, n]) => `<option value="${c}">${esc(n)}</option>`).join("")}</optgroup></select></label>
</fieldset>
<fieldset><legend>What you need</legend>
<label id="other">Item, size, quantity or question *<small class="muted"> (not needed if your quote list has items)</small><textarea name="other" rows="3" placeholder="e.g. 2 × 40ft high cube, 8 × 11R22.5 drive tires, a 20-ton excavator…"></textarea></label>
</fieldset>
<details class="opt"><summary>Optional details <span class="muted">(company, city, ZIP, timing, payment, message)</span></summary>
<div class="row2"><label>Company<input name="company" autocomplete="organization"></label><label>City<input name="city" autocomplete="address-level2"></label></div>
<div class="row2"><label>ZIP / postal code<input name="zip" autocomplete="postal-code"></label><label>You are<select name="buyer">${opt(BUYER)}</select></label></div>
<div class="row2"><label>Timing<select name="timing">${opt(TIMING)}</select></label><label>Preferred payment<select name="payment">${PAY.map((p) => `<option value="${p}">${PAY_LABEL[p]}</option>`).join("")}</select></label></div>
<label>Message<textarea name="message" rows="3"></textarea></label>
</details>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="err" data-err hidden role="alert"></p>
<button class="btn btn-y" type="submit">Send quote request</button>
<p class="small muted">By sending you agree to our <a href="/privacy">privacy notice</a>. We only use your details to answer you.</p>
</form></div></section>`;
  return { path: "/quote", title: "Request a Quote", description: "Request a written quote for trucks, shipping containers, water tanks or truck tires with delivery to your ZIP or postal code in the USA or Canada.", body, scriptData: { items: quoteData(), brands: Object.fromEntries(BRANDS.map((b) => [b.slug, b.short])), cats: Object.fromEntries(CATS.map((c) => [c.slug, c.name])) } };
}

export function thanks(n: string): Page {
  const body = `${head("Thank you", "Your request is in.", `Reference <b>${esc(n || "—")}</b>. We'll send your written quote within ${PROMISES.replyHours}. If you gave an email, a copy of your request is on its way to your inbox.`, `<div class="hero-b"><a class="btn btn-y" href="/inventory">Keep browsing</a><a class="btn btn-ghost" href="${waLink(`Hello Yumar, about my quote request ${n}`)}">WhatsApp us</a></div>`)}
<section class="sec"><div class="wrap narrow prose"><h2>What happens next</h2><ol><li>We check availability and delivery to your location.</li><li>You get a written quote with photos by email from ${SITE.email}.</li><li>If you accept, we email the invoice. Only pay to details in that invoice.</li></ol></div></section>`;
  return { path: "/thanks", title: "Quote request received", description: "Thank you — your quote request has been received.", body, noindex: true };
}

// ---------------- info pages ----------------
const info = (path: string, title: string, description: string, eyebrow: string, h1: string, lead: string, content: string, jsonLd: object[] = [], image?: string): Page => ({
  path, title, description, image,
  body: `${head(eyebrow, h1, lead)}<section class="sec"><div class="wrap narrow prose">${crumbs([[path, h1]])}${content}</div></section>${cta()}`,
  jsonLd: [...jsonLd, crumbLd([[path, h1]])],
});

export function howToBuy(): Page {
  return info("/how-to-buy", "How to Buy & Pay", "How buying from Yumar works: quote list, written quote with delivery, invoice and payment by wire, ACH, Zelle, Chime, Apple Pay or Cash App.", "Buying", "How to buy & pay", "Every order is confirmed in writing before you pay — the unit, its condition, photos, delivery and the total.",
    `${steps()}
${md(`
## 1. Build your list
Press **+ Quote** on any listing, or describe what you need on the [quote form](/quote) — sizes, quantities, machines we don't list.

## 2. Your written quote
Within ${PROMISES.replyHours} we email a quote from **${SITE.email}** with the exact unit, condition, current photos (and video for trucks and machinery), the delivery price to your ZIP or postal code, and how long the quote is valid.

## 3. Invoice and payment
When you accept, we send an invoice. We accept:
${PAY.map((p) => `- ${PAY_LABEL[p]}`).join("\n")}

**Only pay to the details in an invoice from ${SITE.email}.** We never change payment details by phone or text, and we never ask for card numbers, passwords or one-time codes. We don't offer financing or lease-to-own.

## 4. Delivery
We book transport and send you the pickup and delivery details. Inspect your equipment on arrival and tell us within 48 hours about anything that isn't as quoted. See [delivery](/delivery).

## Prices
Prices on the site are asking prices in US dollars. Sales tax, title and registration, or Canadian import charges, are listed in your quote where they apply.
`)}`, [], ogImg("x-container-truck"));
}

export function delivery(): Page {
  return info("/delivery", "Delivery Across the USA & Canada", "How Yumar delivers trucks, trailers, shipping containers, tanks and tires across the USA and Canada: transport options, site access and pricing.", "Delivery", "Delivery across the USA & Canada", "We arrange transport from our network to your yard, site or terminal — priced in your quote, before you pay.",
    md(`
## Where we deliver
All 50 US states, DC and every Canadian province and territory. The delivery price for your ZIP or postal code is included in your written quote. See [areas we serve](/locations) for buying and delivery notes for your state or province.

## How each item travels
| Item | Usual transport |
|---|---|
| Trucks | Driven delivery or loaded on a car-hauler / lowboy |
| Trailers | Towed to you |
| Shipping containers | Tilt-bed or flatbed truck — slid off at your chosen spot |
| Water tanks | Flatbed truck |
| Truck tires | LTL freight on pallets, or full trailer loads |

## Prepare your site (containers and tanks)
- A **level, firm spot** — gravel, concrete or blocks at the corners.
- **Access** for the delivery truck: about 12 ft wide and 14 ft high, with a straight run roughly twice the container length for a tilt-bed.
- Tell us which way you want the **doors** to face.
- Someone on site to show the driver where to unload.

## Canada
Prices are in US dollars. Import duties, GST/HST and provincial registration depend on the item. Your quote states what's included; many buyers use a customs broker for the paperwork.

## Timing
Delivery dates depend on the item, distance and carrier availability. We give you an estimate in the quote and confirm the pickup and delivery dates when the order is booked.
`), [], ogImg("x-container-truck"));
}

export function services(): Page {
  return info("/services", "Services — Equipment Sales, Sourcing & Delivery", "What Yumar does: truck, trailer, container, tank and tire sales, machinery sourcing on request, container modifications and delivery in the USA and Canada.", "Services", "What we do", "One supplier for the trucks, containers, tanks and tires your operation runs on.",
    md(`
## Truck & trailer sales
New and used Kenworth day cabs, dump truck chassis, box trucks, custom sleepers and drop-deck trailers — listed with full build specs. See [trucks & heavy equipment](/inventory/trucks-equipment).

## Heavy machinery sourcing
Excavators, wheel loaders, dozers, backhoes, skid steers, graders and compactors sourced on request. Tell us the machine, size class and budget on the [quote form](/quote).

## Shipping containers & modifications
10, 20 and 40 ft containers, high cubes, reefers, hazmat storage, mobile offices and [custom conversions](/item/custom-container-conversions) — doors, windows, insulation, electrical and partitions.

## Water storage tanks
Poly, rotomolded, fiberglass and stainless steel tanks for water and process liquids. See [water tanks](/inventory/water-tanks).

## Commercial truck tires
11R22.5, 295/75R22.5, 295/80R22.5 and 315/80R22.5 steer, drive and trailer tires. See [truck tires](/inventory/truck-tires).

## Delivery
Transport to your yard, site or terminal across the USA and Canada, priced in your quote. See [delivery](/delivery).

## What we don't do
We don't offer financing or lease-to-own, and we're not an authorized dealer for any manufacturer — we're an independent seller.
`), [], ogImg("x-excavator"));
}

export function about(): Page {
  const body = `${head("About", "About Yumar Trucks", `${esc(SITE.company)} is a Florida company selling trucks, shipping containers, water tanks and commercial truck tires to buyers across the USA and Canada.`)}
<section class="sec"><div class="wrap feat">
<figure class="feat-img logo-fig" data-reveal><img src="${img("yumar-logo")}" alt="Yumar Trucks & Construction Equipments L.L.C. logo" width="900" height="600" loading="lazy"></figure>
<div class="prose">${crumbs([["/about", "About"]])}${md(`
## Who we are
Yumar Trucks & Construction Equipment is a Florida limited liability company (document no. ${SITE.docNo}), first registered in ${SITE.formed}, with our office in Doral, Florida. We supply contractors, fleets, farms, dealers and private buyers with the equipment their work runs on.

## What we sell
- [Trucks & heavy equipment](/inventory/trucks-equipment) — Kenworth trucks, trailers and machinery on request
- [Shipping containers](/inventory/shipping-containers) — storage, reefers, offices and conversions
- [Water tanks](/inventory/water-tanks) — poly, fiberglass and stainless steel
- [Truck tires](/inventory/truck-tires) — 22.5-inch steer, drive and trailer tires

## How we work
Prices and full specs are on the site. Every order is confirmed in a written quote with photos and the delivered price before you pay, and payment details only ever come from ${SITE.email}.
`)}
<table class="specs"><tr><th>Company</th><td>${esc(SITE.company)}</td></tr><tr><th>Florida document no.</th><td>${SITE.docNo}</td></tr><tr><th>Address</th><td>${esc(addressLine())}</td></tr><tr><th>Phone / WhatsApp</th><td><a href="tel:${tel(SITE.phone)}">${esc(SITE.phone)}</a></td></tr><tr><th>Email</th><td><a href="mailto:${SITE.email}">${SITE.email}</a></td></tr><tr><th>Hours</th><td>${esc(SITE.hours)}</td></tr></table>
</div></div></section>${cta()}`;
  return { path: "/about", title: "About Yumar Trucks & Construction Equipment", description: `About ${SITE.company}: a Florida company in Doral selling trucks, containers, water tanks and truck tires across the USA and Canada.`, body, jsonLd: [crumbLd([["/about", "About"]])] };
}

export function contact(): Page {
  const local = {
    "@context": "https://schema.org", "@type": "LocalBusiness", "@id": `${SITE.url}/#local`, name: SITE.fullName, url: SITE.url, telephone: tel(SITE.phone), email: SITE.email, image: abs(img("yumar-logo")),
    address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.zip, addressCountry: "US" },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
  };
  const body = `${head("Contact", "Contact Yumar", `Call, WhatsApp or email — or send a message below. Office hours ${esc(SITE.hours)}.`)}
<section class="sec"><div class="wrap quote-g">
<div class="qbox" data-reveal><h2>Reach us</h2>
<p><b>Phone</b><br><a href="tel:${tel(SITE.phone)}">${esc(SITE.phone)}</a></p>
<p><b>WhatsApp</b><br><a href="${waLink()}">${esc(SITE.whatsapp)}</a></p>
<p><b>Email</b><br><a href="mailto:${SITE.email}">${SITE.email}</a></p>
<p><b>Office</b><br>${esc(SITE.company)}<br>${esc(SITE.street)}<br>${esc(`${SITE.city}, ${SITE.region} ${SITE.zip}`)}</p>
<p class="small muted">For prices and availability, the <a href="/quote">quote form</a> is fastest.</p></div>
<form class="form" data-contact novalidate>
<div class="row2"><label>Name *<input name="name" required autocomplete="name"></label><label>Email *<input type="email" name="email" required autocomplete="email"></label></div>
<div class="row2"><label>Phone<input type="tel" name="phone" autocomplete="tel"></label><label>Topic<select name="topic"><option>General question</option><option>Trucks &amp; equipment</option><option>Shipping containers</option><option>Water tanks</option><option>Truck tires</option><option>An existing order</option></select></label></div>
<label>Message *<textarea name="message" rows="5" required></textarea></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<p class="err" data-err hidden role="alert"></p><p class="ok" data-ok hidden role="status">Thanks — your message is in. We'll reply by email.</p>
<button class="btn btn-y" type="submit">Send message</button></form>
</div></section>`;
  return { path: "/contact", title: "Contact — Doral, FL", description: `Contact Yumar Trucks in Doral, Florida: phone and WhatsApp ${SITE.phone}, ${SITE.email}. Trucks, containers, tanks and tires for the USA and Canada.`, body, jsonLd: [local, crumbLd([["/contact", "Contact"]])] };
}

export function faq(): Page {
  return info("/faq", "FAQ — Buying Trucks, Containers, Tanks & Tires", "Answers about prices, payment, delivery to the USA and Canada, photos and inspection, machinery sourcing and how buying from Yumar works.", "FAQ", "Frequently asked questions", "Prices, payment, delivery and inspection — answered.", faqHtml(FAQ), [faqLd(FAQ)]);
}
export const terms = (): Page => ({ ...info("/terms", "Terms of Sale", "Terms of sale for orders placed with Yumar Trucks & Construction Equipments L.L.C.", "Legal", "Terms of sale", "The short version: nothing is final until you accept a written quote.", md(TERMS)), noindex: true });
export const privacy = (): Page => ({ ...info("/privacy", "Privacy Notice", "How Yumar Trucks handles the information you send through this website.", "Legal", "Privacy notice", "We only use your details to answer you and fulfil your order.", md(PRIVACY)), noindex: true });

// ---------------- guides ----------------
function guideCard(g: (typeof GUIDES)[number]) {
  return `<a class="gcard" href="/guides/${g.slug}" data-reveal><img src="${img(g.img)}" alt="" width="600" height="400" loading="lazy"><span><small>${fmtDate(g.updated ?? g.published)}</small><b>${esc(g.title)}</b><i>${esc(g.description)}</i></span></a>`;
}
const fmtDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function guides(): Page {
  const sorted = [...GUIDES].sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published));
  const body = `${head("Guides", "Buying guides", "Practical guides to trucks, shipping containers, water tanks and truck tires — what to check before you buy.")}
<section class="sec"><div class="wrap">${crumbs([["/guides", "Guides"]])}<div class="grid g3">${sorted.map(guideCard).join("")}</div></div></section>${cta()}`;
  return { path: "/guides", title: "Buying Guides — Trucks, Containers, Tanks & Tires", description: "Buying guides from Yumar: shipping container sizes, truck tire sizes, dump truck chassis, water storage tanks and heavy equipment checklists.", body, jsonLd: [crumbLd([["/guides", "Guides"]])] };
}

export function guide(slug: string): Page | null {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return null;
  const more = GUIDES.filter((x) => x.slug !== slug).slice(0, 3);
  const body = `<section class="ph ph-img"><img src="${img(g.img)}" alt="" width="1400" height="934" class="kb on" fetchpriority="high"><span class="hero-shade"></span><div class="wrap"><p class="eyebrow" data-hook>Buying guide · ${fmtDate(g.updated ?? g.published)}</p><h1 data-split>${esc(g.title)}</h1><p class="lead">${esc(g.description)}</p></div>${HAZ}</section>
<section class="sec"><div class="wrap narrow prose">${crumbs([["/guides", "Guides"], [`/guides/${slug}`, g.title]])}${md(g.body)}
<div class="note"><h3>Need a price?</h3><p>Send your list and we reply within ${PROMISES.replyHours} with a written quote and delivery price.</p><a class="btn btn-y" href="/quote">Request a quote</a></div></div></section>
<section class="sec sec-steel"><div class="wrap"><div class="sec-h"><h2>More guides</h2></div><div class="grid g3">${more.map(guideCard).join("")}</div></div></section>`;
  return {
    path: `/guides/${slug}`, title: g.seoTitle ?? g.title, description: g.seoDesc ?? g.description, ogType: "article", image: ogImg(g.img), body,
    jsonLd: [{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, image: ogImg(g.img), datePublished: g.published, dateModified: g.updated ?? g.published, author: { "@type": "Organization", name: SITE.fullName, url: SITE.url }, publisher: { "@id": `${SITE.url}/#org` }, mainEntityOfPage: abs(`/guides/${slug}`) },
      crumbLd([["/guides", "Guides"], [`/guides/${slug}`, g.title]])],
  };
}

export function notFound(): Page {
  return { path: "/404", title: "Page not found", description: "This page doesn't exist.", noindex: true,
    body: `${head("404", "This road ends here.", "The page you're looking for has moved or doesn't exist.", `<div class="hero-b"><a class="btn btn-y" href="/inventory">Browse inventory</a><a class="btn btn-ghost" href="/">Home</a></div>`)}` };
}

// ---------------- brands ----------------
const credit = (b: Brand) => `<figcaption class="credit">Photo: ${esc(b.credit.what)} by ${esc(b.credit.by)}, <a href="${b.credit.licUrl}" rel="nofollow noopener" target="_blank">${esc(b.credit.lic)}</a>, via <a href="${b.credit.page}" rel="nofollow noopener" target="_blank">Wikimedia Commons</a></figcaption>`;
const brandCard = (b: Brand) => `<a class="bcard" href="/brands/${b.slug}" data-reveal><img src="${img(b.img)}" alt="${esc(b.credit.what)}" width="600" height="420" loading="lazy"><span><b>${esc(b.name)}</b><small>${esc(b.models.slice(0, 3).map((m) => m[0]).join(" · "))}</small></span><i class="tile-a" aria-hidden="true">→</i><em class="cc">Photo: ${esc(b.credit.by)}, ${esc(b.credit.lic)}</em></a>`;
export const brandStrip = () => `<ul class="bstrip">${BRANDS.map((b) => `<li><a href="/brands/${b.slug}">${esc(b.short)}</a></li>`).join("")}</ul>`;

export function brands(): Page {
  const body = `${head("Truck brands", "American truck brands we sell", "Kenworth, Peterbilt, Mack, Freightliner, International, Western Star, Autocar, Ford and Battle Motors — new and used, sourced and delivered across the USA and Canada.")}
<section class="sec"><div class="wrap">${crumbs([["/brands", "Truck brands"]])}
<div class="grid g3 bgrid" data-stagger>${BRANDS.map(brandCard).join("")}</div>
<div class="note" data-reveal><h3>Looking for a specific make and model?</h3><p>Tell us the brand, model, year range, engine, axle configuration and body you need. We quote available units with current photos and the delivered price. Yumar is an independent seller, not a franchised dealer for any of these brands.</p><a class="btn btn-dark" href="/quote#other">Request a truck</a></div>
</div></section>${cta()}`;
  return {
    path: "/brands", title: "US Truck Brands — Kenworth, Peterbilt, Mack, Freightliner & More",
    description: "Buy Kenworth, Peterbilt, Mack, Freightliner, International, Western Star, Autocar, Ford and Battle Motors trucks. New and used, delivered in the USA and Canada.",
    image: ogImg("brand-peterbilt"), body,
    jsonLd: [{ "@context": "https://schema.org", "@type": "ItemList", name: "Truck brands", itemListElement: BRANDS.map((b, n) => ({ "@type": "ListItem", position: n + 1, url: abs(`/brands/${b.slug}`), name: b.name })) }, crumbLd([["/brands", "Truck brands"]])],
  };
}

export function brand(slug: string): Page | null {
  const b = BRAND_BY.get(slug);
  if (!b) return null;
  const listed = b.inventory ? ITEMS.filter((i) => i.name.includes(b.inventory!)) : [];
  const others = BRANDS.filter((x) => x.slug !== slug);
  const qs: [string, string][] = [
    ...(b.faq ?? []),
    [`Do you sell new or used ${b.short} trucks?`, `Both. We quote new and used ${b.short} trucks to your spec — model, year range, engine, transmission, axles and body — with current photos and the delivered price.`],
    [`Are you a ${b.short} dealer?`, `No. Yumar is an independent seller, not a franchised ${b.short} dealer. Manufacturer warranty coverage depends on the individual truck and is confirmed in your quote.`],
    [`Can you deliver a ${b.short} truck to Canada?`, `Yes. We deliver across the USA and Canada. Prices are in US dollars; import duties, GST/HST and provincial registration are stated in your quote where they apply.`],
  ];
  const body = `<section class="ph ph-img"><img src="${img(b.img)}" alt="" width="1400" height="1000" class="kb on" fetchpriority="high"><span class="hero-shade"></span><div class="wrap"><p class="eyebrow" data-hook>Truck brands · ${esc(b.parent)}</p><h1 data-split>${esc(b.h1 ?? `${b.name} trucks for sale`)}</h1><p class="lead">${esc(b.tagline)}</p><div class="hero-b"><a class="btn btn-y" href="/quote?brand=${b.slug}#other">Request a ${esc(b.short)}</a><a class="btn btn-ghost" href="${waLink(`Hello Yumar, I'm looking for a ${b.short} truck: `)}">WhatsApp us</a></div></div>${HAZ}</section>
<section class="sec"><div class="wrap item-d">
<div class="prose" data-reveal>${crumbs([["/brands", "Truck brands"], [`/brands/${slug}`, b.name]])}
<h2>About ${esc(b.name)}</h2><p>${esc(b.intro)}</p>
<h2>Popular ${esc(b.short)} models</h2>
<div class="tbl"><table><thead><tr><th>Model</th><th>Type</th><th>Typical work</th></tr></thead><tbody>${b.models.map(([m, t, u]) => `<tr><td><strong>${esc(m)}</strong></td><td>${esc(t)}</td><td>${esc(u)}</td></tr>`).join("")}</tbody></table></div>
${b.more ? md(b.more) : ""}
<h2>Why buyers choose ${esc(b.short)}</h2><ul class="ticks">${b.known.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
<h2>How we source a ${esc(b.short)} for you</h2>
<ol><li>Send the model, year range, engine, transmission, axles, mileage limit and body you need.</li><li>We find matching units and send current photos, a walk-around video and the delivered price.</li><li>You approve the written quote and pay the invoice by bank wire / ACH, Zelle, Chime, Apple Pay or Cash App.</li><li>We arrange delivery to your yard anywhere in the USA or Canada.</li></ol>
<h2>Questions</h2>${faqHtml(qs)}
</div>
<aside data-reveal><figure class="bfig"><img src="${img(b.img)}" alt="${esc(b.credit.what)}" width="700" height="500" loading="lazy">${credit(b)}</figure>
<table class="specs"><tr><th>Brand</th><td>${esc(b.name)}</td></tr><tr><th>Parent company</th><td>${esc(b.parent)}</td></tr><tr><th>Based in</th><td>${esc(b.base)}</td></tr><tr><th>We sell</th><td>New &amp; used, sourced to order</td></tr><tr><th>Delivery</th><td>USA &amp; Canada</td></tr></table>
<p class="small muted">${esc(b.name)} and its model names are trademarks of their owner. Yumar Trucks is an independent seller, not affiliated with or authorized by ${esc(b.name)}.</p>
<a class="btn btn-y" href="/quote?brand=${b.slug}#other">Request a ${esc(b.short)}</a></aside>
</div></section>
${listed.length ? `<section class="sec sec-steel"><div class="wrap"><div class="sec-h row"><h2>${esc(b.short)} trucks we list &amp; source</h2><a class="link" href="/inventory/trucks-equipment">All trucks →</a></div><div class="grid g4">${listed.map((i) => card(i)).join("")}</div></div></section>` : ""}
<section class="sec"><div class="wrap"><div class="sec-h"><h2>Other truck brands</h2></div><div class="grid g4 bgrid">${others.slice(0, 8).map(brandCard).join("")}</div></div></section>
${cta(`Need a ${b.short}?`, "Tell us the model and spec — we reply with available units, photos and the delivered price.")}`;
  return {
    path: `/brands/${slug}`, title: b.seoTitle ?? `${b.name} Trucks for Sale — New & Used`,
    description: b.seoDesc ?? `${b.name} trucks for sale: ${b.models.slice(0, 4).map((m) => m[0]).join(", ")} and more. New and used, sourced and delivered across the USA and Canada.`,
    image: ogImg(b.img), body,
    jsonLd: [{ "@context": "https://schema.org", "@type": "Brand", name: b.name, image: ogImg(b.img) }, faqLd(qs), crumbLd([["/brands", "Truck brands"], [`/brands/${slug}`, b.name]])],
    scriptData: { items: quoteData() },
  };
}
