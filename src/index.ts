import { BY_SLUG, CATS, ITEMS, money } from "./catalog";
import { GUIDES } from "./guides";
import { BRANDS } from "./brands";
import { esc, layout, setVerify, type Page } from "./html";
import * as P from "./pages";
import * as L from "./locpages";
import { COUNTRIES, LOC_UPDATED, REGIONS } from "./locations";
import { oldPath } from "./redirects";
import { runMonitor } from "./monitor";
import { BUYER, PAY, PAY_LABEL, PROMISES, REGION_CODES, SITE, TIMING, addressLine, isCanada, type PayMethod } from "./site";

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  EMAIL?: SendEmail; // Cloudflare Email Sending binding (optional)
  SALES_EMAIL: string;
  EMAIL_FROM: string;
  ALERT_EMAIL?: string; // uptime monitor alerts (src/monitor.ts)
  GOOGLE_SITE_VERIFICATION?: string;
  BING_SITE_VERIFICATION?: string;
}
const SEC = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "strict-transport-security": "max-age=31536000",
};
const html = (pg: Page, status = 200) => new Response(layout(pg), { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300", ...SEC } });
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...SEC } });
const go = (to: string) => new Response(null, { status: 301, headers: { location: to, "cache-control": "public, max-age=86400" } });

export default {
  // Uptime monitor for all of Beltus's sites, every 5 minutes (src/monitor.ts).
  async scheduled(_c: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(runMonitor(env, (to, subject, html) => sendEmail(env, to, subject, html), new URL(SITE.url).hostname));
  },
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;
    // Old domain → new domain, page by page.
    if (url.hostname.includes("yumartrucksconstructionequipllc")) return go(SITE.url + (oldPath(path) ?? (path === "/" ? "/" : path.replace(/\/+$/, ""))));
    // One hop to https://<apex> for http:// and www. (Fix Queue: HTTP not forced to HTTPS).
    if (url.hostname.endsWith("yumartrucksconstructionequipment.us") && (url.protocol === "http:" || url.hostname.startsWith("www."))) {
      url.protocol = "https:"; url.hostname = url.hostname.replace(/^www\./, ""); return go(url.toString());
    }
    if (url.hostname.startsWith("www.")) { url.hostname = url.hostname.slice(4); return go(url.toString()); }
    const moved = oldPath(path);
    if (moved && moved !== path) return go(SITE.url + moved);
    if (path.length > 1 && path.endsWith("/")) return go(new URL(path.replace(/\/+$/, "") + url.search, url).toString());
    setVerify({ google: env.GOOGLE_SITE_VERIFICATION, bing: env.BING_SITE_VERIFICATION });

    if (req.method === "POST") {
      if (path === "/api/quote") return quoteReq(req, env);
      if (path === "/api/contact") return contactMsg(req, env);
      return json({ ok: false }, 405);
    }
    if (path === "/robots.txt") return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /thanks\nSitemap: ${SITE.url}/sitemap.xml\n`, { headers: { "content-type": "text/plain" } });
    if (path === "/sitemap.xml") return sitemap();
    if (/\.[a-z0-9]+$/i.test(path)) return env.ASSETS.fetch(req);
    const pg = route(path, url);
    return pg ? html(pg) : html(P.notFound(), 404);
  },
};

function route(path: string, url: URL): Page | null {
  switch (path) {
    case "/": return P.home();
    case "/inventory": return P.inventory();
    case "/quote": return P.quote();
    case "/thanks": return P.thanks((url.searchParams.get("n") ?? "").replace(/[^A-Z0-9-]/g, "").slice(0, 30));
    case "/how-to-buy": return P.howToBuy();
    case "/delivery": return P.delivery();
    case "/services": return P.services();
    case "/about": return P.about();
    case "/contact": return P.contact();
    case "/faq": return P.faq();
    case "/terms": return P.terms();
    case "/privacy": return P.privacy();
    case "/guides": return P.guides();
    case "/brands": return P.brands();
    case "/locations": return L.locations();
  }
  let m;
  if ((m = path.match(/^\/inventory\/([a-z0-9-]+)$/))) return P.category(m[1]!);
  if ((m = path.match(/^\/item\/([a-z0-9-]+)$/))) return P.item(m[1]!);
  if ((m = path.match(/^\/guides\/([a-z0-9-]+)$/))) return P.guide(m[1]!);
  if ((m = path.match(/^\/brands\/([a-z0-9-]+)$/))) return P.brand(m[1]!);
  if ((m = path.match(/^\/locations\/([a-z0-9-]+)$/))) return L.country(m[1]!) ?? L.region(m[1]!);
  return null;
}

// ---------- sitemap ----------
const CONTENT_UPDATED = "2026-12-09";
const CATALOG_UPDATED = "2026-12-30"; // inventory, category and brand pages — bump when listings are added
function sitemap() {
  const u = (p: string, d = CONTENT_UPDATED) => [p, d] as [string, string];
  const pages: [string, string][] = [
    u("/inventory", CATALOG_UPDATED),
    ...["/", "/quote", "/how-to-buy", "/delivery", "/services", "/about", "/contact", "/faq"].map((p) => u(p)),
    ...CATS.map((c) => u(`/inventory/${c.slug}`, CATALOG_UPDATED)),
    ...ITEMS.map((i) => u(`/item/${i.slug}`, i.updated ?? i.added)),
    u("/brands"),
    ...BRANDS.map((b) => u(`/brands/${b.slug}`, [b.inventory ? CATALOG_UPDATED : CONTENT_UPDATED, b.updated ?? ""].sort().at(-1)!)),
    u("/locations", LOC_UPDATED),
    ...COUNTRIES.map((c) => u(`/locations/${c.slug}`, LOC_UPDATED)),
    ...REGIONS.map((r) => u(`/locations/${r.slug}`, LOC_UPDATED)),
    u("/guides", GUIDES.map((g) => g.updated ?? g.published).sort().at(-1)!),
    ...GUIDES.map((g) => u(`/guides/${g.slug}`, g.updated ?? g.published)),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([p, d]) => `<url><loc>${SITE.url}${p}</loc><lastmod>${d}</lastmod></url>`).join("")}</urlset>`,
    { headers: { "content-type": "application/xml", "cache-control": "public, max-age=3600" } });
}

// ---------- database (tables are created on first use; migrations/0001_init.sql has the same schema) ----------
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS quote_requests (id TEXT PRIMARY KEY, request_number TEXT NOT NULL UNIQUE, name TEXT NOT NULL, company TEXT, email TEXT NOT NULL, phone TEXT NOT NULL, region TEXT NOT NULL, city TEXT NOT NULL, zip TEXT NOT NULL, buyer TEXT, timing TEXT, payment TEXT, items TEXT NOT NULL, other TEXT, message TEXT, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`,
  `CREATE TABLE IF NOT EXISTS contact_messages (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, topic TEXT, message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`,
];
let schemaReady = false;
async function ensureSchema(env: Env) {
  if (schemaReady) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  schemaReady = true;
}

// ---------- forms ----------
class UserError extends Error {}
function v() {
  const fail = (msg: string): never => { throw new UserError(msg); };
  const str = (x: unknown, max: number, required = true) => {
    const s = typeof x === "string" ? x.trim() : "";
    if (required && !s) fail("Please fill in all required fields.");
    if (s.length > max) fail("One of the fields is too long.");
    return s;
  };
  const email = (x: unknown) => { const s = str(x, 200).toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) fail("Please enter a valid email address."); return s; };
  return { fail, str, email };
}
const one = <T extends string>(x: unknown, list: readonly T[], dflt: T): T => (list.includes(x as T) ? (x as T) : dflt);
const ymd = () => new Date().toISOString().slice(2, 10).replace(/-/g, "");
const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0]!.toString(36).toUpperCase().padStart(6, "0").slice(0, 5);
const handle = (env: Env, fn: () => Promise<Response>) => ensureSchema(env).then(fn).catch((e) => {
  if (e instanceof UserError) return json({ ok: false, error: e.message }, 400);
  console.error(e);
  return json({ ok: false, error: `Something went wrong. Please try again or email ${SITE.email}.` }, 500);
});

async function quoteReq(req: Request, env: Env) {
  return handle(env, async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true, requestNumber: "YT-OK" });
    const c = v();
    // Only name, one way to reach the buyer (email or phone / WhatsApp), state/province and what they need are required.
    // Columns that are NOT NULL in the schema (email, phone, city, zip) store "" when left blank.
    if (!(typeof d["name"] === "string" && d["name"].trim())) c.fail("Please enter your name.");
    const rawEmail = typeof d["email"] === "string" ? d["email"].trim() : "";
    const rawPhone = typeof d["phone"] === "string" ? d["phone"].trim() : "";
    if (!rawEmail && !rawPhone) c.fail("Please add your email or phone / WhatsApp number so we can send your quote.");
    const r = {
      name: c.str(d["name"], 120), company: c.str(d["company"], 160, false) || null, email: rawEmail ? c.email(rawEmail) : "", phone: c.str(d["phone"], 40, false),
      region: c.str(d["region"], 2, false).toUpperCase(), city: c.str(d["city"], 120, false), zip: c.str(d["zip"], 12, false),
      buyer: one(d["buyer"], BUYER, "Other"), timing: one(d["timing"], TIMING, "As soon as possible"), payment: one(d["payment"], PAY, "wire") as PayMethod,
      other: c.str(d["other"], 3000, false) || null, message: c.str(d["message"], 2000, false) || null,
    };
    if (!REGION_CODES.includes(r.region)) c.fail("Please choose your state or province. We deliver in the USA and Canada.");
    const raw = (d["items"] && typeof d["items"] === "object" ? d["items"] : {}) as Record<string, unknown>;
    const items = Object.entries(raw).map(([slug, q]) => {
      const t = BY_SLUG.get(slug); const qty = Math.floor(Number(q));
      if (!t || !(qty >= 1 && qty <= 500)) return null;
      return { slug: t.slug, name: t.name, price: t.price ?? null, qty };
    }).filter((x): x is NonNullable<typeof x> => !!x).slice(0, 60);
    if (!items.length && !r.other && !r.message) c.fail("Please tell us what you need — add an item to your list or describe it in the box.");

    const n = `YT-${ymd()}-${rnd()}`;
    await env.DB.prepare(`INSERT INTO quote_requests (id, request_number, name, company, email, phone, region, city, zip, buyer, timing, payment, items, other, message) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(crypto.randomUUID(), n, r.name, r.company, r.email, r.phone, r.region, r.city, r.zip, r.buyer, r.timing, r.payment, JSON.stringify(items), r.other, r.message).run();

    const where = `${[r.city, `${r.region} ${r.zip}`.trim()].filter(Boolean).join(", ")}${isCanada(r.region) ? ", Canada" : ", USA"}`;
    const table = items.length ? `<table cellpadding="8" style="border-collapse:collapse;font-size:14px;width:100%">${items.map((i) => `<tr style="border-bottom:1px solid #DEE2E6"><td>${esc(i.name)}</td><td align="right">× <b>${i.qty}</b></td><td align="right">${i.price ? money(i.price) + " ea." : "on request"}</td></tr>`).join("")}</table>` : "";
    await Promise.all([
      sendEmail(env, env.SALES_EMAIL, `Quote request ${n} — ${r.name}${r.company ? ` (${r.company})` : ""} — ${where}`,
        mail("New quote request", fields([["Request", n], ["Name", r.name], ["Company", r.company], ["Email", r.email], ["Phone / WhatsApp", r.phone], ["Deliver to", where], ["Buyer type", r.buyer], ["Timing", r.timing], ["Preferred payment", PAY_LABEL[r.payment]], ["Other items", r.other], ["Message", r.message]]) + table +
          `<p style="margin-top:16px">Next step: ${r.email ? "reply with" : "contact the buyer by phone / WhatsApp (no email given) and send"} the written quote (unit, condition, photos, delivered price, taxes/fees, payment terms, validity). Reference: ${n}.</p>`), r.email || undefined),
      r.email && sendEmail(env, r.email, `We received your quote request ${n} — ${SITE.fullName}`,
        mail("Thank you — your quote request is in", `<p>Hello ${esc(r.name.split(" ")[0])},</p><p>Thank you for your quote request <b>${n}</b>.</p>${table}${r.other ? `<p><b>Also requested:</b> ${esc(r.other)}</p>` : ""}
<p><b>Deliver to:</b> ${esc(where)}</p><p>Within ${PROMISES.replyHours} we'll email your written quote with current photos, availability and the delivered price. Nothing is charged until you accept it.</p>
<p style="font-size:13px">Only pay to payment details in an invoice sent from ${SITE.email}. We never ask for card numbers, passwords or one-time codes.</p><p>Questions? Reply to this email or WhatsApp ${SITE.whatsapp}.</p>`), env.SALES_EMAIL),
    ]);
    return json({ ok: true, requestNumber: n });
  });
}

async function contactMsg(req: Request, env: Env) {
  return handle(env, async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true });
    const c = v();
    const m = { name: c.str(d["name"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40, false) || null, topic: c.str(d["topic"], 60, false) || null, message: c.str(d["message"], 3000) };
    await env.DB.prepare("INSERT INTO contact_messages (id, name, email, phone, topic, message) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(), m.name, m.email, m.phone, m.topic, m.message).run();
    await sendEmail(env, env.SALES_EMAIL, `Website message: ${m.topic ?? "General"} — ${m.name}`, mail("New contact message", fields([["Name", m.name], ["Email", m.email], ["Phone", m.phone], ["Topic", m.topic], ["Message", m.message]])), m.email);
    return json({ ok: true });
  });
}

const fields = (rows: [string, unknown][]) => rows.filter(([, x]) => x != null && x !== "").map(([k, x]) => `<p style="margin:0 0 6px"><b>${esc(k)}:</b> ${esc(x)}</p>`).join("");
const mail = (title: string, body: string) => `<!doctype html><html lang="en"><body style="margin:0;background:#F1F3F5;font-family:Arial,Helvetica,sans-serif;color:#16181B">
<div style="max-width:620px;margin:0 auto;background:#fff"><div style="background:#16181B;padding:18px 24px;border-bottom:6px solid #FFC20E"><p style="margin:0;font:800 22px Arial,sans-serif;letter-spacing:.06em;color:#fff">YUMAR <span style="color:#FFC20E;font-size:13px;letter-spacing:.08em">TRUCKS &amp; CONSTRUCTION EQUIPMENT</span></p></div>
<div style="padding:24px"><h1 style="font:700 22px Arial,sans-serif;margin:0 0 14px">${esc(title)}</h1>${body}<hr style="border:none;border-top:1px solid #DEE2E6;margin:22px 0">
<p style="font-size:12px;color:#6C757D">${esc(SITE.company)} · ${esc(addressLine())} · ${SITE.phone} · ${SITE.email} · ${SITE.url}</p></div></div></body></html>`;

async function sendEmail(env: Env, to: string, subject: string, htmlBody: string, replyTo?: string) {
  const text = htmlBody.replace(/<(br|\/p|\/tr|\/h1|hr)[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{3,}/g, "\n\n").trim();
  const fm = env.EMAIL_FROM.match(/^(.*?)\s*<([^>]+)>$/);
  const from = fm ? { name: fm[1]!.trim(), email: fm[2]!.trim() } : env.EMAIL_FROM;
  if (!env.EMAIL) { console.warn(`Email not sent (no EMAIL binding): ${subject}`); return false; }
  try { await env.EMAIL.send({ from, to, subject, html: htmlBody, text, ...(replyTo ? { replyTo } : {}) }); return true; }
  catch (e) { console.error(`Email Sending failed: ${(e as Error).message} — ${subject}`); return false; }
}
