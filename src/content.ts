import { esc } from "./html";
import { PROMISES, SITE, addressLine } from "./site";

/** Tiny markdown: ## / ### headings, "- " lists, blank-line paragraphs, **bold**, [text](/link), | tables |. */
export function md(src: string) {
  const inline = (s: string) =>
    esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, t, h) => `<a href="${h}">${t}</a>`);
  const out: string[] = [];
  // A table may start or end without a blank line (e.g. right under a heading): split table runs into their own blocks.
  const norm = src.trim().split("\n").map((l, i, a) => {
    const isT = (s?: string) => !!s && s.trim().startsWith("|");
    return isT(l) !== isT(a[i - 1]) && i > 0 && a[i - 1]!.trim() ? `\n${l}` : l;
  }).join("\n");
  for (const block of norm.split(/\n\s*\n/)) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length && lines.every((l) => l.startsWith("|"))) {
      const rows = lines.filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      const [head, ...body] = rows;
      out.push(`<div class="tbl"><table><thead><tr>${head!.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    let list: string[] = [], para: string[] = [];
    const flush = () => { if (list.length) { out.push(`<ul>${list.map((l) => `<li>${inline(l)}</li>`).join("")}</ul>`); list = []; } };
    const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(" "))}</p>`); para = []; } };
    for (const t of lines) {
      if (t.startsWith("- ")) { flushP(); list.push(t.slice(2)); continue; }
      flush();
      if (t.startsWith("### ")) { flushP(); out.push(`<h3>${inline(t.slice(4))}</h3>`); }
      else if (t.startsWith("## ")) { flushP(); out.push(`<h2>${inline(t.slice(3))}</h2>`); }
      else para.push(t);
    }
    flush(); flushP();
  }
  return out.join("\n");
}

export const FAQ: [string, string][] = [
  ["Where do you sell and deliver?", `We sell to buyers in ${PROMISES.market}. Trucks, trailers, containers, tanks and tires are delivered to your yard, site or nearest terminal; the delivery price for your ZIP or postal code is part of your quote. See [delivery](/delivery).`],
  ["Are the prices on the site final?", `The prices shown are our current asking prices in ${PROMISES.currency}. Your written quote confirms the exact unit, its condition, availability, delivery to your location and any taxes or fees — that's the price you pay. Items marked "Price on request" are quoted to your spec.`],
  ["How do I buy?", `Add items to your quote list (or send a single item), fill in the [quote form](/quote), and we reply within ${PROMISES.replyHours} with a written quote, photos and the delivery price. When you accept, we email an invoice. See [how to buy](/how-to-buy).`],
  ["How do I pay?", `Bank wire / ACH, Zelle, Chime, Apple Pay or Cash App. Payment details are only ever sent in a written invoice from ${SITE.email} — never pay to details sent from any other address or by text message.`],
  ["Do you offer financing or leasing?", `No. We don't offer financing or lease-to-own. If you're financing through your own bank or lender, we'll provide the invoice and unit details they ask for.`],
  ["Can I see the truck or container before I pay?", `Yes. We send current photos and, for trucks and machinery, a walk-around video of the actual unit. You're welcome to arrange an inspection by you or your own inspector.`],
  ["Do you sell to Canada?", `Yes. We quote delivery to all Canadian provinces and territories. Prices are in US dollars. Import duties, GST/HST and registration in Canada depend on the item — your quote says what's included, and many buyers use a customs broker.`],
  ["Do you sell heavy machinery that isn't listed?", `Yes — excavators, loaders, dozers, backhoes, skid steers, graders, compactors and trailers are sourced on request. Tell us the machine, size class and budget on the [quote form](/quote).`],
  ["Are the brands on the site affiliated with you?", `No. Kenworth, PACCAR, Cummins, Allison, Michelin, Goodyear and other names are trademarks of their owners. ${SITE.name} is an independent seller and is not affiliated with or endorsed by any manufacturer.`],
  ["Where are you located?", `${SITE.company}, ${addressLine()}. Office hours ${SITE.hours}. Phone and WhatsApp ${SITE.phone}.`],
];

export const TERMS = `
These terms apply to every order placed with ${SITE.company} ("${SITE.name}", "we"), ${addressLine()}, a Florida limited liability company (document no. ${SITE.docNo}).

## Who we sell to
We sell to business and private buyers in ${PROMISES.market}.

## Quotes and prices
Prices on this website are asking prices in ${PROMISES.currency} and may change without notice. Every order starts with a written quote by email that confirms the item, its condition, the price, delivery to your location, what taxes and fees are included, payment terms and how long the quote is valid. A quote request is not an order, and you are not committed until you accept a quote in writing.

## Payment
We accept bank wire / ACH, Zelle, Chime, Apple Pay and Cash App. Payment details are sent only in a written invoice from ${SITE.email}. We never ask for card numbers, passwords or one-time codes. We do not offer financing or lease-to-own.

## Delivery
Delivery is arranged to the address or terminal in your quote. Delivery dates are estimates from carriers and are not guaranteed. You are responsible for safe access, a suitable unloading spot and any site permits. Risk passes to you on delivery unless your quote says otherwise.

## Condition and inspection
New items are sold as new. Used items are sold in the condition described in your quote, with the photos and records we provide. Please inspect each item on delivery and tell us in writing within 48 hours about any damage or difference from the quote.

## Taxes, registration and import
Sales tax, registration, title and, for Canadian buyers, import duties and GST/HST are as stated in your quote. Where they are not included, they are the buyer's responsibility.

## Trademarks
Brand names are trademarks of their owners. We are an independent seller, not affiliated with any manufacturer.

## Contact
${SITE.email} · ${SITE.phone}
`;

export const PRIVACY = `
${SITE.company} ("we") runs ${SITE.url}. This notice explains what we do with your information.

## What we collect
When you send a quote request or a message we store the details you enter (name, company, email, phone, location, the items and message) so we can answer you. We do not use advertising trackers on this site. A quote list you build is kept only in your own browser.

## How we use it
Only to reply to your request, prepare quotes, invoices and deliveries, and keep business records. We don't sell your information.

## Who we share it with
Only with the services needed to run the site and deliver your order: our hosting and email provider (Cloudflare) and the carrier that delivers your order.

## How long we keep it
Quote requests and messages are kept for as long as needed for the business relationship and our legal record-keeping.

## Your choices
Email ${SITE.email} to see, correct or delete your information.
`;
