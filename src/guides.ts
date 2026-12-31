// Buying guides — served at /guides/<slug>.
// FORMAT for new guides (SEO task): append an object to GUIDES with a unique kebab-case slug,
// title ≤ 65 chars, description 110–160 chars, published "YYYY-MM-DD", img = a file name in public/img (no extension),
// body in mini-markdown: "## " / "### " headings, "- " lists, **bold**, [text](/internal-link), simple | tables |. American English.
// Link real pages only: /inventory, /inventory/<cat>, /item/<slug>, /quote, /how-to-buy, /delivery, /services, /faq, /about, /contact, /guides/<slug>.
// Never: invented prices or statistics, delivery-time promises, financing offers, legal or tax advice stated as fact.

export type Guide = { slug: string; title: string; description: string; seoTitle?: string; seoDesc?: string; published: string; updated?: string; img: string; body: string; old?: string[] };

const BASE: Guide[] = [
  {
    slug: "shipping-container-sizes",
    title: "Shipping Container Sizes: 10ft vs 20ft vs 40ft High Cube",
    description: "Compare 10 ft, 20 ft, 40 ft and high cube shipping containers: outside and inside dimensions, volume, door openings and which size fits your job.",
    published: "2026-12-09",
    img: "c-40ft-blue",
    body: `
Picking the right container size saves money twice: you don't pay for space you won't use, and you don't need a second unit six months later. Here is how the standard sizes compare.

## The standard sizes at a glance
| Size | Outside (L × W × H) | Inside volume (approx.) | Best for |
|---|---|---|---|
| 10 ft | 10' × 8' × 8'6" | ≈560 cu ft | Driveways, small yards, tool storage |
| 20 ft standard | 20' × 8' × 8'6" | ≈1,170 cu ft | Job sites, farms, moving, retail stock |
| 20 ft high cube | 20' × 8' × 9'6" | ≈1,300 cu ft | Tall racking, small offices |
| 40 ft standard | 40' × 8' × 8'6" | ≈2,390 cu ft | Large storage, vehicles, machinery |
| 40 ft high cube | 40' × 8' × 9'6" | ≈2,700 cu ft | Bulky stock, conversions, homes |

Inside dimensions vary a little by manufacturer, so always check the spec of the exact unit in your quote.

## Standard or high cube?
A **high cube** is one foot taller than a standard container. That extra foot matters when you stack pallets, install shelving, or convert the box into an office, workshop or living space where you'll add insulation and a ceiling. For plain ground-level storage, a standard height is usually enough.

## 20 ft or 40 ft?
A 40 ft gives you twice the floor space of a 20 ft, and the price per square foot is usually lower. But it needs about 100 ft of straight access for delivery and a bigger level pad. If the site is tight, two 20 ft containers can be easier to place than one 40 ft.

## Special containers
- **Double-door (tunnel)** — doors at both ends, so you can reach anything without unloading the front. See the [40 ft double-door container](/item/40ft-double-door-container).
- **Open side** — the whole long side opens for forklift loading or a pop-up shop. See the [open-side container](/item/open-side-shipping-container).
- **Refrigerated (reefer)** — a walk-in cooler or freezer with its own refrigeration unit. See the [20 ft reefer](/item/20ft-refrigerated-container).
- **Office and combo units** — insulated, wired, with a door and window. See the [mobile office container](/item/20ft-mobile-office-container-trailer).

## Planning delivery
Containers are usually delivered on a tilt-bed truck that slides the box off at the spot you choose. Plan for:
- A **level, firm base** — gravel, concrete pad, railroad ties or blocks at the corners.
- **Clear access** for the truck: roughly 12 ft wide, 14 ft high and a straight run about twice the container length.
- Which way you want the **doors to face**.

Tell us your ZIP or postal code on the [quote form](/quote) and we include delivery in your price. See [delivery](/delivery) for how it works.
`,
  },
  {
    slug: "truck-tire-sizes-explained",
    title: "Truck Tire Sizes Explained: 11R22.5, 295/75R22.5, 315/80R22.5",
    description: "How to read commercial truck tire sizes, the difference between 11R22.5 and 295/75R22.5, and which 22.5-inch sizes fit steer, drive and trailer axles.",
    published: "2026-12-09",
    img: "x-tread-stack",
    old: ["dot-truck-tire-sizes-explained", "22-5-truck-tire-sizes-explained", "tbr-tire-sizes-for-commercial-trucks", "heavy-duty-tbr-tire-size-guide", "semi-trailer-tire-sizes-explained"],
    body: `
Commercial truck tire sizes look like a code, but every number tells you something useful. Once you can read them you'll order the right tire the first time.

## Metric sizes: 295/75R22.5
- **295** — section width in millimeters.
- **75** — aspect ratio: the sidewall is 75% as tall as the tire is wide.
- **R** — radial construction (TBR = truck and bus radial).
- **22.5** — rim diameter in inches. 22.5" and 24.5" are tubeless heavy-truck rims; 17.5" and 19.5" are medium-duty.

## Inch sizes: 11R22.5
Older "inch" sizes skip the aspect ratio. **11R22.5** means about 11 inches wide, radial, on a 22.5-inch rim. Its sidewall is taller than a 295/75R22.5.

## 11R22.5 vs 295/75R22.5
Both fit the same 22.5 × 8.25 rim and are close in width, but 11R22.5 is slightly taller. Many fleets run either size on the same tractor — but **never mix them on one axle or in a dual pair**. Different diameters make the tires fight each other and wear fast.

## Common 22.5-inch sizes and where they go
| Size | Typical use |
|---|---|
| 11R22.5 | Steer, drive and trailer on Class 8 and vocational trucks |
| 295/75R22.5 | Long-haul and regional steer, drive and trailer |
| 295/80R22.5 | Heavier regional work, buses, mixed service |
| 315/80R22.5 | Heavy steer axles, dump trucks, mixers |
| 275/70R22.5 / 255/70R22.5 | Lower-profile sizes for lighter trucks and car haulers |
| 385/65R22.5 / 425/65R22.5 | Wide-base steer and heavy-haul super singles |

## Steer, drive or trailer?
- **Steer** tires have straight ribs for precise handling and even wear.
- **Drive** tires have deep lugs for traction under torque.
- **Trailer** tires are built to resist scrub on tandem axles.
- **All-position** tires work anywhere and suit mixed fleets and vocational trucks.

## The DOT code
Every tire sold for US highway use carries a **DOT** marking followed by the Tire Identification Number. The last four digits are the build date — for example 4025 means week 40 of 2025.

## Ordering
Tell us the size, axle position, load range (G = 14 ply, H = 16 ply) and quantity on the [quote form](/quote). We quote by the set, the pallet or the trailer load. Browse [truck tires](/inventory/truck-tires).
`,
  },
  {
    slug: "dump-truck-chassis-buying-guide",
    title: "Buying a Dump Truck Chassis: Single Axle vs Tandem",
    description: "What to check when buying a new or used dump truck cab and chassis: GVWR class, axle ratings, engine, transmission, wheelbase and body fit.",
    published: "2026-12-09",
    img: "x-dump-tipping",
    body: `
A dump truck is two purchases in one: the **cab and chassis** and the **dump body** mounted on it. Getting the chassis spec right decides how much you can legally haul and how long the truck lasts.

## Single axle or tandem?
| | Single axle (e.g. Class 7) | Tandem axle (Class 8) |
|---|---|---|
| Typical rear rating | ≈21,000–23,000 lb | ≈40,000–46,000 lb |
| Best for | Landscaping, municipal, small contractors | Aggregate, asphalt, demolition, heavy haul |
| Maneuverability | Tighter turns, easier in town | Needs more room |
| Licensing | Check your state's CDL rules | CDL required |

Our [2026 Kenworth T380](/item/2026-kenworth-t380-dump-chassis) is a single-axle chassis; the [2026 Kenworth T480](/item/2026-kenworth-t480-dump-chassis) is a heavy tandem spec with a 20,000 lb front axle.

## Specs that matter
- **Front axle rating** — heavy bodies and plows need a stronger steer axle. A 20,000 lb front axle is a heavy-duty spec.
- **Rear axle rating and suspension** — Hendrickson HAULMAAX and similar rubber suspensions are popular for off-road dump work.
- **Engine and torque** — torque gets a loaded truck moving on grades and soft ground.
- **Transmission** — an Allison automatic is easier for new drivers and reduces clutch wear in stop-start work.
- **Wheelbase** — decides the body length you can fit. Check it against the body maker's chart before you buy.
- **Tires** — wide 425/65R22.5 steer tires spread the load on soft ground.

## New or used?
A new chassis gives you warranty and a clean history. A used truck costs less up front — ask for maintenance records, photos of the frame and suspension and a walk-around video before you commit.

## Next step
Send the body length you want and your state or province on the [quote form](/quote). Browse [trucks & heavy equipment](/inventory/trucks-equipment).
`,
  },
  {
    slug: "choosing-a-water-storage-tank",
    title: "How to Choose a Water Storage Tank: Poly, FRP or Steel",
    description: "Poly, rotomolded, fiberglass or stainless steel? How to pick the right water storage tank material, size and base for farms, sites and plants.",
    published: "2026-12-09",
    img: "t-10000-yard",
    body: `
The right tank depends on three things: **what you're storing, how much, and where the tank will sit.**

## Materials compared
| Material | Strengths | Watch out for | Typical use |
|---|---|---|---|
| Polyethylene (poly / rotomolded) | Light, rust-free, seamless, low cost | Needs UV-stabilized resin outdoors | Rainwater, irrigation, livestock, site water |
| PVC / plastic reservoir | Corrosion-resistant | Size limits | Water treatment, dosing |
| Fiberglass (FRP) | Strong, chemical-resistant | Higher cost | Acids, brine, process liquids |
| Stainless steel | Durable, hygienic, handles heat | Highest cost | Hot / chilled water, food and process plants |

## How big?
Work out your daily use and how many days of storage you want. For rainwater, multiply roof area (sq ft) by rainfall (inches) by 0.62 to get gallons collected per rain event. A **10,000-liter tank** holds about 2,640 US gallons — see our [10,000-liter tank](/item/10000-liter-water-tank).

## The base
A full tank is very heavy — water weighs about 8.34 lb per gallon. Set tanks on a **level, compacted base** (crushed stone or concrete) larger than the tank footprint. Never place a tank on uneven ground or loose fill.

## Chemicals
For anything other than water, tell us the chemical, concentration and temperature. The tank material and wall thickness depend on them — see the [chemical-resistant tank](/item/chemical-resistant-tank).

## Get a quote
Send the capacity, liquid and delivery location on the [quote form](/quote). Browse [water tanks](/inventory/water-tanks).
`,
  },
  {
    slug: "heavy-equipment-buying-guide",
    title: "Heavy Equipment Buying Guide: Trucks, Containers & Machinery",
    description: "A practical checklist for buying trucks, trailers, shipping containers, tanks and construction machinery: what to ask, what to inspect and how to pay safely.",
    published: "2026-12-09",
    img: "x-excavator",
    old: ["maximize-your-construction-projects-with-yumar-trucks-equipment-financing-and-support"],
    body: `
Whether you're buying one dump truck or equipping a whole site, the same checklist keeps you out of trouble.

## 1. Define the job first
Write down what the equipment must do: loads, distances, ground conditions, how many hours a week. A spec sheet only makes sense against a real job.

## 2. The main equipment types
- **Trucks** — day cabs for regional freight, sleepers for long haul, dump trucks for aggregate and construction, box trucks for delivery. See [trucks & heavy equipment](/inventory/trucks-equipment).
- **Trailers** — flatbed, drop-deck (step-deck) and lowboy for machinery; dry vans and reefers for freight.
- **Machinery** — excavators, wheel loaders, dozers, backhoes, skid steers, graders and compactors. We source these on request.
- **Shipping containers** — storage, offices, reefers and conversions. See [shipping containers](/inventory/shipping-containers).
- **Tanks** — water and chemical storage. See [water tanks](/inventory/water-tanks).
- **Tires** — steer, drive and trailer radials. See [truck tires](/inventory/truck-tires).

## 3. Ask for the right information
- Year, make, model and hours or mileage.
- Photos and a walk-around video of the actual unit.
- Maintenance records for used equipment.
- What's included: attachments, spare keys, manuals.
- The delivery price to your location.

## 4. Inspect or verify
For used machines, check for leaks, frame cracks, worn pins and bushings, tire or track wear and smoke on startup. For containers, look for rust holes, door seals and a straight frame.

## 5. Pay safely
Only pay to payment details that come in a written invoice from the seller's official email address. Be careful of anyone who changes payment details by phone or message. Read [how to buy](/how-to-buy).

## 6. Plan delivery
Confirm access for the delivery truck, a level spot to unload and who will be on site. See [delivery](/delivery).

Ready? Send your list on the [quote form](/quote).
`,
  },
  {
    slug: "refrigerated-container-guide",
    title: "Refrigerated Containers (Reefers): Buying Guide for On-Site Cold Storage",
    description: "How reefer containers work, 20 ft vs 40 ft capacity, power requirements, temperature ranges and what to check before you buy one for cold storage.",
    published: "2026-12-09",
    img: "c-reefer-40",
    body: `
A refrigerated container ("reefer") is a walk-in cooler or freezer you can place anywhere with power. Restaurants, farms, food distributors, event organizers and pharmacies use them for extra cold storage.

## How a reefer works
The walls are insulated with polyurethane foam, the interior is usually stainless or aluminum for easy cleaning, and a refrigeration unit at one end blows chilled air through a T-floor so it circulates around the load.

## 20 ft or 40 ft?
| | 20 ft reefer | 40 ft high cube reefer |
|---|---|---|
| Typical internal volume | ≈28 m³ (≈1,000 cu ft) | ≈67 m³ (≈2,370 cu ft) |
| Footprint | One parking space | Two parking spaces |
| Good for | Restaurants, shops, events | Distributors, farms, large kitchens |

See our [20 ft reefer](/item/20ft-refrigerated-container) and [40 ft reefer](/item/40ft-reefer-container).

## Power
Most reefers run on **380–460 V three-phase** power. If your site only has single-phase, you'll need a converter or a generator — ask us before you order.

## Temperature range
Typical units hold anywhere from about −30°C to +30°C (−22°F to 86°F). Tell us the temperature you need: chilled produce, frozen food and pharmaceuticals all have different set points.

## What to check on a used reefer
- Pre-trip inspection (PTI) report on the refrigeration unit.
- Door gaskets and locking bars.
- Floor condition and drain plugs.
- Dents in wall panels (they can damage the insulation).

Request a price on the [quote form](/quote).
`,
  },
];

import { MORE_GUIDES } from "./guides-more";
export const GUIDES: Guide[] = [...BASE, ...MORE_GUIDES];
