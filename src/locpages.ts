// Pages for /locations (areas we serve).
import { BY_SLUG, type Item } from "./catalog";
import { md } from "./content";
import { HAZ, card, crumbLd, crumbs, esc, type Page } from "./html";
import { CA_TAX, COUNTRIES, COUNTRY_BY, REGIONS, REGION_BY, type Country, type Region } from "./locations";
import { abs, cta, faqHtml, faqLd, head, ogImg, quoteData } from "./pages";
import { PROMISES, waLink } from "./site";
import { img } from "./catalog";

const countryOf = (r: Region) => COUNTRIES.find((c) => c.code === r.country)!;
const regionsIn = (c: Country) => REGIONS.filter((r) => r.country === c.code).sort((a, b) => a.name.localeCompare(b.name));
const chips = (rs: Region[]) => `<ul class="bstrip">${rs.map((r) => `<li><a href="/locations/${r.slug}">${esc(r.name)}</a></li>`).join("")}</ul>`;
const listWords = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

/** Picks inventory cards that match what the region's buyers order (links found in its demand list). */
function picks(r: Region): Item[] {
  const found = new Set<string>();
  for (const [, t] of r.demand) for (const m of t.matchAll(/\(\/item\/([a-z0-9-]+)\)/g)) found.add(m[1]!);
  const out = [...found].map((s) => BY_SLUG.get(s)).filter((x): x is Item => !!x);
  for (const s of ["20ft-shipping-container", "high-cube-shipping-container", "10000-liter-water-tank", "2026-kenworth-t880-day-cab"]) if (out.length < 4 && !found.has(s)) out.push(BY_SLUG.get(s)!);
  return out.slice(0, 4);
}

export function locations(): Page {
  const body = `${head("Areas we serve", "Delivery across the USA &amp; Canada", "Trucks, trailers, shipping containers, water tanks and truck tires — quoted to your ZIP or postal code in every state, province and territory.")}
<section class="sec"><div class="wrap">${crumbs([["/locations", "Areas we serve"]])}
${COUNTRIES.map((c) => `<div class="sec-h row"><h2>${esc(c.name)}</h2><a class="link" href="/locations/${c.slug}">Buying in ${esc(c.short)} →</a></div><p>${esc(c.lead)}</p>${chips(regionsIn(c))}`).join("")}
<div class="note" data-reveal><h3>Don't see your area?</h3><p>We quote delivery to any address in the USA and Canada. Send your ZIP or postal code on the quote form.</p><a class="btn btn-dark" href="/quote">Request a quote</a></div>
</div></section>${cta()}`;
  return {
    path: "/locations", title: "Areas We Serve — Truck & Equipment Delivery USA & Canada",
    description: "Trucks, shipping containers, water tanks and truck tires delivered to every US state and Canadian province. Find buying and delivery notes for your area.",
    image: ogImg("x-container-truck"), body,
    jsonLd: [{ "@context": "https://schema.org", "@type": "ItemList", name: "Areas we serve", itemListElement: [...COUNTRIES.map((c) => ["/locations/" + c.slug, c.name]), ...REGIONS.map((r) => ["/locations/" + r.slug, r.name])].map(([u, n], i) => ({ "@type": "ListItem", position: i + 1, url: abs(u!), name: n })) }, crumbLd([["/locations", "Areas we serve"]])],
  };
}

export function country(slug: string): Page | null {
  const c = COUNTRY_BY.get(slug);
  if (!c) return null;
  const rs = regionsIn(c);
  const path = `/locations/${slug}`;
  const label = c.code === "US" ? "states" : "provinces and territories";
  const body = `<section class="ph ph-img"><img src="${img(c.img)}" alt="" width="1400" height="934" class="kb on" fetchpriority="high"><span class="hero-shade"></span><div class="wrap"><p class="eyebrow" data-hook>Areas we serve · ${esc(c.short)}</p><h1 data-split>Trucks &amp; equipment for sale in ${c.code === "US" ? "the USA" : "Canada"}</h1><p class="lead">${esc(c.lead)}</p><div class="hero-b"><a class="btn btn-y" href="/quote">Request a quote</a><a class="btn btn-ghost" href="/inventory">Browse inventory</a></div></div>${HAZ}</section>
<section class="sec"><div class="wrap narrow prose">${crumbs([["/locations", "Areas we serve"], [path, c.name]])}
${md(c.body)}
<h2>Buying guides by ${label}</h2>${rs.length ? chips(rs) : `<p>Coming soon — meanwhile we quote every ${c.code === "US" ? "state" : "province"}.</p>`}
<h2>Questions</h2>${faqHtml(c.faq)}
</div></section>${cta()}`;
  return {
    path, title: c.code === "US" ? "Trucks, Containers & Equipment for Sale in the USA" : "Trucks, Sea Cans & Equipment for Sale in Canada",
    description: c.code === "US" ? "Buy trucks, dump trucks, trailers, shipping containers, water tanks and truck tires delivered to all 50 states. Written quote, current photos, no checkout."
      : "Buy trucks, trailers, sea cans, water tanks and truck tires delivered across Canada. RIV, CBSA and GST/HST explained. Prices in USD, written quote first.",
    image: ogImg(c.img), body, ogType: "article",
    jsonLd: [faqLd(c.faq), crumbLd([["/locations", "Areas we serve"], [path, c.name]])],
  };
}

export function region(slug: string): Page | null {
  const r = REGION_BY.get(slug);
  if (!r) return null;
  const c = countryOf(r);
  const path = `/locations/${slug}`;
  const ca = r.country === "CA";
  const unit = ca ? "province" : "state";
  const near = r.near.map((s) => REGION_BY.get(s)).filter((x): x is Region => !!x);
  const top = r.cities.slice(0, 3);
  const qs: [string, string][] = [
    ...(r.faq ?? []),
    [`Do you deliver to ${r.cities.slice(0, 2).join(" and ")}?`, `Yes. We deliver across ${r.name}, including ${listWords(r.cities.slice(0, 6))}. Send your ${ca ? "postal code" : "ZIP code"} on the [quote form](/quote) and the delivery price is included in your written quote.`],
    [`How do I pay for equipment delivered to ${r.name}?`, `After you accept the written quote we email an invoice. You can pay by bank wire / ACH, Zelle, Chime, Apple Pay or Cash App${ca ? " (wire is the usual choice from a Canadian bank). Prices are in US dollars" : ""}. We don't offer financing or lease-to-own.`],
    ca
      ? [`What taxes apply when I import into ${r.name}?`, `${r.name} uses ${CA_TAX[r.code] ?? "GST/HST"}. GST or HST is collected at import by the CBSA; provincial tax may be charged at registration. Your quote states what's included — many buyers use a customs broker.`]
      : [`Who pays sales tax and registration in ${r.name}?`, `Sales tax, title and registration for trucks and trailers are handled in ${r.name} when you register the unit; your quote states anything we collect. Containers, tanks and tires are quoted with any applicable tax shown.`],
  ];
  const howBuy = ca
    ? `<h2>Buying from the US for delivery in ${esc(r.name)}</h2>${md(`- **Containers, tanks and tires** are imported as goods — declared to the CBSA with GST/HST and any duty, usually through a customs broker.
- **Trucks and trailers** must be admissible under Transport Canada's RIV program and pass the RIV inspection after arrival, then ${r.name}'s own safety inspection and registration.
- ${r.name} sales tax structure: **${CA_TAX[r.code] ?? "GST/HST"}**. Rates change, so your quote shows what applies.
- Read more in [buying in Canada](/locations/canada).`)}`
    : `<h2>How buying works for ${esc(r.name)} buyers</h2>${md(`- Send your list or describe what you need on the [quote form](/quote), with your ${r.name} ZIP code.
- Within ${PROMISES.replyHours} you get a written quote with current photos (and video for trucks), availability and the delivered price.
- Pay the invoice by bank wire / ACH, Zelle, Chime, Apple Pay or Cash App — no online checkout, no financing.
- We book transport to your yard, farm or job site. Title and registration for vehicles are completed in ${r.name}.`)}`;
  const body = `<section class="ph ph-img"><img src="${img(r.img)}" alt="" width="1400" height="934" class="kb on" fetchpriority="high"><span class="hero-shade"></span><div class="wrap"><p class="eyebrow" data-hook>Areas we serve · ${esc(c.short)} · ${esc(r.code)}</p><h1 data-split>Trucks, ${ca ? "sea cans" : "containers"} &amp; equipment for sale in ${esc(r.name)}</h1><p class="lead">Trucks, trailers, shipping containers, water tanks and truck tires delivered to ${esc(listWords(top))} and anywhere in ${esc(r.name)}.</p><div class="hero-b"><a class="btn btn-y" href="/quote">Get a ${esc(r.name)} quote</a><a class="btn btn-ghost" href="${waLink(`Hello Yumar, I'm in ${r.name} and need a quote for: `)}">WhatsApp us</a></div></div>${HAZ}</section>
<section class="sec"><div class="wrap narrow prose">${crumbs([["/locations", "Areas we serve"], [`/locations/${c.slug}`, c.name], [path, r.name]])}
${md(r.intro)}
<h2>What ${esc(r.name)} buyers order</h2>
<div class="tbl"><table><thead><tr><th>Buyer</th><th>What they order and why</th></tr></thead><tbody>${r.demand.map(([a, b]) => `<tr><td><strong>${esc(a)}</strong></td><td>${md(b).replace(/^<p>|<\/p>$/g, "")}</td></tr>`).join("")}</tbody></table></div>
<h2>Delivery across ${esc(r.name)}</h2>
<p>We quote delivered prices to ${esc(listWords(r.cities))} — and any other ${ca ? "town, acreage or camp" : "town, farm or job site"} in the ${unit}.</p>
${md(r.hubs)}
<h2>Climate and site conditions in ${esc(r.name)}</h2>${md(r.climate)}
<h2>Running trucks in ${esc(r.name)}</h2>${md(r.roads)}
${howBuy}
<h2>${esc(r.name)} questions</h2>${faqHtml(qs)}
${near.length ? `<h2>Nearby ${near.some((n) => n.country !== r.country) ? "states and provinces" : ca ? "provinces and territories" : "states"}</h2>${chips(near)}` : ""}
<p class="small muted">Yumar Trucks &amp; Construction Equipment is based in Doral, Florida and delivers to ${esc(r.name)} through its transport network; it has no branch or yard in ${esc(r.name)}. Brand names are trademarks of their owners; Yumar is an independent seller.</p>
</div></section>
<section class="sec sec-steel"><div class="wrap"><div class="sec-h row"><h2>Popular with ${esc(r.name)} buyers</h2><a class="link" href="/inventory">All inventory →</a></div><div class="grid g4">${picks(r).map((i) => card(i)).join("")}</div></div></section>
${cta(`Need equipment in ${r.name}?`, `Send your list and ${ca ? "postal" : "ZIP"} code — we reply within ${PROMISES.replyHours} with a written quote and the delivered price.`)}`;
  const t = `Trucks & ${ca ? "Sea Cans" : "Containers"} for Sale in ${r.name}`;
  return {
    path, ogType: "article", image: ogImg(r.img), body, rawTitle: t.length > 52,
    title: t,
    description: `Trucks, dump trucks, trailers, ${ca ? "sea cans" : "shipping containers"}, water tanks and truck tires delivered in ${r.name}: ${listWords(r.cities.slice(0, 3))} and ${unit}wide. Written quote first.`,
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: `Truck and equipment sales delivered in ${r.name}`, serviceType: "Sale and delivery of trucks, trailers, shipping containers, water tanks and truck tires", provider: { "@id": abs("/#org") }, areaServed: { "@type": ca ? "AdministrativeArea" : "State", name: r.name, containedInPlace: { "@type": "Country", name: c.name } }, url: abs(path) },
      faqLd(qs), crumbLd([["/locations", "Areas we serve"], [`/locations/${c.slug}`, c.name], [path, r.name]]),
    ],
    scriptData: { items: quoteData() },
  };
}
