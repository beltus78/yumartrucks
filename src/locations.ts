// Areas we serve: /locations, /locations/united-states, /locations/canada, /locations/<region>.
import type { Region } from "./regions/types";
import { US_SOUTH } from "./regions/us-south";
import { US_WEST } from "./regions/us-west";
import { US_MIDWEST } from "./regions/us-midwest";
import { US_NORTHEAST } from "./regions/us-northeast";
import { CANADA } from "./regions/canada";

export type { Region };
export const REGIONS: Region[] = [...US_SOUTH, ...US_WEST, ...US_MIDWEST, ...US_NORTHEAST, ...CANADA];
export const REGION_BY = new Map(REGIONS.map((r) => [r.slug, r]));
export const LOC_UPDATED = "2026-12-10";

export type Country = { slug: string; code: "US" | "CA"; name: string; short: string; img: string; lead: string; body: string; faq: [string, string][] };

/** Canadian sales-tax structure (names only — rates change, so the quote states them). */
export const CA_TAX: Record<string, string> = {
  ON: "HST (harmonized sales tax)", NB: "HST", NL: "HST", NS: "HST", PE: "HST",
  BC: "GST plus BC PST", MB: "GST plus Manitoba RST", SK: "GST plus Saskatchewan PST", QC: "GST plus Quebec QST",
  AB: "GST only (no provincial sales tax)", NT: "GST only", NU: "GST only", YT: "GST only",
};

export const COUNTRIES: Country[] = [
  {
    slug: "united-states", code: "US", name: "United States", short: "USA", img: "x-container-truck",
    lead: "Trucks, trailers, shipping containers, water tanks and truck tires delivered to all 50 states and DC — quoted to your ZIP code before you pay.",
    body: `
Yumar Trucks & Construction Equipment is a Florida company based in Doral, selling to contractors, fleets, owner-operators, farms, municipalities and private buyers in every US state. You choose the equipment, we send a written quote with current photos and the delivered price to your ZIP code, and nothing is charged until you accept it.

## What we sell across the US
- **Trucks & heavy equipment** — new and used Class 8 tractors, dump truck chassis, box trucks and trailers, plus excavators, loaders and other machinery sourced on request. See [trucks & heavy equipment](/inventory/trucks-equipment) and [truck brands](/brands).
- **Shipping containers** — 10 ft to 40 ft high cube, double-door, open-side, reefer, hazmat and office containers. See [shipping containers](/inventory/shipping-containers).
- **Water tanks** — poly, fiberglass and stainless tanks for rainwater, livestock, irrigation, fire reserve and process water. See [water tanks](/inventory/water-tanks).
- **Truck tires** — 11R22.5, 295/75R22.5, 295/80R22.5 and 315/80R22.5 by the set, pallet or trailer load. See [truck tires](/inventory/truck-tires).

## How the US market differs by region
| Region | What drives demand | What buyers order most often |
|---|---|---|
| Southeast | Ports, construction, hurricanes, poultry and timber | Dump chassis, day cabs, storm-proof storage containers, water tanks |
| Texas & southern Plains | Oil and gas, ranching, border freight | Heavy-spec tractors, drop deck trailers, office containers, livestock tanks |
| Midwest | Grain, manufacturing, rail and truck hubs | Grain-truck tires, 40 ft containers, sleepers and day cabs |
| Northeast & Mid-Atlantic | Dense cities, ports, winter roads | Compact containers, box trucks, winter-ready trucks |
| Mountain West | Mining, ranching, long distances, snow | Heavy tractors, chains-ready tires, insulated storage, water tanks |
| West Coast | Ports, agriculture, wildfire, emissions rules | Compliant trucks, reefers, fire-reserve tanks |

## Rules that change from state to state
- **Sales tax, title and registration** depend on the state where the truck or trailer is registered. Your quote states what is included; the rest is handled with your state's motor vehicle agency.
- **Emissions** — California's Truck and Bus Regulation and Clean Truck Check apply to heavy trucks operating there; other states have their own inspection programs. Tell us where the truck will run.
- **Seasonal weight limits** — many northern states post spring "frost laws" on secondary roads, which can affect when a heavy unit can be delivered.
- **Permits** — oversize or overweight loads (wide tanks, machinery on lowboys) need state permits, which our carriers arrange.

## Payment
Bank wire / ACH, Zelle, Chime, Apple Pay or Cash App, against a written invoice from our company email. We don't offer financing or lease-to-own.
`,
    faq: [
      ["Do you deliver to every US state?", "Yes — all 50 states and the District of Columbia. Alaska and Hawaii deliveries usually involve ocean or barge freight, which we quote separately."],
      ["Can I buy if I'm not in Florida?", "Yes. Most of our buyers are out of state. You get a written quote with photos and the delivered price, pay by bank wire / ACH, Zelle, Chime, Apple Pay or Cash App, and we arrange transport to your site."],
      ["Do you handle title and registration?", "We provide the title or manufacturer's certificate and the bill of sale for vehicles and trailers. You register the unit in your state; sales tax and fees are stated in your quote where they apply."],
    ],
  },
  {
    slug: "canada", code: "CA", name: "Canada", short: "Canada", img: "c-40ft-blue",
    lead: "Trucks, trailers, sea cans, water tanks and truck tires delivered to every province and territory — priced in US dollars, quoted to your postal code.",
    body: `
Canadian buyers order from Yumar Trucks & Construction Equipment for the same reasons US buyers do: a written quote with current photos, the delivered price to your postal code, and no payment until you accept. What's different is the border — so here is what to plan for.

## Sea cans, C-cans and shipping containers
In much of Canada a shipping container is called a **sea can** or **C-can**. Same thing: an ISO steel container in 10, 20 or 40 ft lengths, standard or high cube. Canadians buy them for farm and acreage storage, job sites, oil and mining camps, and cold-climate workshops. See [shipping containers](/inventory/shipping-containers) and the [container size guide](/guides/shipping-container-sizes).

## Importing a truck or trailer into Canada
Trucks and trailers bought in the US are imported, not just delivered:
- **Admissibility** — the vehicle must appear on Transport Canada's **Registrar of Imported Vehicles (RIV)** compatibility list, be clear of open recalls and pass an RIV inspection after it arrives. Vehicles built by more than one manufacturer — a vocational truck with a dump or box body, for example — have extra requirements, and modified vehicles may not qualify. Check the exact unit with the RIV before you buy.
- **Customs** — the vehicle is declared to the **Canada Border Services Agency (CBSA)**. Duty depends on where the truck was made; many US-, Canadian- and Mexican-built trucks qualify for duty-free treatment under CUSMA, with proof of origin.
- **Taxes** — GST, or HST in harmonized provinces, is charged at import; some provinces add their own sales tax at registration.
- **Provincial registration and safety** — each province has its own safety inspection and registration process.

Many buyers use a **customs broker** to handle the paperwork. Your quote states exactly what is and isn't included.

## Sales tax by province (structure)
| Province / territory | Federal and provincial sales tax |
|---|---|
| Ontario, New Brunswick, Newfoundland and Labrador, Nova Scotia, Prince Edward Island | HST |
| British Columbia | GST + PST |
| Manitoba | GST + RST |
| Saskatchewan | GST + PST |
| Quebec | GST + QST |
| Alberta, Yukon, Northwest Territories, Nunavut | GST only |

Rates change — confirm current rates with the Canada Revenue Agency or your province.

## Winter and spring
Canadian deliveries are planned around **spring load restrictions** (road bans during thaw), winter road conditions and, in the North, seasonal ice roads and sealift. Tell us your location early if timing matters.

## Payment
Prices are in US dollars. Pay by bank wire / ACH, Zelle, Chime, Apple Pay or Cash App against our written invoice — not every method works from a Canadian bank, so wire is the usual choice. We don't offer financing or lease-to-own.
`,
    faq: [
      ["Do you deliver to all Canadian provinces and territories?", "Yes — all ten provinces and three territories. Remote northern communities may need winter-road, barge or sealift transport, which we quote case by case."],
      ["Are your prices in Canadian dollars?", "No. All prices are in US dollars. Your bank converts the payment when you send the wire."],
      ["Can I import a used US truck into Canada?", "Often yes, if the truck is on Transport Canada's Registrar of Imported Vehicles (RIV) compatibility list, has no open recalls and passes the RIV inspection. Check the specific unit with the RIV before buying; a customs broker can handle the CBSA paperwork, duty and GST/HST."],
    ],
  },
];
export const COUNTRY_BY = new Map(COUNTRIES.map((c) => [c.slug, c]));
