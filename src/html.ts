import { CATS, img, money, type Art, type Item } from "./catalog";
import { SITE, addressLine, tel, waLink } from "./site";

export const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type Page = {
  path: string; title: string; description: string; body: string;
  image?: string; jsonLd?: object[]; noindex?: boolean; ogType?: string; rawTitle?: boolean; scriptData?: Record<string, unknown>;
  /** Mobile sticky CTA bar: quote link (prefilled item/category) and WhatsApp text. */
  bar?: { quote: string; wa: string };
};
export type Verify = { google?: string; bing?: string };
let VERIFY: Verify = {};
export const setVerify = (v: Verify) => { VERIFY = v; };

// Logo: a yellow crane boom with hook over a steel block — Yumar's crane emblem, redrawn as a clean vector.
export const MARK = `<svg class="mk" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="6" fill="#16181B"/><path d="M8 40h32" stroke="#FFC20E" stroke-width="3" stroke-linecap="square"/><path d="M13 40V22l22-12" fill="none" stroke="#FFC20E" stroke-width="3.2" stroke-linejoin="round"/><path d="M13 26l6-3.3M13 32l13-7" stroke="#FFC20E" stroke-width="1.6"/><path d="M35 10v12" stroke="#E9ECEF" stroke-width="1.4" data-cable/><path d="M32.5 22h5l-1 3.2a1.6 1.6 0 1 1-3 0" fill="none" stroke="#E9ECEF" stroke-width="1.8" stroke-linecap="round" data-hook/></svg>`;
export const LOGO = `<span class="logo">${MARK}<span class="logo-t"><b>YUMAR</b><i>Trucks &amp; Construction Equipment</i></span></span>`;
export const HAZ = `<div class="haz" aria-hidden="true" data-haz></div>`;

const ART_LABEL: Partial<Record<Art, string>> = { trailer: "a trailer", lowboy: "a lowboy trailer", tank: "a water transport tank", excavator: "an excavator", dozer: "a bulldozer", backhoe: "a backhoe loader", skidsteer: "a skid steer loader", loader: "a wheel loader", vtank: "a vertical water storage tank", trackloader: "a compact track loader", dumptrailer: "a dump trailer", dryvan: "a dry van trailer" };

/** Vector side-view drawings for truck listings (no dealer photos). */
export function truckArt(kind: Art, color = "#E9ECEF") {
  const wheel = (x: number, r = 22) => `<g transform="translate(${x} 214)"><g class="wh"><circle r="${r}" fill="#16181B"/><circle r="${r * 0.55}" fill="#5C636A"/><circle r="${r * 0.18}" fill="#ADB5BD"/><path d="M0 -${r * 0.45}V${r * 0.45}M-${r * 0.45} 0H${r * 0.45}" stroke="#343A40" stroke-width="2"/></g></g>`;
  const grid = `<defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" stroke-opacity=".08"/></pattern></defs><rect width="400" height="260" fill="url(#g)"/><path d="M10 236H390" stroke="#FFC20E" stroke-width="3"/>`;
  const wheelAt = (x: number, r: number) => `<g transform="translate(${x} ${236 - r})"><g class="wh"><circle r="${r}" fill="#16181B"/><circle r="${r * 0.55}" fill="#5C636A"/><circle r="${r * 0.18}" fill="#ADB5BD"/></g></g>`;
  const tracks = (x1: number, x2: number) => `<rect x="${x1}" y="196" width="${x2 - x1}" height="38" rx="19" fill="#343A40" stroke="#16181B" stroke-width="2.5"/>` +
    Array.from({ length: 6 }, (_, n) => `<circle cx="${x1 + 22 + (n * (x2 - x1 - 44)) / 5}" cy="215" r="9" fill="#5C636A" stroke="#16181B" stroke-width="1.5"/>`).join("");
  const frame = (x1: number, x2: number) => `<rect x="${x1}" y="180" width="${x2 - x1}" height="10" rx="2" fill="#343A40"/>`;
  const conventionalCab = (x: number, sleeper = 0, hood = 64) =>
    `<path d="M${x} 186V146q0-8 8-10l${hood - 10}-6h6V96q0-10 10-10h46q10 0 12 10l4 40v50z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M${x + hood + 10} 96h40l4 34h-44z" fill="#9EC5FE" stroke="#16181B" stroke-width="2"/>` +
    `<rect x="${x + 4}" y="150" width="${hood - 14}" height="6" fill="#ADB5BD"/><rect x="${x - 4}" y="160" width="10" height="26" rx="2" fill="#ADB5BD" stroke="#16181B" stroke-width="1.5"/>` +
    `<rect x="${x + hood + 54}" y="56" width="5" height="80" rx="2" fill="#ADB5BD" stroke="#16181B" stroke-width="1.2"/>` +
    (sleeper ? `<path d="M${x + hood + 66} 78h${sleeper}v108h-${sleeper}z" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M${x + hood + 76} 96h${sleeper - 20}" stroke="#16181B" stroke-opacity=".25" stroke-width="3"/>` : "");
  let body = "";
  switch (kind) {
    case "daycab":
      body = frame(40, 330) + conventionalCab(40) + `<rect x="200" y="166" width="120" height="14" fill="#495057"/><rect x="250" y="160" width="46" height="8" rx="3" fill="#ADB5BD"/>` + wheel(92) + wheel(250) + wheel(302);
      break;
    case "sleeper":
      body = frame(20, 360) + conventionalCab(20, 70, 84) + `<rect x="250" y="166" width="104" height="14" fill="#495057"/>` + wheel(80) + wheel(284) + wheel(336);
      break;
    case "dump":
      body = frame(40, 360) + conventionalCab(40) + `<path d="M196 104h158l-8 76H204z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M212 122h126M214 142h122M216 162h118" stroke="#16181B" stroke-opacity=".25" stroke-width="3"/><path d="M196 104l-8-10h30" fill="none" stroke="#16181B" stroke-width="2.5"/>` + wheel(92) + wheel(282) + wheel(334);
      break;
    case "box":
      body = frame(30, 350) + conventionalCab(30, 0, 52) + `<rect x="168" y="64" width="190" height="118" fill="#F8F9FA" stroke="#16181B" stroke-width="2.5"/><path d="M178 78h170" stroke="#FFC20E" stroke-width="6"/><path d="M340 70v108" stroke="#16181B" stroke-opacity=".3" stroke-width="2"/>` + wheel(80) + wheel(316);
      break;
    case "lowboy":
      body = `<path d="M20 132h96v18H20z" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M116 132l26 54h176l8-14h56v16l-6 8H136l-30-46z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="150" width="8" height="58" fill="#495057"/><path d="M34 208h20" stroke="#16181B" stroke-width="4"/>` +
        `<path d="M146 192h168" stroke="#FFC20E" stroke-width="3" stroke-dasharray="10 8"/>` + wheelAt(336, 16) + wheelAt(370, 16);
      break;
    case "tank":
      body = `<rect x="40" y="206" width="320" height="10" rx="2" fill="#343A40"/><path d="M60 206V118q0-30 30-30h220q30 0 30 30v88z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<path d="M110 92v114M200 88v118M290 92v114" stroke="#16181B" stroke-opacity=".18" stroke-width="3"/><rect x="180" y="74" width="40" height="14" rx="4" fill="#ADB5BD" stroke="#16181B" stroke-width="2"/><path d="M340 190h22v10h-22" fill="#ADB5BD" stroke="#16181B" stroke-width="2"/>` +
        `<rect x="70" y="216" width="14" height="20" fill="#495057"/><rect x="316" y="216" width="14" height="20" fill="#495057"/>`;
      break;
    case "vtank":
      body = `<rect x="110" y="222" width="180" height="14" rx="2" fill="#ADB5BD" stroke="#16181B" stroke-width="2"/><path d="M130 222V92q0-6 6-8q64-22 128 0q6 2 6 8v130z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<path d="M130 120h140M130 156h140M130 192h140" stroke="#F8F9FA" stroke-opacity=".18" stroke-width="3"/><rect x="186" y="62" width="28" height="12" rx="3" fill="#ADB5BD" stroke="#16181B" stroke-width="2"/><path d="M200 74v8" stroke="#16181B" stroke-width="2"/>` +
        `<path d="M270 206h26v10h-26" fill="#ADB5BD" stroke="#16181B" stroke-width="2"/><path d="M296 202v18" stroke="#16181B" stroke-width="3"/><path d="M118 100v116" stroke="#FFC20E" stroke-width="2" stroke-dasharray="6 6"/>`;
      break;
    case "excavator":
      body = tracks(50, 270) + `<path d="M66 192v-46h184v46z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M56 150h20v42H56z" fill="#495057" stroke="#16181B" stroke-width="2"/>` +
        `<path d="M176 146V96q0-8 8-8h40q8 0 10 8l6 50z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M188 100h38l4 30h-42z" fill="#9EC5FE" stroke="#16181B" stroke-width="2"/>` +
        `<path d="M236 150l34-96 16 4-30 98z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M272 56l78 70-12 12-76-66z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<path d="M340 128l26 22-6 40-30-14z" fill="#5C636A" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M252 120l30-48" stroke="#ADB5BD" stroke-width="5"/>`;
      break;
    case "dozer":
      body = tracks(70, 300) + `<path d="M150 194v-52l16-12h120l10 20v44z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M90 194V96h70v98" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M100 106h50v42h-50z" fill="#9EC5FE" stroke="#16181B" stroke-width="2"/><path d="M84 92h82" stroke="#16181B" stroke-width="5"/>` +
        `<path d="M250 112v-12" stroke="#343A40" stroke-width="6"/><path d="M280 196l50 6" stroke="#343A40" stroke-width="8"/><path d="M326 140q22 46 6 96h-14q12-48-6-96z" fill="#5C636A" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<path d="M70 190l-30 8 6 30" fill="none" stroke="#343A40" stroke-width="7" stroke-linejoin="round"/>`;
      break;
    case "backhoe":
      body = `<path d="M90 200v-40h210v40z" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M226 162v-26h70l8 26z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M126 160V90h82v70" fill="none" stroke="#16181B" stroke-width="4"/><path d="M132 96h70v58h-70z" fill="#9EC5FE" fill-opacity=".7" stroke="#16181B" stroke-width="1.5"/><path d="M120 88h94" stroke="#16181B" stroke-width="5"/>` +
        `<path d="M250 150l70 40" stroke="#343A40" stroke-width="8"/><path d="M312 178h34l-6 46h-34z" fill="#5C636A" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<path d="M96 170L56 74l-14 4 40 96z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 76L24 176l12 4 26-100z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 172l26 4-6 26-22-10z" fill="#5C636A" stroke="#16181B" stroke-width="2"/>` +
        wheelAt(150, 30) + wheelAt(270, 22);
      break;
    case "skidsteer":
      body = `<path d="M140 212v-84h120v84z" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M160 170V96h60v74" fill="none" stroke="#16181B" stroke-width="4"/><path d="M166 102h48v62h-48z" fill="#9EC5FE" fill-opacity=".7" stroke="#16181B" stroke-width="1.5"/><path d="M154 94h72" stroke="#16181B" stroke-width="5"/>` +
        `<path d="M246 116l64 66" stroke="#343A40" stroke-width="10" stroke-linecap="round"/><path d="M300 168h40l-4 64h-46z" fill="#5C636A" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
        wheelAt(172, 22) + wheelAt(232, 22);
      break;
    case "trackloader":
      body = `<path d="M130 206v-78h134v78z" fill="${color}" stroke="#16181B" stroke-width="2.5"/>` + tracks(118, 276) + `<path d="M160 128V84h64v44" fill="none" stroke="#16181B" stroke-width="4"/><path d="M165 90h54v66h-54z" fill="#9EC5FE" stroke="#16181B" stroke-width="1.5"/><path d="M152 82h80" stroke="#16181B" stroke-width="5"/>` +
        `<path d="M134 122l118-8 56 66" fill="none" stroke="#343A40" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M302 168h40l-4 64h-46z" fill="#5C636A" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>`;
      break;
    case "dumptrailer":
      body = `<path d="M30 196h70M96 188h260v12H96z" fill="#343A40" stroke="#16181B" stroke-width="5"/><path d="M50 196v36M42 232h16" stroke="#495057" stroke-width="5"/><path d="M104 112h252v74H104z" fill="${color}" stroke="#16181B" stroke-width="2.5"/>` +
        `<path d="M146 114v70M188 114v70M230 114v70M272 114v70M314 114v70" stroke="#F8F9FA" stroke-opacity=".3" stroke-width="4"/><path d="M104 122h252" stroke="#FFC20E" stroke-width="4"/>` + wheelAt(222, 20) + wheelAt(268, 20);
      break;
    case "dryvan":
      body = `<rect x="24" y="64" width="352" height="116" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M34 78h332" stroke="#FFC20E" stroke-width="6"/><path d="M68 86v90M112 86v90M156 86v90M200 86v90M244 86v90M288 86v90M332 86v90" stroke="#16181B" stroke-opacity=".14" stroke-width="2"/>` + frame(24, 376) +
        `<rect x="92" y="190" width="8" height="38" fill="#495057"/><path d="M86 230h20" stroke="#16181B" stroke-width="4"/>` + wheel(296) + wheel(346);
      break;
    case "loader":
      body = `<path d="M50 200v-58h130v58z" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M50 150h-10v44h10" fill="#495057" stroke="#16181B" stroke-width="2"/><path d="M90 142v-16M110 142v-22" stroke="#343A40" stroke-width="5"/>` +
        `<path d="M160 150V70h66v80" fill="none" stroke="#16181B" stroke-width="4"/><path d="M166 76h54v68h-54z" fill="#9EC5FE" fill-opacity=".7" stroke="#16181B" stroke-width="1.5"/><path d="M154 68h78" stroke="#16181B" stroke-width="5"/>` +
        `<path d="M180 200v-50h100v50z" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M236 150l84 34" stroke="#343A40" stroke-width="10" stroke-linecap="round"/><path d="M312 150q34 0 52 26l-6 56h-56z" fill="#5C636A" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/>` +
        wheelAt(104, 30) + wheelAt(256, 30);
      break;
    case "trailer":
      body = `<path d="M20 150h110v18H20z" fill="${color}" stroke="#16181B" stroke-width="2.5"/><path d="M130 150l14 22h236v16H118l-6-20z" fill="${color}" stroke="#16181B" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="168" width="8" height="40" fill="#495057"/><path d="M34 208h20" stroke="#16181B" stroke-width="4"/>` +
        `<path d="M150 172h220" stroke="#FFC20E" stroke-width="3" stroke-dasharray="10 8"/>` + wheel(292) + wheel(344);
      break;
  }
  return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Illustration of ${ART_LABEL[kind] ?? "a truck"}">${grid}${body}</svg>`;
}

export const itemImg = (i: Item, cls = "", eager = false) =>
  i.art ? truckArt(i.art, i.color) : `<img class="${cls}" src="${img(i.img![0]!)}" alt="${esc(i.name)}" width="600" height="450"${eager ? "" : ' loading="lazy"'} decoding="async">`;

export const priceTag = (i: Item) => (i.price ? `<span class="price">${money(i.price)}<small>USD</small></span>` : `<span class="price por">Price on request</span>`);

/** Listing card. */
export function card(i: Item, eager = false) {
  return `<article class="card" data-p data-cat="${i.cat}" data-q="${esc(`${i.name} ${i.tag ?? ""} ${i.blurb}`.toLowerCase())}" data-price="${i.price ?? 0}" data-reveal>
<a class="card-img${i.art ? " is-art" : ""}" href="/item/${i.slug}" tabindex="-1" aria-hidden="true">${itemImg(i, "", eager)}${i.tag ? `<span class="tag">${esc(i.tag)}</span>` : ""}<span class="cond">${esc(i.sourced && i.price ? `${i.cond} · to order` : i.cond)}</span></a>
<div class="card-b"><h3 class="card-h"><a href="/item/${i.slug}">${esc(i.name)}</a></h3>
<ul class="card-k">${i.key.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>
<p class="card-d">${esc(i.blurb)}</p>
<div class="card-f">${priceTag(i)}<button class="add" type="button" data-add="${i.slug}" aria-label="Add ${esc(i.name)} to quote list">+ Quote</button></div></div></article>`;
}

export const crumbs = (items: [string, string][]) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([href, name], i) => (i === items.length - 1 ? ` <span>/</span> <span aria-current="page">${esc(name)}</span>` : ` <span>/</span> <a href="${href}">${esc(name)}</a>`)).join("")}</nav>`;
export const crumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [["/", "Home"], ...items].map(([href, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + href })),
});

const fitTitle = (s: string) => (s.length <= 65 ? s : s.slice(0, 66).replace(/\s+\S*$/, "").replace(/[\s—–|,:-]+$/, ""));
const TAG = "Trucks, shipping containers, water tanks and truck tires for buyers in the USA and Canada.";

export const orgLd = () => ({
  "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.fullName, alternateName: SITE.name, legalName: SITE.company, url: SITE.url,
  logo: `${SITE.url}/img/yumar-logo.webp`, image: `${SITE.url}/og-default.jpg`, email: SITE.email, telephone: tel(SITE.phone), foundingDate: SITE.formed,
  address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.zip, addressCountry: "US" },
  areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Canada" }],
  knowsAbout: ["Commercial trucks", "Dump trucks", "Shipping containers", "Water storage tanks", "Commercial truck tires", "Construction equipment"],
});

export function layout(pg: Page) {
  const url = SITE.url + pg.path;
  const title = fitTitle(pg.rawTitle || pg.title.includes("Yumar") || pg.title.length + SITE.name.length + 3 > 65 ? pg.title : `${pg.title} | ${SITE.name}`);
  let d = pg.description;
  if (d.length < 110) d = `${d.replace(/\s*$/, "")}${/[.!?]$/.test(d) ? "" : "."} ${TAG}`;
  if (d.length > 160) d = d.slice(0, 159).replace(/\s+\S*$/, "") + "…";
  const image = pg.image ?? `${SITE.url}/og-default.jpg`;
  const nav: [string, string][] = [["/inventory", "Inventory"], ["/brands", "Brands"], ...CATS.map((c) => [`/inventory/${c.slug}`, c.short] as [string, string]), ["/guides", "Guides"], ["/contact", "Contact"]];
  const showBar = !["/quote", "/thanks", "/contact"].includes(pg.path);
  const active = (p: string) => pg.path === p || (p !== "/inventory" && pg.path.startsWith(p + "/"));
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script async src="https://www.googletagmanager.com/gtag/js?id=G-JNV9S5D7CZ"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-JNV9S5D7CZ');</script>
<title>${esc(title)}</title><meta name="description" content="${esc(d)}">
${pg.noindex ? `<meta name="robots" content="noindex,follow">` : `<link rel="canonical" href="${url}">`}
<meta property="og:site_name" content="${SITE.fullName}"><meta property="og:type" content="${pg.ogType ?? "website"}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(image)}"><meta property="og:locale" content="en_US"><meta name="twitter:card" content="summary_large_image">
${VERIFY.google ? `<meta name="google-site-verification" content="${esc(VERIFY.google)}">` : ""}${VERIFY.bing ? `<meta name="msvalidate.01" content="${esc(VERIFY.bing)}">` : ""}
<script>document.documentElement.classList.add("js")</script><meta name="theme-color" content="#16181B"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/barlow-800.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/archivo-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css?v=3">
${[orgLd(), ...(pg.jsonLd ?? [])].map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("")}
</head><body${showBar ? ' class="has-mbar"' : ""}>
<a class="skip" href="#main">Skip to content</a>
<div class="util"><div class="wrap util-in"><span>Trucks · Containers · Tanks · Tires — delivered across the USA &amp; Canada</span>
<span class="util-r"><a href="tel:${tel(SITE.phone)}">${esc(SITE.phone)}</a><a href="mailto:${SITE.email}">${SITE.email}</a></span></div></div>
<header class="hd" data-hd><div class="wrap hd-in">
<a href="/" class="hd-logo" aria-label="${SITE.fullName} — home">${LOGO}</a>
<nav class="hd-nav" aria-label="Main">${nav.map(([p, n]) => `<a href="${p}"${active(p) ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
<a class="hd-quote" href="/quote"><span>Quote list</span><b data-qcount></b></a>
<button class="burger" type="button" aria-label="Menu" aria-expanded="false" data-burger><i></i><i></i></button>
</div></header>
<main id="main">${pg.body}</main>
<footer class="ft">${HAZ}<div class="wrap">
<div class="ft-grid">
<div>${LOGO}<p class="small">${esc(SITE.company)}<br>${esc(SITE.street)}<br>${esc(`${SITE.city}, ${SITE.region} ${SITE.zip}`)}<br>Florida LLC · doc. ${SITE.docNo}<br><a href="tel:${tel(SITE.phone)}">${esc(SITE.phone)}</a> · <a href="${waLink()}">WhatsApp</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
<div><h4>Inventory</h4><a href="/inventory">All inventory</a><a href="/brands">Truck brands</a>${CATS.map((c) => `<a href="/inventory/${c.slug}">${esc(c.name)}</a>`).join("")}</div>
<div><h4>Buy</h4><a href="/quote">Request a quote</a><a href="/how-to-buy">How to buy &amp; pay</a><a href="/delivery">Delivery USA &amp; Canada</a><a href="/locations">Areas we serve</a><a href="/services">Services</a><a href="/faq">FAQ</a></div>
<div><h4>Company</h4><a href="/about">About Yumar</a><a href="/guides">Buying guides</a><a href="/contact">Contact</a><a href="/terms">Terms of sale</a><a href="/privacy">Privacy</a></div>
</div>
<p class="small ft-pay">Brand names such as Kenworth, PACCAR, Cummins and Michelin are trademarks of their owners. Yumar Trucks is an independent seller, not affiliated with any manufacturer. Payment by bank wire / ACH, Zelle, Chime, Apple Pay or Cash App — details are sent only in a written invoice from ${SITE.email}.</p>
<p class="small ft-copy">© ${new Date().getUTCFullYear()} ${esc(SITE.company)} · ${esc(addressLine())}</p></div></footer>
<a class="wa" href="${waLink()}" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 3.9 3.5 1.5.6 2 .7 2.7.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.4Z"/></svg></a>
${pg.scriptData ? `<script>window.__D=${JSON.stringify(pg.scriptData).replace(/</g, "\\u003c")};</script>` : ""}
${showBar ? `<nav class="mbar" aria-label="Quick contact"><a class="btn btn-y" href="${esc(pg.bar?.quote ?? "/quote")}">Request a quote</a><a class="btn mbar-wa" href="${waLink(pg.bar?.wa ?? "Hello Yumar, I'd like a quote for: ")}">WhatsApp</a></nav>` : ""}
<script src="/app.js?v=5" defer></script><script src="/motion.js?v=1" defer></script>
</body></html>`;
}
