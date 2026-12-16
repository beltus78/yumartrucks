// Uptime monitor for all of Beltus's websites (added Dec 11, 2026 at Beltus's request).
// Runs from this Worker's cron trigger every 5 minutes (wrangler.jsonc → triggers.crons).
// A site is "down" after 2 failed checks in a row (about 10 minutes); one email goes out when it goes down
// and one when it comes back. State and history live in this site's D1 (tables created on first run).
// This file does not touch the Yumar website itself.

export const MONITORED: { name: string; url: string }[] = [
  { name: "Snacks Wholesale Pallets", url: "https://snackswholesalepallets.com/" },
  { name: "Best Liquidation Center", url: "https://bestbuyliquidationpallets.com/" },
  { name: "Auto Global Supply", url: "https://autoglobalsupply.com/" },
  { name: "Liquidation Auction Center", url: "https://liquidationauctioncenter.com/en/" },
  { name: "Tropical Snacks Wholesale (EU)", url: "https://tropicalsnackswholesale.eu/en/" },
  { name: "Snacks Distribution Wholesale (AU)", url: "https://snacksdistributionwholesale.com/" },
  { name: "The Gilded Order", url: "https://thegildedorder.com/" },
  { name: "Aurelium Watches", url: "https://aureliumwatches.com/" },
  { name: "DigiNum", url: "https://diginumsms.com/" },
  { name: "Exotic Fresh Fruits", url: "https://exoticfreshfruitsllc.com/" },
  { name: "Eastern Tires", url: "https://easterntiresco.com/" },
  { name: "Gallium Global", url: "https://galliumglobalbv.com/en/" },
  { name: "Yumar Trucks", url: "https://yumartrucksconstructionequipment.us/" },
  { name: "JIDA Mines", url: "https://jidamines.com/en/" },
];

const FAILS_FOR_DOWN = 2;
const TIMEOUT_MS = 20000;
const UA = "Mozilla/5.0 (compatible; BeltusSiteMonitor/1.0; +https://yumartrucksconstructionequipment.us/)";

type Env = { DB: D1Database; ALERT_EMAIL?: string };
type Send = (to: string, subject: string, html: string) => Promise<boolean>;

async function check(url: string): Promise<{ ok: boolean; detail: string; ms: number }> {
  const t = Date.now();
  try {
    const r = await fetch(url, { headers: { "user-agent": UA, accept: "text/html" }, redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) });
    const body = r.ok ? await r.text() : "";
    const ms = Date.now() - t;
    if (!r.ok) return { ok: false, detail: `HTTP ${r.status}`, ms };
    if (!/<title[\s>]/i.test(body)) return { ok: false, detail: "page loaded but is empty or broken (no <title>)", ms };
    return { ok: true, detail: `HTTP ${r.status}`, ms };
  } catch (e) {
    const ms = Date.now() - t;
    const m = (e as Error).name === "TimeoutError" ? `no response within ${TIMEOUT_MS / 1000} s` : (e as Error).message || "connection failed";
    return { ok: false, detail: m, ms };
  }
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function runMonitor(env: Env, send: Send, selfHost: string): Promise<void> {
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS monitor_state (url TEXT PRIMARY KEY, fails INTEGER NOT NULL DEFAULT 0, down INTEGER NOT NULL DEFAULT 0, down_since TEXT, last_detail TEXT, last_ms INTEGER, checked_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS monitor_events (id INTEGER PRIMARY KEY AUTOINCREMENT, url TEXT NOT NULL, kind TEXT NOT NULL, detail TEXT, at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`),
  ]);
  const now = new Date().toISOString();
  const prev = new Map(((await env.DB.prepare(`SELECT * FROM monitor_state`).all()).results as Record<string, unknown>[]).map((r) => [String(r.url), r]));
  // This Worker can't reliably fetch its own domain; if this code is running, the Yumar Worker is up.
  const results = await Promise.all(MONITORED.map(async (s) => ({ s, r: new URL(s.url).hostname === selfHost ? { ok: true, detail: "self", ms: 0 } : await check(s.url) })));

  const wentDown: string[] = [], cameBack: string[] = [];
  const stmts: D1PreparedStatement[] = [];
  for (const { s, r } of results) {
    const p = prev.get(s.url);
    const wasDown = Number(p?.down ?? 0) === 1;
    const fails = r.ok ? 0 : Number(p?.fails ?? 0) + 1;
    let down = wasDown ? 1 : 0;
    let since = (p?.down_since as string | null) ?? null;
    if (!r.ok && !wasDown && fails >= FAILS_FOR_DOWN) {
      down = 1; since = now;
      wentDown.push(`<li><b>${esc(s.name)}</b> — <a href="${s.url}">${esc(s.url)}</a><br>${esc(r.detail)}</li>`);
      stmts.push(env.DB.prepare(`INSERT INTO monitor_events (url, kind, detail) VALUES (?, 'down', ?)`).bind(s.url, r.detail));
    } else if (r.ok && wasDown) {
      const mins = since ? Math.round((Date.parse(now) - Date.parse(since)) / 60000) : 0;
      down = 0;
      cameBack.push(`<li><b>${esc(s.name)}</b> — back up after about ${mins} minutes</li>`);
      stmts.push(env.DB.prepare(`INSERT INTO monitor_events (url, kind, detail) VALUES (?, 'up', ?)`).bind(s.url, `${mins} min`));
      since = null;
    }
    stmts.push(env.DB.prepare(`INSERT INTO monitor_state (url, fails, down, down_since, last_detail, last_ms, checked_at) VALUES (?,?,?,?,?,?,?)
      ON CONFLICT(url) DO UPDATE SET fails=excluded.fails, down=excluded.down, down_since=excluded.down_since, last_detail=excluded.last_detail, last_ms=excluded.last_ms, checked_at=excluded.checked_at`)
      .bind(s.url, fails, down, since, r.detail, r.ms, now));
  }
  if (stmts.length) await env.DB.batch(stmts);

  const to = env.ALERT_EMAIL;
  if (!to || (!wentDown.length && !cameBack.length)) return;
  const subject = wentDown.length
    ? `⚠️ Site down: ${results.filter(({ s }) => wentDown.some((x) => x.includes(esc(s.url)))).map(({ s }) => s.name).join(", ")}`
    : `✅ Site back up: ${cameBack.length} site${cameBack.length > 1 ? "s" : ""}`;
  const html = `<div style="font:15px/1.5 Arial,sans-serif;max-width:600px">
${wentDown.length ? `<h2 style="margin:0 0 8px">Down (failed 2 checks in a row, ~10 minutes)</h2><ul>${wentDown.join("")}</ul><p>Open the link to confirm. If it's down for you too, check the Worker in Cloudflare (Workers &amp; Pages → the site → Deployments / Logs).</p>` : ""}
${cameBack.length ? `<h2 style="margin:16px 0 8px">Back up</h2><ul>${cameBack.join("")}</ul>` : ""}
<p style="color:#6C757D;font-size:12px">Uptime monitor · checks all 13 sites every 5 minutes · runs in the Yumar Trucks Worker (src/monitor.ts)</p></div>`;
  await send(to, subject, html);
}
