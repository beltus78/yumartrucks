// Old WordPress URLs (yumartrucksconstructionequipllc.com and the same paths on this domain) → new pages.
// Never remove an entry: old links and search results still point at them.
import { ITEMS } from "./catalog";
import { GUIDES } from "./guides";

const PAGES: Record<string, string> = {
  "/our-products": "/inventory",
  "/shop": "/inventory",
  "/about": "/about",
  "/contact": "/contact",
  "/service": "/services",
  "/blog": "/guides",
  "/cart": "/quote",
  "/checkout": "/quote",
  "/my-account": "/quote",
  "/sample-page": "/",
  "/home": "/",
};
const CAT: Record<string, string> = {
  "container": "/inventory/shipping-containers",
  "shipping-container": "/inventory/shipping-containers",
  "storage-container": "/inventory/shipping-containers",
  "office-container": "/inventory/shipping-containers",
  "mobile-solar-container": "/item/mobile-solar-container",
  "water-container": "/inventory/water-tanks",
  "water-tanks": "/inventory/water-tanks",
  "tires": "/inventory/truck-tires",
  "truck": "/inventory/trucks-equipment",
  "all-trucks": "/inventory/trucks-equipment",
  "dump-truck": "/inventory/trucks-equipment",
  "dump-truck-all-trucks": "/inventory/trucks-equipment",
  "roll-off": "/inventory/trucks-equipment",
  "roll-off-all-trucks": "/inventory/trucks-equipment",
  "flatbed": "/inventory/trucks-equipment",
  "cab-chassis": "/inventory/trucks-equipment",
  "sleeper": "/inventory/trucks-equipment",
  "trailer-drop-deck": "/inventory/trucks-equipment",
  "day-cab": "/inventory/trucks-equipment",
  "custom-sleeper": "/inventory/trucks-equipment",
};
// Old product slugs (lower-case, percent-encoded as WordPress served them).
const PRODUCT = new Map<string, string>();
for (const i of ITEMS) for (const o of i.old ?? []) PRODUCT.set(o, `/item/${i.slug}`);
for (const g of GUIDES) for (const o of g.old ?? []) PRODUCT.set(o, `/guides/${g.slug}`);
// Products that were dropped (scrap & commodities, company placeholder) — send to the closest live page.
for (const o of ["copper-cathode-scrap-99-99-99-97", "ac-fridge-compressor-scrap", "copper-ingot-export-to-china", "100-pet-preform-scrap", "yellow-brass-honey-scrap", "pure-nickel-ingots-99-99", "virgin-hdpe-granules-recycled-hdpe-granules", "hdpe-milk-bottles-scrap", "yumar-trucks-construction-equipment-l-l-c"]) PRODUCT.set(o, "/inventory");

/** Returns the new path for an old URL path, or null if it isn't an old URL. */
export function oldPath(path: string): string | null {
  const p = path.toLowerCase().replace(/\/+$/, "") || "/";
  if (PAGES[p]) return PAGES[p]!;
  let m;
  if ((m = p.match(/^\/product\/([^/]+)$/))) return PRODUCT.get(m[1]!) ?? PRODUCT.get(encodeURIComponent(decodeSafe(m[1]!)).toLowerCase()) ?? "/inventory";
  if ((m = p.match(/^\/product-category\/(?:[^/]+\/)*([^/]+)$/))) return CAT[m[1]!] ?? "/inventory";
  if ((m = p.match(/^\/product-tag\//))) return "/inventory";
  if ((m = p.match(/^\/([a-z0-9-]+)$/)) && PRODUCT.has(m[1]!) && PRODUCT.get(m[1]!)!.startsWith("/guides/")) return PRODUCT.get(m[1]!)!; // old blog post at the root
  if (/^\/(wp-content|wp-includes|wp-admin|wp-login\.php|feed|xmlrpc\.php|wp-json)(\/|$)/.test(p)) return "/";
  if (/^\/(category|tag|author)\//.test(p)) return "/guides";
  return null;
}
function decodeSafe(s: string) { try { return decodeURIComponent(s); } catch { return s; } }
