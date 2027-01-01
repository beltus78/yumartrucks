// Inventory. Slugs are permanent URLs (/inventory/<cat>, /item/<slug>) — never rename one;
// add a redirect in src/redirects.ts if one must change.
// Prices are the owner's. Never invent a price: leave `price` out and the item shows "Price on request".
// The 17 listings added 2026-12-30 have prices the owner asked for, set from US market prices (sources in seo/log.md).
// Truck listings never carry a dealer name, VIN or stock number (owner's rule, Dec 9, 2026).

export const img = (name: string) => `/img/${name}.webp`;

export type Cat = { slug: string; name: string; short: string; line: string; title: string; h1: string; intro: string; img: string; body: string; unit: string; extra?: string /* mini-markdown shown under the listings */ };
export const CATS: Cat[] = [
  {
    slug: "trucks-equipment", line: "Kenworth trucks, dump chassis & trailers", name: "Trucks & heavy equipment", short: "Trucks", img: "x-dump-truck", unit: "unit",
    title: "Commercial Trucks & Heavy Equipment for Sale — USA & Canada",
    h1: "Trucks & heavy equipment",
    intro: "Class 6–8 Kenworth day cabs, dump trucks, box trucks, custom sleepers and trailers — plus track loaders, mini excavators, dump trailers and dozers sourced to order.",
    body: "Units on our lot are listed with their real build: engine, horsepower, transmission, axle ratings, wheelbase and tires. Sourced-to-order listings (Peterbilt, Mack, Freightliner, Western Star, International, machinery and some trailers) show the model's typical specs. Pick a truck, send a quote request, and we confirm availability, condition photos and delivery to your yard in the US or Canada before you pay anything.",
  },
  {
    slug: "shipping-containers", line: "10–40 ft, reefers, offices & hazmat", name: "Shipping containers", short: "Containers", img: "c-40ft-blue", unit: "container",
    title: "Shipping Containers for Sale — 10ft, 20ft & 40ft, Reefer, Office",
    h1: "Shipping containers",
    intro: "10, 20 and 40 ft storage containers, high cubes, double-door and open-side units, refrigerated containers, hazmat storage and mobile offices.",
    body: "Containers for job-site storage, farms, warehouses, retail back-stock and conversions. Prices are shown per container; delivery by tilt-bed or flatbed truck to your site is quoted separately for your ZIP or postal code.",
  },
  {
    slug: "water-tanks", line: "Poly, fiberglass & stainless tanks", name: "Water tanks", short: "Tanks", img: "t-10000-yard", unit: "tank",
    title: "Water Storage Tanks — Poly, Fiberglass & Stainless Steel",
    h1: "Water storage tanks",
    intro: "Vertical poly water tanks from 500 to 10,000 gallons, transport water tanks for trucks and trailers, plus fiberglass, chemical and stainless tanks.",
    body: "Tanks for rainwater collection, irrigation, livestock, fire reserve, construction water and process water. Tell us the capacity, the liquid you're storing and where the tank will sit — we confirm the right material and fittings before you order.",
    extra: `
## Water tank sizes in gallons
Most US and Canadian buyers think in US gallons, while some tanks are sold in liters. One US gallon is about 3.785 liters, so a 10,000-liter tank holds about 2,640 gallons. Here is how our listings compare.

| Tank | US gallons | Liters | Typical size |
|---|---|---|---|
| [500-gallon vertical water tank](/item/500-gallon-water-tank) | 500 | ≈1,890 | About 48 in wide × 73 in tall |
| [1,000-gallon vertical water tank](/item/1000-gallon-water-tank) | 1,000 | ≈3,790 | About 64 in wide × 80 in tall |
| [1,500-gallon vertical water tank](/item/1500-gallon-water-tank) | 1,500 | ≈5,680 | About 93 in wide × 60 in tall |
| [2,500-gallon vertical water tank](/item/2500-gallon-water-tank) | 2,500 | ≈9,460 | About 95 in wide × 90 in tall |
| [10,000-liter vertical water tank](/item/10000-liter-water-tank) | ≈2,640 | 10,000 | Vertical poly, top manway, bottom outlet |
| [3,000-gallon vertical water tank](/item/3000-gallon-water-tank) | 3,000 | ≈11,360 | About 95 in wide × 109 in tall |
| [5,000-gallon vertical water tank](/item/5000-gallon-water-tank) | 5,000 | ≈18,930 | About 102 in wide × 152–158 in tall |
| [5,500-gallon vertical water tank](/item/5500-gallon-water-tank) | 5,500 | ≈20,800 | About 102 in wide × 160–166 in tall |
| [10,000-gallon vertical water tank](/item/10000-gallon-water-tank) | 10,000 | ≈37,850 | About 140 in wide × 160 in tall |
| [525-gallon leg tank](/item/525-gallon-water-transport-tank) | 525 | ≈1,990 | About 71 in long × 49 in wide |
| [1,025-gallon leg tank](/item/1025-gallon-water-transport-tank) | 1,025 | ≈3,880 | About 139 in long × 49 in wide |
| [Water transport (leg) tank](/item/water-transport-tank) | Sized to your truck or trailer | — | Horizontal, baffled on larger sizes |
| [Rotomolded collection tank](/item/rotomolded-water-collection-tank) | Range of sizes | — | One-piece poly |

Exact dimensions vary by manufacturer, so your quote confirms the tank, its fittings and delivery. Water weighs about 8.34 lb per gallon — a full 5,500-gallon tank weighs over 45,000 lb, so it needs a level, compacted pad larger than the tank.

## Transport water tanks for trucks and trailers
Hauling water to livestock, crops, job sites or dust control? A [water transport tank](/item/water-transport-tank) (leg tank) sits on a pickup bed, trailer or flatbed. The common sizes are [525 gallons](/item/525-gallon-water-transport-tank) and [1,025 gallons](/item/1025-gallon-water-transport-tank). Size it against your vehicle's GVWR and axle ratings first.

Read our [5,500 and 10,000 gallon tank guide](/guides/5500-10000-gallon-water-tank-guide) or [request a quote](/quote) with the capacity, use and your ZIP or postal code.`,
  },
  {
    slug: "truck-tires", line: "11R22.5 · 295/75 · 11R24.5 · 19.5", name: "Truck tires", short: "Tires", img: "x-truck-tires-stacked", unit: "tire",
    title: "Commercial Truck Tires — 11R22.5, 295/75R22.5, 11R24.5, 19.5",
    h1: "Commercial truck tires",
    intro: "Steer, drive and trailer radial tires in the 22.5, 24.5 and 19.5-inch sizes fleets run most — by the set, the pallet or the trailer load.",
    body: "Tell us the size, axle position, load range and quantity. We quote new DOT-marked tires for US and Canadian roads, by the set or in bulk for fleets and tire shops.",
  },
];
export const CAT_BY = new Map(CATS.map((c) => [c.slug, c]));

export type Art = "daycab" | "dump" | "box" | "sleeper" | "trailer" | "lowboy" | "tank" | "excavator" | "dozer" | "backhoe" | "skidsteer" | "loader" | "vtank" | "trackloader" | "dumptrailer" | "dryvan";
export type Item = {
  slug: string; name: string; cat: string; cond: string;
  price?: number; // USD — leave out when the owner hasn't set one
  img?: string[]; // file names in public/img (no extension); trucks use `art` instead
  art?: Art; color?: string;
  tag?: string; // short label on the card
  blurb: string; // one sentence for cards
  about: string; // mini-markdown for the item page
  key: [string, string][]; // 3 headline figures for the card / hero strip
  specs: [string, string][];
  old?: string[]; // old WordPress product slugs that redirect here
  // Sourced-to-order listings (no specific unit on the lot): specs are typical/model-level, never a unit's year,
  // mileage or VIN. Quote only. A price only when the owner asked for one, always with a `priceNote`.
  sourced?: boolean;
  seoTitle?: string; // ≤ 65 chars; defaults to the name (+ price)
  seoDesc?: string; // 140–160 chars; defaults to name + blurb
  priceNote?: string; // what the price covers — shown under it
  added?: string; // YYYY-MM-DD, sitemap lastmod for listings added after launch
  updated?: string; // YYYY-MM-DD, sitemap lastmod when an existing listing page is changed
};

const I = (i: Item) => i;

export const ITEMS: Item[] = [
  // ---------------- trucks & equipment ----------------
  I({
    slug: "2026-kenworth-t680-day-cab", name: "2026 Kenworth T680 Day Cab", cat: "trucks-equipment", cond: "New", price: 156800, art: "daycab", color: "#E9ECEF", tag: "Class 8",
    blurb: "Class 8 tandem-axle day cab with a 455 hp PACCAR MX-13 and 12-speed automated transmission.",
    key: [["455", "hp"], ["1,650", "lb-ft"], ["40K", "lb rear"]],
    about: `A new **Kenworth T680 day cab** built for regional haul and local delivery: PACCAR MX-13 diesel, PACCAR TX-12 automated manual, a 3.08 ratio for highway fuel economy and Kenworth AG400L air suspension on 40,000 lb rears.

The 190-inch wheelbase keeps it maneuverable around yards and docks, and the Vantage interior trim is comfortable for full shifts. A strong fit for regional freight, bulk hauling and fleet replacement.`,
    specs: [["Year", "2026"], ["Make / model", "Kenworth T680"], ["Condition", "New"], ["Body", "Day cab, tandem axle"], ["GVWR class", "Class 8"], ["Color", "White"], ["Odometer", "574 mi"], ["Engine", "PACCAR MX-13 diesel"], ["Horsepower", "455 hp"], ["Torque", "1,650 lb-ft"], ["Transmission", "PACCAR TX-12, 12-speed automated manual"], ["Rear ratio", "3.08"], ["Front axle", "Meritor MFS13 Plus, 13,200 lb"], ["Rear axles", "Meritor MT40-14X3, 40,000 lb"], ["Rear suspension", "Kenworth AG400L 40K"], ["Wheelbase", "190 in"], ["Fuel tanks", "75 / 90 gal"], ["Tires", "Goodyear Fuel Max 295/75R22.5"], ["Interior", "Vantage trim"]],
    old: ["2026-kenworth-t680-22"],
  }),
  I({
    slug: "2026-kenworth-t880-day-cab", name: "2026 Kenworth T880 Day Cab", cat: "trucks-equipment", cond: "New", price: 186900, art: "daycab", color: "#F1F3F5", tag: "Heavy haul",
    blurb: "Vocational Class 8 day cab on 46,000 lb rears with a 455 hp MX-13 and 12-speed automated transmission.",
    key: [["455", "hp"], ["46K", "lb rear"], ["120", "gal fuel"]],
    about: `The **Kenworth T880** is Kenworth's vocational workhorse. This day cab is spec'd for heavy work: 14,600 lb front axle on 315/80R22.5 steer tires, Meritor RT46-160 rears rated at 46,000 lb and Kenworth AG460 air suspension.

A PACCAR MX-13 with 1,650 lb-ft and the TX-12 automated manual make it easy to drive loaded. Good for heavy haul, lowboy, aggregate and equipment-moving work.`,
    specs: [["Year", "2026"], ["Make / model", "Kenworth T880"], ["Condition", "New"], ["Body", "Day cab, tandem axle"], ["GVWR class", "Class 8"], ["Color", "White"], ["Odometer", "201 mi"], ["Engine", "PACCAR MX-13 diesel"], ["Horsepower", "455 hp"], ["Torque", "1,650 lb-ft"], ["Transmission", "PACCAR TX-12, 12-speed automated manual"], ["Rear ratio", "3.07"], ["Front axle", "Meritor MFS14 Plus, 14,600 lb"], ["Rear axles", "Meritor RT46-160, 46,000 lb"], ["Rear suspension", "Kenworth AG460 46K"], ["Wheelbase", "200 in"], ["Fuel", "120 gal"], ["Tires", "Michelin X Line Energy 315/80R22.5 steer, 11R22.5 drive"], ["Interior", "Vantage trim"]],
    old: ["2026-kenworth-w990-186900-00"],
  }),
  I({
    slug: "2025-kenworth-w900-custom-sleeper", name: "2025 Kenworth W900 Custom Sleeper", cat: "trucks-equipment", cond: "New", price: 397653, art: "sleeper", color: "#F8F9FA", tag: "Owner-operator",
    blurb: "Long-hood W900 with a 525 hp Cummins X15, 18-speed Eaton manual and a 156-inch ARI custom sleeper.",
    key: [["525", "hp"], ["1,850", "lb-ft"], ["156\"", "sleeper"]],
    about: `The classic long-hood **Kenworth W900** with a **156-inch ARI custom sleeper** — built for owner-operators who live on the road. Power comes from a Cummins X15 at 525 hp and 1,850 lb-ft through an Eaton 18-speed manual.

Diamond VIT interior, dual 150-gallon tanks and a 346-inch wheelbase. Michelin X Line Energy Z 315/80R22.5 steers and 275/80R22.5 drives.`,
    specs: [["Year", "2025"], ["Make / model", "Kenworth W900"], ["Condition", "New"], ["Body", "Custom sleeper, tandem axle"], ["Sleeper", "156 in ARI custom sleeper"], ["GVWR class", "Class 8"], ["Color", "White"], ["Odometer", "227 mi"], ["Engine", "Cummins X15 diesel"], ["Horsepower", "525 hp"], ["Torque", "1,850 lb-ft"], ["Transmission", "Eaton RTLO18918B, 18-speed manual"], ["Rear ratio", "3.25"], ["Front axle", "Dana Spicer E-1462W, 14,600 lb"], ["Rear axles", "Dana Spicer DSP40P, 40,000 lb"], ["Rear suspension", "Kenworth AG400 40K"], ["Wheelbase", "346 in"], ["Fuel", "150 / 150 gal"], ["Tires", "Michelin 315/80R22.5 steer, 275/80R22.5 drive"], ["Interior", "Diamond VIT"]],
    old: ["2025-kenworth-w900"],
  }),
  I({
    slug: "2026-kenworth-t480-dump-chassis", name: "2026 Kenworth T480 Dump Truck Chassis", cat: "trucks-equipment", cond: "New", price: 224900, art: "dump", color: "#C1121F", tag: "Dump",
    blurb: "Cab & chassis for a dump body: 370 hp PACCAR PX-9, Allison 3000 RDS, 20,000 lb front axle and 46,000 lb rears.",
    key: [["370", "hp"], ["20K", "lb front"], ["46K", "lb rear"]],
    about: `A new **Kenworth T480** cab & chassis spec'd for a heavy dump body. The 20,000 lb Meritor MFS20 front axle runs 425/65R22.5 super-single steers, and Hendrickson HAULMAAX EX 460 suspension carries the 46,000 lb Meritor rears.

PACCAR PX-9 power (370 hp, 1,250 lb-ft) through an Allison 3000 RDS automatic makes it easy for any operator. Viper Red, 203-inch wheelbase, 80-gallon tank. Body upfit can be discussed with your quote.`,
    specs: [["Year", "2026"], ["Make / model", "Kenworth T480"], ["Condition", "New"], ["Body", "Cab & chassis — dump truck spec"], ["Color", "Viper Red"], ["Engine", "PACCAR PX-9 diesel"], ["Horsepower", "370 hp"], ["Torque", "1,250 lb-ft"], ["Transmission", "Allison 3000 RDS, 6-speed automatic"], ["Rear ratio", "5.38"], ["Front axle", "Meritor MFS20, 20,000 lb"], ["Rear axles", "Meritor RT46-164PEH, 46,000 lb"], ["Rear suspension", "Hendrickson HAULMAAX EX (HMX) 460"], ["Wheelbase", "203 in"], ["Fuel", "80 gal"], ["Tires", "Michelin XZE 425/65R22.5 steer, X Works D 11R22.5 drive"]],
    old: ["2026-kenworth-t480-12"],
  }),
  I({
    slug: "2026-kenworth-t380-dump-chassis", name: "2026 Kenworth T380 Dump Truck Chassis", cat: "trucks-equipment", cond: "New", price: 119900, art: "dump", color: "#C1121F", tag: "Dump",
    blurb: "Class 7 single-axle cab & chassis for a dump body: 360 hp PX-9, Allison automatic, 21,000 lb rear.",
    key: [["360", "hp"], ["1,150", "lb-ft"], ["Class 7", "GVWR"]],
    about: `A new **Kenworth T380** single-axle cab & chassis, ready for a dump body. The PACCAR PX-9 (360 hp, 1,150 lb-ft) drives through an Allison 3000 RDS automatic to a Meritor RS23-160 rear rated at 21,000 lb on Reyco 79KB taperleaf suspension.

A compact 176-inch wheelbase suits municipal work, landscaping, small contractors and local aggregate delivery. Viper Red with Goodyear 11R22.5 tires.`,
    specs: [["Year", "2026"], ["Make / model", "Kenworth T380"], ["Condition", "New"], ["Body", "Cab & chassis — dump truck spec"], ["GVWR class", "Class 7"], ["Color", "Viper Red"], ["Odometer", "10 mi"], ["Engine", "PACCAR PX-9 diesel"], ["Horsepower", "360 hp"], ["Torque", "1,150 lb-ft"], ["Transmission", "Allison 3000 RDS, 6-speed automatic"], ["Rear ratio", "5.38"], ["Front axle", "Hendrickson Steertek NXT, rated 12,000 lb"], ["Rear axle", "Meritor RS23-160, 21,000 lb"], ["Rear suspension", "Reyco 79KB taperleaf 23K"], ["Wheelbase", "176 in"], ["Fuel", "60 gal"], ["Tires", "Goodyear 11R22.5 steer and drive"]],
    old: ["2026-kenworth-t380"],
  }),
  I({
    slug: "2026-kenworth-k270e-electric-box-truck", name: "2026 Kenworth K270E Electric Box Truck", cat: "trucks-equipment", cond: "New", price: 309900, art: "box", color: "#F8F9FA", tag: "Electric",
    blurb: "Battery-electric Class 6 box truck with a Dana TM4 154 kW motor, aluminum box and roll-up rear door.",
    key: [["154", "kW motor"], ["Class 6", "GVWR"], ["0", "diesel"]],
    about: `The **Kenworth K270E** is a zero-emission Class 6 cab-over for city delivery. This unit has a Dana TM4 electric drive (154 kW), an aluminum-roof box body with a roll-up rear door, Hendrickson HAS210 air suspension and a 218-inch wheelbase.

Quiet, no diesel, low maintenance — a fit for last-mile delivery, food distribution and fleets working toward emission targets. Charging requirements and incentive eligibility depend on your state or province; ask us when you request your quote.`,
    specs: [["Year", "2026"], ["Make / model", "Kenworth K270E"], ["Condition", "New"], ["Body", "Cab-over box truck, aluminum roof, rear roll-up door"], ["GVWR class", "Class 6"], ["Color", "Ice White"], ["Odometer", "17 mi"], ["Drive", "Dana TM4 electric motor, 154 kW"], ["Fuel", "Battery electric"], ["Rear ratio", "5.57"], ["Front axle", "Dana Spicer E-1202IR, 12,000 lb"], ["Rear axle", "Dana Spicer P22060S, rated 16,000 lb"], ["Rear suspension", "Hendrickson HAS210 21K"], ["Wheelbase", "218 in"], ["Tires", "295/75R22.5 steer, 11R22.5 drive"]],
    old: ["2026-kenworth-k270e-2"],
  }),
  I({
    slug: "2019-kenworth-t370-box-truck", name: "2019 Kenworth T370 Box Truck", cat: "trucks-equipment", cond: "Used", price: 34900, art: "box", color: "#F8F9FA", tag: "Used",
    blurb: "Used Class 7 box truck with a 260 hp PACCAR PX-9, Allison automatic and a 272-inch wheelbase.",
    key: [["260", "hp"], ["272\"", "wheelbase"], ["Class 7", "GVWR"]],
    about: `A used **Kenworth T370** box truck — an affordable Class 7 for moving, furniture, appliance and general freight work. PACCAR PX-9 (260 hp, 720 lb-ft) with an Allison 3000 RDS 6-speed automatic, a 100-gallon tank and Kenworth AG210L air suspension.

Odometer about 261,300 miles. Ask for current photos, maintenance records and a walk-around video with your quote.`,
    specs: [["Year", "2019"], ["Make / model", "Kenworth T370"], ["Condition", "Used"], ["Body", "Box truck"], ["GVWR class", "Class 7"], ["Color", "White"], ["Odometer", "≈261,300 mi"], ["Engine", "PACCAR PX-9 diesel"], ["Horsepower", "260 hp"], ["Torque", "720 lb-ft"], ["Transmission", "Allison 3000 RDS, 6-speed automatic"], ["Rear ratio", "5.29"], ["Front axle", "Dana Spicer E-1302I, 13,000 lb"], ["Rear axle", "Dana P22060S, rated 20,000 lb"], ["Rear suspension", "Kenworth AG210L 21K"], ["Wheelbase", "272 in"], ["Fuel", "100 gal"], ["Tires", "22.5 low profile"]],
    old: ["2019-kenworth-t370"],
  }),
  I({
    slug: "2024-extreme-xs-drop-deck-trailer", name: "2024 Extreme XS Drop Deck Trailer", cat: "trucks-equipment", cond: "New", price: 62400, art: "trailer", color: "#343A40", tag: "Trailer",
    blurb: "New tandem-axle drop-deck (step-deck) trailer on 22.5 low-profile tires for equipment and tall freight.",
    key: [["Tandem", "axle"], ["22.5", "LP tires"], ["Step", "deck"]],
    about: `A new **Extreme XS drop-deck trailer** (step deck). The lower rear deck gives extra legal height for machinery, tall loads and construction equipment that won't fit on a flatbed.

Tandem axle on 22.5-inch low-profile tires. Ask for the deck lengths, ramps, tie-down layout and current photos with your quote.`,
    specs: [["Year", "2024"], ["Make / model", "Extreme XS"], ["Condition", "New"], ["Type", "Drop-deck (step-deck) trailer"], ["Axles", "Tandem"], ["Tires", "22.5 low profile"]],
    old: ["2024-extreme-xs"],
  }),

  // ---------------- sourced to order (added 2026-12-15) ----------------
  // Model-level listings for trucks and machines buyers search for. No unit year, mileage, VIN or price —
  // specs are the model's published options; each real unit is confirmed in the quote.
  I({
    slug: "kenworth-t880-dump-truck", name: "Kenworth T880 Dump Truck — Tri-Axle & Quad-Axle", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "dump", color: "#C1121F", tag: "Dump",
    seoTitle: "Kenworth T880 Dump Truck for Sale — Tri-Axle & Quad-Axle",
    seoDesc: "Kenworth T880 tri-axle and quad-axle dump trucks sourced to order for US and Canadian buyers: MX-13 or X15 power, steel or aluminum bodies. Request a quote.",
    blurb: "Kenworth's vocational Class 8 under a dump body — tandem, tri-axle or quad, sourced new or used to your spec.",
    key: [["Tri / quad", "axle"], ["MX-13", "or X15"], ["Class 8", "vocational"]],
    about: `The **Kenworth T880** is one of the most common dump truck chassis in the USA and Canada, and buyers usually search for it by axle count: a **tri-axle** (tandem drives plus one lift axle) or a **quad-axle** (tandem plus two lift axles, or a lift and a trailing axle). Hoods come in 116.5- and 122.5-inch BBC versions, plus the set-forward-axle T880S.

Most units run a PACCAR MX-13 or a Cummins X15, with a TX-12 automated, manual or Allison transmission. We don't keep a T880 dump on the lot — we find units that match your work. Tell us the axle layout, engine, body (steel or aluminum, length, tailgate), year and mileage range, and the state or province where it will be plated.

Before you choose, read our [Kenworth T880 dump truck buyer's guide](/guides/kenworth-t880-dump-truck-buyers-guide) and the [dump truck chassis guide](/guides/dump-truck-chassis-buying-guide).`,
    specs: [["Make / model", "Kenworth T880 / T880S"], ["Type", "Class 8 vocational dump truck"], ["Axle layouts", "Tandem, tri-axle (1 lift), quad-axle (2 lifts or lift + trailing axle)"], ["Hood (BBC)", "116.5 in or 122.5 in; T880S set-forward axle 114 in"], ["Engines", "PACCAR MX-13, Cummins X15 (MX-11 on lighter specs)"], ["Transmissions", "PACCAR TX-12 / TX-18 automated, Eaton manual or Allison automatic"], ["Bodies", "Steel or aluminum, square or half-round"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "kenworth-w990", name: "Kenworth W990 Long-Hood Tractor", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "sleeper", color: "#212529", tag: "Long hood",
    seoTitle: "Kenworth W990 for Sale — Long-Hood Sleeper & Day Cab",
    seoDesc: "Kenworth W990 long-hood tractors sourced to order: 131.5-inch BBC, day cab or 40, 52 and 76-inch sleepers, MX-13 power. Delivered in the USA and Canada.",
    blurb: "Kenworth's modern long-hood highway tractor — day cab or sleeper, sourced new or used to your spec.",
    key: [["131.5\"", "BBC"], ["76\"", "max sleeper"], ["MX-13", "510 hp at launch"]],
    about: `Launched in 2018, the **Kenworth W990** brings the long-hood look of the W900 to Kenworth's modern 2.1-meter cab. Its 131.5-inch BBC is 1.5 inches longer than the W900L, and it was offered as a day cab and with 40-inch flat-top, 52-inch and 76-inch mid-roof sleepers. At launch it ran the PACCAR MX-13 at 510 hp and 1,850 lb-ft through a 12-speed automated transmission.

It suits owner-operators and fleets who want a classic long hood with current cab comfort, aerodynamics and driver-assistance systems. Tell us the sleeper size, engine, transmission, rear ratio, year and mileage range you want — we send matching units with photos and the delivered price. Compare it with the [W900 buyer's guide](/guides/kenworth-w900-buyers-guide) and our [2025 W900 custom sleeper](/item/2025-kenworth-w900-custom-sleeper).`,
    specs: [["Make / model", "Kenworth W990"], ["Type", "Class 8 long-hood highway tractor"], ["Introduced", "2018"], ["BBC", "131.5 in"], ["Cab options", "Day cab; 40 in flat-top, 52 in and 76 in mid-roof sleepers"], ["Engine (at launch)", "PACCAR MX-13, 510 hp, 1,850 lb-ft"], ["Transmission", "12-speed automated; other options by build"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "kenworth-t680-sleeper", name: "Kenworth T680 Sleeper Tractor", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "sleeper", color: "#E9ECEF", tag: "Long haul",
    seoTitle: "Kenworth T680 Sleeper for Sale — 52\" & 76\" Mid/High Roof",
    seoDesc: "Kenworth T680 sleeper tractors sourced to order: 52-inch, 76-inch mid-roof and high-roof sleepers, PACCAR MX-13 or MX-11 and TX-12. USA and Canada buyers.",
    blurb: "Kenworth's aerodynamic long-haul tractor with a 52-inch or 76-inch sleeper, sourced new or used.",
    key: [["52\" / 76\"", "sleeper"], ["510", "hp max MX-13"], ["TX-12", "automated"]],
    about: `The **Kenworth T680** is Kenworth's flagship on-highway tractor. Besides the [day cab we list](/item/2026-kenworth-t680-day-cab), it is built with a **52-inch** regional sleeper and **76-inch mid-roof and high-roof** sleepers for long haul. Current trucks run the PACCAR MX-13 (405–510 hp, 1,550–1,850 lb-ft) or the lighter MX-11 (355–445 hp), usually with the PACCAR TX-12 automated transmission and DX-40 tandem.

Fleets and owner-operators buy it for fuel economy, a quiet cab and strong resale. Tell us the sleeper size and roof, engine, rear ratio, year and mileage range, and whether you need APU or inverter options. See [T680 vs T880](/guides/kenworth-t680-vs-t880) and [day cab vs sleeper](/guides/day-cab-vs-sleeper-truck) before you choose.`,
    specs: [["Make / model", "Kenworth T680"], ["Type", "Class 8 on-highway sleeper tractor"], ["Sleepers", "52 in; 76 in mid-roof; 76 in high-roof"], ["Engines", "PACCAR MX-13 (405–510 hp), PACCAR MX-11 (355–445 hp)"], ["Transmission", "PACCAR TX-12 automated (others by build)"], ["Rear axles", "PACCAR DX-40 tandem typical"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "peterbilt-389", name: "Peterbilt 389 (and Model 589)", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "sleeper", color: "#7A1F2B", tag: "Long hood",
    seoTitle: "Peterbilt 389 for Sale — Used 389s & the New Model 589",
    seoDesc: "Used Peterbilt 389 long-hood trucks and the Model 589 that replaced it, sourced to order with photos and a delivered price for buyers in the USA and Canada.",
    blurb: "The classic long-hood Peterbilt — used 389s and the Model 589 that replaced it in 2024, sourced to your spec.",
    key: [["2007–2024", "389 years"], ["MX-13", "or Cummins 15L"], ["589", "successor"]],
    about: `The **Peterbilt 389** was built from the 2007 model year until Peterbilt replaced it with the wider-cab **Model 589**, which entered production in January 2024 — around 110,000 389s were built. That makes the 389 a used-market truck today, and one of the most searched by owner-operators, heavy haulers and car haulers.

389s were built with the PACCAR MX-13 and TX-12 automated transmission or, very commonly, a 15-liter Cummins with a manual gearbox. Tell us the sleeper or day cab you want, engine and transmission, rear ratio, wheelbase, year and mileage range. If you'd rather have a new long hood, we can quote a Model 589 instead. Use our [used semi truck inspection checklist](/guides/used-semi-truck-inspection-checklist) when comparing units.`,
    specs: [["Make / model", "Peterbilt 389; successor Peterbilt 589"], ["Type", "Class 8 long-hood conventional"], ["389 production", "2007 model year to early 2024"], ["Engines", "PACCAR MX-13 or 15-liter Cummins"], ["Transmissions", "PACCAR TX-12 automated or manual (by build)"], ["Cab", "Day cab or sleeper — tell us your size"], ["Condition", "Used (389) or new (589) — sourced to order"]],
  }),
  I({
    slug: "peterbilt-567-dump-truck", name: "Peterbilt 567 Dump Truck", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "dump", color: "#1D3557", tag: "Dump",
    seoTitle: "Peterbilt 567 Dump Truck for Sale — Tri-Axle, Quad & Tandem",
    seoDesc: "Peterbilt 567 dump trucks sourced to order: 115 or 121-inch hood, set-forward or set-back front axle, MX-13 or X15. Quoted with photos for the USA and Canada.",
    blurb: "Peterbilt's vocational Class 8 under a dump body — set-forward or set-back axle, sourced new or used.",
    key: [["115\" / 121\"", "BBC"], ["SFFA", "or set-back"], ["MX-13", "up to 500 hp"]],
    about: `The **Peterbilt Model 567** is Peterbilt's heavy vocational truck and a popular dump chassis. It comes with a **115-inch or 121-inch BBC** hood and either a **set-forward or set-back front axle** — the set-forward version helps meet bridge-law limits on heavy dump and mixer work, the set-back version turns tighter on tight sites.

The PACCAR MX-13 (up to 500 hp and 1,850 lb-ft) is the standard engine, with Cummins options on many builds. We source tandem, tri-axle and quad-axle 567 dumps with steel or aluminum bodies. Tell us axle layout, body, engine, transmission, year and mileage range, and your state or province. Read the [dump truck chassis guide](/guides/dump-truck-chassis-buying-guide) first.`,
    specs: [["Make / model", "Peterbilt Model 567"], ["Type", "Class 8 vocational dump truck"], ["Hood (BBC)", "115 in or 121 in"], ["Front axle position", "Set-forward or set-back"], ["Engine", "PACCAR MX-13 (up to 500 hp, 1,850 lb-ft); Cummins options by build"], ["Axle layouts", "Tandem, tri-axle, quad-axle"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "mack-granite-dump-truck", name: "Mack Granite Dump Truck", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "dump", color: "#495057", tag: "Dump",
    seoTitle: "Mack Granite Dump Truck for Sale — New & Used, USA & Canada",
    seoDesc: "Mack Granite dump trucks sourced to order: 325–505 hp Mack engines, mDRIVE, manual or Allison, set-forward or set-back axle. Photos and delivered price quoted.",
    blurb: "Mack's best-selling vocational truck, built for dump work — tandem, tri-axle or quad, sourced to order.",
    key: [["325–505", "hp"], ["1,860", "lb-ft max"], ["mDRIVE", "automated"]],
    about: `The **Mack Granite** is Mack's vocational workhorse and one of the most common dump trucks on North American job sites. Current Granites are rated from **325 to 505 hp** and up to 1,860 lb-ft, with Mack's own MP-series engines, and come with an Eaton-Fuller manual, Mack mDRIVE automated manual or Allison automatic. Set-forward and set-back front axle positions are both offered.

We source new and used Granite dump trucks with tandem, tri-axle or quad layouts and steel or aluminum bodies. Tell us the axle layout, transmission, body, year and mileage range, and where it will be registered. See the [Mack brand page](/brands/mack) and our [used semi truck inspection checklist](/guides/used-semi-truck-inspection-checklist).`,
    specs: [["Make / model", "Mack Granite"], ["Type", "Class 8 vocational dump truck"], ["Power range", "325–505 hp, 1,260–1,860 lb-ft"], ["Engines", "Mack MP-series (MP7 / MP8)"], ["Transmissions", "Eaton-Fuller manual, Mack mDRIVE automated, Allison automatic"], ["Front axle position", "Set-forward or set-back"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "western-star-49x", name: "Western Star 49X", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "dump", color: "#6C757D", tag: "Severe duty",
    seoTitle: "Western Star 49X for Sale — Dump, Heavy Haul & Vocational",
    seoDesc: "Western Star 49X severe-duty trucks sourced to order: Detroit DD15/DD16 or Cummins X12/X15 up to 605 hp, DT12 or Allison. Quoted for buyers in USA and Canada.",
    blurb: "Western Star's severe-duty Class 8 for dump, heavy haul, logging and construction — sourced to your spec.",
    key: [["605", "hp max"], ["DD16", "or X15"], ["2020", "launched"]],
    about: `The **Western Star 49X** replaced the long-running 4900 in 2020 as Western Star's flagship vocational truck. It is spec'd for dump, heavy haul, logging and construction, with an aluminum cab and a wide engine choice: **Detroit DD15** (400–505 hp), **DD16** (500–600 hp), **Cummins X12** (350–500 hp) or **Cummins X15** (400–605 hp).

Transmissions include the Detroit DT12-V and DT12-VX, Allison 4000-series automatics, Eaton manuals and Endurant automated gearboxes. Front axles run up to 23,000 lb. Tell us the job, engine, transmission, axle ratings, body or fifth wheel, year and mileage range. Used 4900s are also available — see the [Western Star page](/brands/western-star).`,
    specs: [["Make / model", "Western Star 49X"], ["Type", "Class 8 severe-duty vocational"], ["Introduced", "2020 (replaced the 4900)"], ["Engines", "Detroit DD15 / DD16; Cummins X12 / X15 (350–605 hp)"], ["Transmissions", "Detroit DT12-V / DT12-VX, Allison 4000 series, Eaton manual and Endurant"], ["Front axles", "Up to 23,000 lb"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "freightliner-cascadia", name: "Freightliner Cascadia", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "sleeper", color: "#DEE2E6", tag: "Fleet favorite",
    seoTitle: "Freightliner Cascadia for Sale — Sleeper & Day Cab Tractors",
    seoDesc: "Freightliner Cascadia sleeper and day cab tractors sourced to order: Detroit DD13/DD15 or Cummins X15, DT12 automated. Quoted for buyers in the USA and Canada.",
    blurb: "North America's best-known fleet tractor — day cab or sleeper, sourced new or used to your spec.",
    key: [["DD13 / DD15", "or X15"], ["DT12", "automated"], ["Day cab", "or sleeper"]],
    about: `The **Freightliner Cascadia** is the most common highway tractor in North American fleets, so there's a deep supply of used units and a full order book for new ones. The fifth-generation Cascadia was unveiled in October 2024 with Detroit DD13 and DD15 engines up to 505 hp and 1,850 lb-ft, and Cummins X15 power (400–605 hp) added from 2025. The Detroit DT12 automated transmission is the usual pairing.

It is built as a day cab and with 48-, 60- and 72-inch sleepers. Tell us the cab, engine, transmission, rear ratio, year and mileage range — and for used trucks, whether you need a clean emissions history. Compare cabs in [day cab vs sleeper](/guides/day-cab-vs-sleeper-truck) and inspect with our [used semi truck checklist](/guides/used-semi-truck-inspection-checklist).`,
    specs: [["Make / model", "Freightliner Cascadia"], ["Type", "Class 8 on-highway tractor"], ["Cabs", "Day cab; 48, 60 and 72 in sleepers"], ["Engines", "Detroit DD13 / DD15 (up to 505 hp); Cummins X15 (400–605 hp)"], ["Transmission", "Detroit DT12 automated (others by build)"], ["Current generation", "Fifth generation, unveiled October 2024"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "international-hx-dump-truck", name: "International HX Dump Truck", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "dump", color: "#E9ECEF", tag: "Dump",
    seoTitle: "International HX Dump Truck for Sale — HX520 & HX620",
    seoDesc: "International HX520 and HX620 dump trucks sourced to order: S13 or Cummins X15 up to 605 hp, T14 automated, Allison or Eaton. For USA and Canadian buyers.",
    blurb: "International's severe-duty HX520 and HX620 under a dump body — sourced new or used to your spec.",
    key: [["HX520", "/ HX620"], ["605", "hp max X15"], ["T14", "automated"]],
    about: `The **International HX Series** is International's severe-duty Class 8 for construction, dump, ready-mix, heavy haul and logging. The **HX520** has a 120-inch BBC and a set-forward front axle (Meritor 12,000–20,000 lb); the **HX620** has a 119-inch BBC and a set-back front axle (up to 22,000 lb). Earlier HX515 and HX615 versions are common on the used market.

Engines are the International **S13** (400–515 hp) or the **Cummins X15** (430–605 hp). Transmissions include International's T14 14-speed automated manual with crawler gears, Allison 4000-series automatics and Eaton manuals or Endurant automated gearboxes. Tell us model, axle layout, body, year and mileage range. For highway tractors, ask about the LT Series — see the [International page](/brands/international).`,
    specs: [["Make / model", "International HX520 / HX620"], ["Type", "Class 8 severe-duty dump truck"], ["Hood (BBC)", "HX520 120 in (set-forward axle); HX620 119 in (set-back axle)"], ["Engines", "International S13 (400–515 hp); Cummins X15 (430–605 hp)"], ["Transmissions", "International T14 automated, Allison 4000 / 4500 / 4700, Eaton manual or Endurant"], ["Front axles", "HX520 12,000–20,000 lb; HX620 up to 22,000 lb"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "26ft-box-truck", name: "26 ft Box Truck (Non-CDL)", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "box", color: "#F8F9FA", tag: "Non-CDL",
    seoTitle: "26 ft Box Truck for Sale — Non-CDL, With or Without Liftgate",
    seoDesc: "26 ft box trucks sourced to order for USA and Canada: non-CDL specs under 26,001 lb GVWR on Freightliner, International, Isuzu or Hino chassis. Request a quote.",
    blurb: "The largest common straight truck — 26 ft dry van body, non-CDL GVWR, sourced new or used.",
    key: [["26", "ft body"], ["<26,001", "lb GVWR"], ["Liftgate", "optional"]],
    about: `A **26 ft box truck** is the biggest straight truck most moving, furniture, appliance and freight businesses run. Spec'd at **25,999 lb GVWR or less**, it stays under the 26,001 lb line where a commercial driver's license is required in the US — so you can hire drivers without a CDL. (Canadian licence classes differ by province; check before you buy.)

Common chassis are the Freightliner M2 106, International MV, Isuzu FTR and Hino medium-duty trucks, with diesel or gas engines and automatic transmissions. Tell us the body length and height, door type (roll-up or swing), liftgate, GVWR, year and mileage range. Read our [box truck buying guide](/guides/box-truck-buying-guide), or see the [2019 Kenworth T370 box truck](/item/2019-kenworth-t370-box-truck) we list.`,
    specs: [["Type", "Class 6 straight truck with 26 ft dry van body"], ["GVWR", "25,999 lb or less for non-CDL (US)"], ["Common chassis", "Freightliner M2 106, International MV, Isuzu FTR, Hino"], ["Body options", "Roll-up or swing doors, E-track, ramp or liftgate"], ["Transmission", "Automatic (most units)"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "lowboy-trailer-rgn", name: "Lowboy Trailer — Removable Gooseneck (RGN)", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "lowboy", color: "#343A40", tag: "Trailer",
    seoTitle: "Lowboy Trailer for Sale — RGN Removable Gooseneck, 35–55 Ton",
    seoDesc: "Removable gooseneck (RGN) lowboy trailers sourced to order for moving excavators, dozers and loaders. 35 to 55-ton capacities, USA and Canada. Request a quote.",
    blurb: "Detachable-gooseneck lowboy for hauling excavators, dozers and loaders — sourced new or used to your load.",
    key: [["RGN", "drive-on"], ["35–55", "ton common"], ["Low", "deck height"]],
    about: `A **removable gooseneck (RGN) lowboy** drops its front neck to the ground so machines drive straight onto a low deck. The low deck height keeps tall equipment — excavators, dozers, loaders, cranes — under height limits where a [step-deck trailer](/item/2024-extreme-xs-drop-deck-trailer) can't.

Common ratings are 35, 40, 50 and 55 tons, with hydraulic or mechanical necks, two to three axles plus optional flip or jeep axles, and outriggers for wide loads. Tell us the heaviest and tallest machine you haul, the tractor you'll pull with, and the states or provinces you run in. Our [step deck vs flatbed vs lowboy guide](/guides/step-deck-vs-flatbed-vs-lowboy) explains when each one fits; pair it with a heavy-haul tractor like the [Kenworth T880](/item/2026-kenworth-t880-day-cab).`,
    specs: [["Type", "Removable gooseneck (RGN) lowboy trailer"], ["Common capacities", "35, 40, 50 and 55 tons"], ["Neck", "Hydraulic or mechanical detachable"], ["Axles", "2–3 main axles; flip / jeep axles optional"], ["Uses", "Excavators, dozers, loaders, cranes, oversized machinery"], ["Condition", "New or used — sourced to order"]],
  }),
  I({
    slug: "cat-320-excavator", name: "CAT 320 Excavator", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "excavator", color: "#F2B705", tag: "Machinery",
    seoTitle: "CAT 320 Excavator for Sale — New & Used, USA & Canada",
    seoDesc: "Caterpillar 320 excavators sourced to order: about 49,800 lb, Cat C4.4 engine, 22 ft max dig depth. Used and new units quoted with photos for USA and Canada.",
    blurb: "The 20-ton class Caterpillar excavator contractors buy most — sourced new or used with hours and photos.",
    key: [["49,800", "lb"], ["172", "hp net"], ["22 ft", "dig depth"]],
    about: `The **Caterpillar 320** is the benchmark 20-ton excavator for site work, utilities, demolition and quarry support. The current model runs a **Cat C4.4** engine at **172 hp net**, weighs about **49,800 lb**, digs to about **22 ft** and carries a standard 1.56 yd³ bucket. On the used market you'll find the 320 GC, 320 and older 320D and 320E.

Tell us the year range, maximum hours, undercarriage condition you'll accept, stick length, couplers and attachments (thumb, hammer lines), and where the machine will work. Read our [used excavator, loader and dozer checklist](/guides/used-construction-equipment-inspection-checklist) and plan transport on an [RGN lowboy](/item/lowboy-trailer-rgn).`,
    specs: [["Make / model", "Caterpillar 320 (also 320 GC, 320D, 320E used)"], ["Class", "20-ton hydraulic excavator"], ["Engine", "Cat C4.4 (current model)"], ["Net power", "172 hp (current model)"], ["Operating weight", "≈49,800 lb"], ["Max digging depth", "≈22 ft"], ["Bucket", "1.56 yd³ standard"], ["Condition", "New or used — hours confirmed in your quote"]],
  }),
  I({
    slug: "cat-d6-dozer", name: "CAT D6 Dozer", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "dozer", color: "#F2B705", tag: "Machinery",
    seoTitle: "CAT D6 Dozer for Sale — D6, D6 XE & Used D6T",
    seoDesc: "Caterpillar D6 bulldozers sourced to order: 215 hp Cat C9.3B, about 48,800–52,700 lb, SU, straight or VPAT blades. Used D6T and D6N too, USA and Canada.",
    blurb: "Caterpillar's medium dozer for site prep, roads and land clearing — new D6 / D6 XE or used D6T, sourced to order.",
    key: [["215", "hp net"], ["≈49K", "lb"], ["SU / VPAT", "blades"]],
    about: `The **Caterpillar D6** is the medium dozer most earthmoving contractors measure others against. The current D6 uses a **Cat C9.3B** engine at **215 hp net** with a fully automatic 4-speed powershift; the **D6 XE** has the same power with electric drive. Operating weight runs from about 48,800 to 52,700 lb depending on blade and tracks, and blades include semi-universal, straight and VPAT.

Used buyers mostly look at the D6T and D6N. Tell us the model and year range, hours, blade type, ripper or winch, undercarriage percentage you'll accept, and the job. Use our [used heavy equipment checklist](/guides/used-construction-equipment-inspection-checklist) and plan transport on an [RGN lowboy](/item/lowboy-trailer-rgn).`,
    specs: [["Make / model", "Caterpillar D6 / D6 XE (used D6T, D6N)"], ["Class", "Medium crawler dozer"], ["Engine", "Cat C9.3B (current model)"], ["Net power", "215 hp"], ["Operating weight", "≈48,800–52,700 lb by configuration"], ["Drive", "4-speed powershift (D6) or electric drive (D6 XE)"], ["Blades", "Semi-universal, straight, VPAT"], ["Condition", "New or used — hours confirmed in your quote"]],
  }),
  I({
    slug: "john-deere-310-backhoe", name: "John Deere 310 Backhoe Loader", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "backhoe", color: "#367C2B", tag: "Machinery",
    seoTitle: "John Deere 310 Backhoe for Sale — 310 P-Tier, 310L & Used",
    seoDesc: "John Deere 310 backhoe loaders sourced to order: 94 hp net, about 13.7 ft dig depth, 16,200 lb. New 310 P-Tier and used 310L, 310SL and 310K for USA and Canada.",
    blurb: "The best-known backhoe on North American job sites — new 310 P-Tier or a used 310, sourced to order.",
    key: [["94", "hp net"], ["13.7 ft", "dig depth"], ["≈16,200", "lb"]],
    about: `The **John Deere 310** backhoe loader is a staple for utility contractors, municipalities, farms and small excavating firms: one machine to dig trenches, load trucks and backfill. The current **310 P-Tier** makes **94 hp net** from a 4.5-liter engine, weighs about **16,200 lb** and digs to about **13.7 ft** with the standard dipper, with a loader breakout force of about 9,400 lb.

Used buyers often look at the 310L, 310SL, 310K and 310J. Tell us the model and year range, hours, 2WD or 4WD, extendable dipper, pilot controls, quick coupler and buckets you need. Check our [used heavy equipment checklist](/guides/used-construction-equipment-inspection-checklist) before buying.`,
    specs: [["Make / model", "John Deere 310 P-Tier (used 310L, 310SL, 310K, 310J)"], ["Type", "Backhoe loader"], ["Net power", "94 hp (310 P-Tier)"], ["Engine", "4.5 L, 4-cylinder diesel"], ["Operating weight", "≈16,200 lb"], ["Max digging depth", "≈13.7 ft (standard dipper)"], ["Loader breakout force", "≈9,400 lb"], ["Condition", "New or used — hours confirmed in your quote"]],
  }),
  I({
    slug: "bobcat-skid-steer-loader", name: "Bobcat Skid Steer Loader", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "skidsteer", color: "#F8F9FA", tag: "Machinery",
    seoTitle: "Bobcat Skid Steer for Sale — S770, S76, S66 & Track Loaders",
    seoDesc: "Bobcat skid steer loaders sourced to order: S770 with 92 hp and 3,350 lb rated capacity, R-Series S66 and S76, plus compact track loaders. USA and Canada.",
    blurb: "Compact Bobcat skid steers and track loaders for landscaping, construction and farms — sourced to order.",
    key: [["3,350", "lb ROC (S770)"], ["92", "hp (S770)"], ["Wheel", "or track"]],
    about: `**Bobcat** invented the skid steer loader and its machines are still the most asked-for. A popular large-frame model, the **S770**, has a **92 hp** engine, a **3,350 lb rated operating capacity** and an operating weight of about 9,150 lb. Bobcat's newer R-Series models (such as the S66 and S76) and its compact track loaders (T-models) are sourced the same way.

Tell us wheel or track, the rated operating capacity you need, lift path (radial or vertical), cab (open or enclosed with heat and A/C), high-flow hydraulics, hours and the attachments you'll run. Other brands — CAT, Deere, Kubota, Case — can be quoted too. See our [used heavy equipment checklist](/guides/used-construction-equipment-inspection-checklist).`,
    specs: [["Make", "Bobcat"], ["Type", "Skid steer loader / compact track loader"], ["Example model", "S770 — 92 hp, 3,350 lb rated operating capacity, ≈9,150 lb"], ["Other models", "R-Series S66, S76; T-model compact track loaders"], ["Options", "Enclosed cab, heat / A/C, high-flow, attachments"], ["Condition", "New or used — hours confirmed in your quote"]],
  }),
  I({
    slug: "wheel-loader", name: "Wheel Loader (Mid-Size)", cat: "trucks-equipment", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "loader", color: "#F2B705", tag: "Machinery",
    seoTitle: "Wheel Loader for Sale — CAT 950, Deere 644, Komatsu, Volvo",
    seoDesc: "Mid-size wheel loaders sourced to order — CAT 950, John Deere 644, Komatsu WA380, Volvo L120 and more — for quarries, yards and sites in the USA and Canada.",
    blurb: "Mid-size wheel loaders for aggregate yards, quarries, snow and site work — sourced new or used by make and model.",
    key: [["950 / 644", "class"], ["Bucket", "or forks"], ["New", "or used"]],
    about: `A **mid-size wheel loader** is the workhorse of aggregate yards, asphalt plants, farms, snow removal and site work. The most-searched models in this class are the **Caterpillar 950**, **John Deere 644**, **Komatsu WA380** and **Volvo L120** — machines sized to load highway dump trucks efficiently.

We source new and used loaders by make and model. Tell us the job and material, bucket size or forks, coupler, tire size and condition, ride control, scale system, year range and maximum hours. For smaller jobs a [skid steer](/item/bobcat-skid-steer-loader) or [backhoe](/item/john-deere-310-backhoe) may fit better. Inspect with our [used heavy equipment checklist](/guides/used-construction-equipment-inspection-checklist).`,
    specs: [["Type", "Mid-size wheel loader"], ["Popular models", "Caterpillar 950, John Deere 644, Komatsu WA380, Volvo L120"], ["Options", "General purpose or rock bucket, forks, coupler, ride control, scales"], ["Uses", "Aggregate, asphalt, farms, snow, site work"], ["Condition", "New or used — hours confirmed in your quote"]],
  }),

  I({
    slug: "kubota-svl75-3-compact-track-loader", name: "Kubota SVL75-3 Compact Track Loader", cat: "trucks-equipment", cond: "New", price: 77900, sourced: true, added: "2026-12-30", art: "trackloader", color: "#F26A21", tag: "US top seller",
    seoTitle: "Kubota SVL75-3 Compact Track Loader for Sale — $77,900",
    seoDesc: "New Kubota SVL75-3 compact track loader with enclosed cab, sourced to order at $77,900. 71.6 hp, 2,490 lb rated capacity. Quote with delivery, USA and Canada.",
    priceNote: "Price for a new unit in the standard enclosed-cab build described here, before delivery and taxes. Used units and other options are quoted separately.",
    blurb: "The best-selling new compact track loader model in the US — 71.6 hp, enclosed cab, sourced to order.",
    key: [["71.6", "hp gross"], ["2,490", "lb ROC"], ["9,420", "lb max weight"]],
    about: `The **Kubota SVL75-3** is the compact track loader American contractors finance most often. It suits grading, trenching, land clearing and loading on soft or muddy ground where a wheeled machine sinks or leaves ruts.

It makes **71.6 hp gross**, has a **2,490 lb rated operating capacity** and lifts to a hinge pin height of about 122.7 inches. Choose standard 12.6-inch tracks or wide 15.8-inch tracks.

Tell us the track width, hydraulic flow, coupler and attachments you need. If you'd rather have wheels, see the [Bobcat skid steer](/item/bobcat-skid-steer-loader); for the closest Caterpillar model, see the [Cat 255](/item/cat-255-compact-track-loader). Before you compare units, read our [used excavator, loader and dozer checklist](/guides/used-construction-equipment-inspection-checklist).`,
    specs: [["Make / model", "Kubota SVL75-3"], ["Type", "Compact track loader"], ["Gross power", "71.6 hp"], ["Rated operating capacity", "2,490 lb"], ["Tipping load", "7,112 lb"], ["Operating weight", "9,190–9,420 lb by configuration"], ["Hinge pin height", "122.7 in"], ["Track width", "12.6 in standard or 15.8 in wide"], ["Cab", "Enclosed, heat and A/C"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "cat-255-compact-track-loader", name: "Cat 255 Compact Track Loader", cat: "trucks-equipment", cond: "New", price: 79500, sourced: true, added: "2026-12-30", art: "trackloader", color: "#F2B705", tag: "US top seller",
    seoTitle: "Cat 255 Compact Track Loader for Sale — $79,500",
    seoDesc: "New Caterpillar 255 compact track loader with enclosed cab, sourced to order at $79,500. 74.3 hp, 2,499 lb rated capacity. Delivery quoted, USA and Canada.",
    priceNote: "Price for a new unit in the standard enclosed-cab build described here, before delivery and taxes. Used units and other options are quoted separately.",
    blurb: "Caterpillar's best-selling compact track loader — 74.3 hp with an enclosed cab, sourced to order.",
    key: [["74.3", "hp gross"], ["2,499", "lb ROC"], ["124 in", "pin height"]],
    about: `The **Cat 255** is Caterpillar's best-selling compact track loader in the US and the second best-selling model overall. It makes **74.3 hp gross**, has a **2,499 lb rated operating capacity** at 35% of tipping load and lifts to a 124-inch bucket pin height.

It's a good fit for landscapers, site contractors and farms that need one machine for buckets, forks, augers and brush cutters.

Tell us the hydraulic flow, coupler, track type and attachments you need. Compare it with the [Kubota SVL75-3](/item/kubota-svl75-3-compact-track-loader). Before you compare units, read our [used excavator, loader and dozer checklist](/guides/used-construction-equipment-inspection-checklist).`,
    specs: [["Make / model", "Caterpillar 255"], ["Type", "Compact track loader"], ["Gross power", "74.3 hp"], ["Rated operating capacity", "2,499 lb (35% of tipping load)"], ["Operating weight", "9,628 lb"], ["Bucket pin height", "124 in"], ["Cab", "Enclosed, heat and A/C"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "kubota-kx040-5-mini-excavator", name: "Kubota KX040-5 Mini Excavator", cat: "trucks-equipment", cond: "New", price: 79900, sourced: true, added: "2026-12-30", art: "excavator", color: "#F26A21", tag: "US top seller",
    seoTitle: "Kubota KX040-5 Mini Excavator for Sale — $79,900",
    seoDesc: "New Kubota KX040-5 mini excavator with enclosed cab, sourced to order at $79,900. 40.3 hp and 11 ft 2 in dig depth. Delivery quoted, USA and Canada.",
    priceNote: "Price for a new unit in the standard enclosed-cab build described here, before delivery and taxes. Used units and other options are quoted separately.",
    blurb: "The best-selling new mini excavator model in the US — 4-ton class with an 11 ft 2 in dig depth.",
    key: [["40.3", "hp gross"], ["11 ft 2 in", "dig depth"], ["4-ton", "class"]],
    about: `The **Kubota KX040-5** is the mini excavator model US buyers finance most. The 4-ton class is popular for utility trenches, footings, drainage and landscaping because it digs deep enough for most residential work and stays narrow enough for tight sites.

It makes **40.3 hp gross** and digs to about **11 ft 2 in**. Weight runs from about 9,182 to 10,417 lb depending on tracks, blade and cab.

Tell us rubber or steel tracks, straight or angle blade, thumb, coupler and bucket sizes. Need more reach? See the [Cat 305 CR](/item/cat-305-cr-mini-excavator). For bigger digs, see the [CAT 320](/item/cat-320-excavator). Before you compare units, read our [used excavator, loader and dozer checklist](/guides/used-construction-equipment-inspection-checklist).`,
    specs: [["Make / model", "Kubota KX040-5"], ["Class", "4-ton mini excavator"], ["Gross power", "40.3 hp"], ["Max digging depth", "≈11 ft 2 in"], ["Operating weight", "≈9,182–10,417 lb by configuration"], ["Width", "5 ft 6.9 in to 5 ft 10.9 in"], ["Tracks", "Rubber or steel"], ["Cab", "Enclosed"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "cat-305-cr-mini-excavator", name: "Cat 305 CR Mini Excavator", cat: "trucks-equipment", cond: "New", price: 86900, sourced: true, added: "2026-12-30", art: "excavator", color: "#F2B705", tag: "US top seller",
    seoTitle: "Cat 305 CR Mini Excavator for Sale — $86,900",
    seoDesc: "New Caterpillar 305 CR mini excavator with enclosed cab, sourced to order at $86,900. 45 hp net, dig depth to 12 ft. Delivery quoted, USA and Canada.",
    priceNote: "Price for a new unit in the standard enclosed-cab build described here, before delivery and taxes. Used units and other options are quoted separately.",
    blurb: "Caterpillar's best-selling mini excavator — compact-radius 5-ton class machine with up to 12 ft dig depth.",
    key: [["45", "hp net"], ["Up to 12 ft", "dig depth"], ["5-ton", "class"]],
    about: `The **Cat 305 CR** is Caterpillar's best-selling mini excavator in the US and the second best-selling model overall. The compact-radius tail swings close to the tracks, which helps beside walls, fences and traffic.

It makes **45 hp net** and digs to about **11 ft 2 in** with the standard stick or **12 ft** with the long stick. The heaviest cab build weighs about 12,688 lb.

Tell us the stick length, thumb, coupler, bucket sizes and blade you need. For a lighter machine, see the [Kubota KX040-5](/item/kubota-kx040-5-mini-excavator). Before you compare units, read our [used excavator, loader and dozer checklist](/guides/used-construction-equipment-inspection-checklist).`,
    specs: [["Make / model", "Caterpillar 305 CR"], ["Class", "5-ton compact-radius mini excavator"], ["Net power", "45 hp"], ["Max digging depth", "134.6 in standard stick, 144.5 in long stick"], ["Operating weight", "Up to 12,688 lb with cab"], ["Cab", "Enclosed"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "7x14-dump-trailer-14k", name: "7x14 Dump Trailer — 14,000 lb GVWR", cat: "trucks-equipment", cond: "New", price: 9795, sourced: true, added: "2026-12-30", art: "dumptrailer", color: "#343A40", tag: "US top seller",
    seoTitle: "7x14 Dump Trailer for Sale — 14K GVWR, $9,795",
    seoDesc: "New 7x14 dump trailer with 14,000 lb GVWR, tandem 7,000 lb axles and 24 in sides, sourced to order at $9,795. Delivery quoted across the USA and Canada.",
    priceNote: "Price for a new trailer with 24 in sides, before delivery and taxes. Taller sides, tarps and hoist upgrades are quoted separately.",
    blurb: "The most popular dump trailer size — 7 × 14 ft bumper pull with tandem 7,000 lb axles.",
    key: [["7 × 14", "ft bed"], ["14,000", "lb GVWR"], ["Tandem", "7K axles"]],
    about: `A **7x14 dump trailer** rated at **14,000 lb GVWR** is the size most contractors, landscapers and roofers start with. It hauls gravel, soil, debris and small machines, and dumps the load itself, so you don't need a dump truck for smaller jobs.

Payload is the GVWR minus the empty trailer, so a trailer that weighs about 3,800 lb empty carries roughly 10,200 lb. Your tow vehicle's rating matters as much as the trailer's.

Tell us the side height, hoist type, gate, ramps and tarp you need. Moving more per trip? See the [Kenworth T480 dump chassis](/item/2026-kenworth-t480-dump-chassis).`,
    specs: [["Bed size", "7 × 14 ft"], ["GVWR", "14,000 lb"], ["Axles", "Tandem 7,000 lb, electric brakes"], ["Hitch", "Bumper pull"], ["Sides", "24 in standard; taller sides quoted"], ["Hoist", "Hydraulic; type confirmed in your quote"], ["Typical empty weight", "≈3,800 lb, varies by maker"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "53ft-dry-van-trailer", name: "53 ft Dry Van Trailer", cat: "trucks-equipment", cond: "New", price: 44900, sourced: true, added: "2026-12-30", art: "dryvan", color: "#F8F9FA", tag: "Most common trailer",
    seoTitle: "53 ft Dry Van Trailer for Sale — $44,900",
    seoDesc: "New 53 ft dry van trailer with swing doors, sourced to order at $44,900. Fits 26 pallets single stacked. Delivery quoted across the USA and Canada.",
    priceNote: "Price for a new dry freight van with swing doors, before delivery, registration and taxes. Premium makes and used trailers are quoted separately.",
    blurb: "The most common semi-trailer on US roads — new 53 ft dry van with swing doors, sourced to order.",
    key: [["53 ft", "length"], ["26", "pallets"], ["Swing", "doors"]],
    about: `The **53 ft dry van** is the most common semi-trailer in the US. It carries boxed and palletized freight out of the weather, and works for owner-operators, fleets and warehouse storage.

A typical unit has about 52 ft 6 in of inside length, takes **26 standard pallets** single stacked and weighs about 15,000 lb empty, which leaves a payload of up to about 44,000 lb depending on the tractor.

Tell us the make, model year, suspension, door type, liner and floor rating you want. Pair it with a [Freightliner Cascadia](/item/freightliner-cascadia) or [Kenworth T680](/item/kenworth-t680-sleeper), and see our [tire positions guide](/guides/steer-drive-trailer-tire-positions).`,
    specs: [["Length", "53 ft"], ["Inside length", "≈52 ft 6 in"], ["Inside width", "≈99–101 in"], ["Inside height", "≈108–110 in"], ["Pallets", "26 single stacked"], ["Typical empty weight", "≈15,000 lb"], ["Doors", "Swing; roll-up quoted"], ["Condition", "New — sourced to order"]],
  }),

  // ---------------- shipping containers ----------------
  I({
    slug: "10ft-storage-container", name: "10ft Storage Container", cat: "shipping-containers", cond: "New or used", price: 1860, img: ["c-10ft"], tag: "Compact",
    blurb: "Compact steel storage container that fits a driveway, garage side or tight job site.",
    key: [["10", "ft long"], ["≈560", "cu ft"], ["Steel", "lockable"]],
    about: `A **10 ft container** gives you secure, weatherproof storage where a 20 ft won't fit — driveways, small yards, retail back lots and tight job sites. Corten steel walls, hardwood or steel floor and cargo doors with a lock box option.

Use it for tools, seasonal stock, files, equipment or as a small workshop.`,
    specs: [["Length", "10 ft"], ["External size", "10' L × 8' W × 8'6\" H"], ["Internal volume", "≈560 cu ft"], ["Construction", "Corten steel, cargo doors"], ["Condition", "New or used — confirmed in your quote"], ["Delivery", "Tilt-bed truck; quoted to your ZIP / postal code"]],
    old: ["10ft-storage-container-for-sale"],
  }),
  I({
    slug: "20ft-shipping-container", name: "20ft Shipping Container", cat: "shipping-containers", cond: "New or used", price: 2500, img: ["c-20ft-new", "c-20ft-white", "c-20ft-open"], tag: "Most popular",
    blurb: "Standard 20 ft dry container for storage, shipping or conversion — fits a single parking space.",
    key: [["20", "ft long"], ["≈1,170", "cu ft"], ["8'6\"", "tall"]],
    about: `The **20 ft standard container** is the most popular size for storage: it fits in one parking space and moves easily on a tilt-bed truck. Corten steel body, marine-grade floor and lockable cargo doors.

Use it for job-site storage, farm equipment, inventory, moving or as the base for an office or workshop conversion. Tell us whether you need a one-trip (near-new) or cargo-worthy used unit.`,
    specs: [["Length", "20 ft"], ["External size", "20' L × 8' W × 8'6\" H"], ["Internal size", "≈19'4\" L × 7'8\" W × 7'10\" H"], ["Internal volume", "≈1,170 cu ft"], ["Door opening", "≈7'8\" W × 7'5\" H"], ["Construction", "Corten steel, cargo doors"], ["Condition", "One-trip or used — confirmed in your quote"]],
    old: ["20ft-shipping-container", "dry-shipping-containers"],
  }),
  I({
    slug: "20ft-high-cube-container", name: "20′ High Cube Shipping Container", cat: "shipping-containers", cond: "New or used", price: 3200, img: ["c-20ft-render"], tag: "Extra height",
    blurb: "20 ft container with an extra foot of height — more room for shelving, pallets and conversions.",
    key: [["20", "ft long"], ["9'6\"", "tall"], ["+1 ft", "headroom"]],
    about: `A **20 ft high cube** gives you a full extra foot of height over a standard 20 ft container — useful for tall racking, stacked pallets and office or workshop conversions where headroom matters.`,
    specs: [["Length", "20 ft"], ["External size", "20' L × 8' W × 9'6\" H"], ["Internal height", "≈8'10\""], ["Construction", "Corten steel, cargo doors"], ["Condition", "New or used — confirmed in your quote"]],
    old: ["20%e2%80%b2-high-cube-shipping-container"],
  }),
  I({
    slug: "40ft-shipping-container", name: "40ft Shipping Container", cat: "shipping-containers", cond: "New or used", price: 3900, img: ["c-40ft-red", "c-40ft-render"], tag: "Max storage",
    blurb: "Standard 40 ft dry container — twice the floor space of a 20 ft for big storage jobs.",
    key: [["40", "ft long"], ["≈2,390", "cu ft"], ["320", "sq ft floor"]],
    about: `The **40 ft standard container** doubles the floor space of a 20 ft for little more than the price. Ideal for farms, warehouses, contractors and anyone storing vehicles, machinery or large stock.`,
    specs: [["Length", "40 ft"], ["External size", "40' L × 8' W × 8'6\" H"], ["Internal size", "≈39'5\" L × 7'8\" W × 7'10\" H"], ["Internal volume", "≈2,390 cu ft"], ["Construction", "Corten steel, cargo doors"], ["Condition", "New or used — confirmed in your quote"]],
    old: ["40ft-shipping-container"],
  }),
  I({
    slug: "high-cube-shipping-container", name: "40′ High Cube Shipping Container", cat: "shipping-containers", cond: "New or used", price: 3500, img: ["c-40ft-blue"], tag: "Best value",
    blurb: "40 ft high cube — the largest standard container, with 9'6\" height for tall cargo and conversions.",
    key: [["40", "ft long"], ["≈2,700", "cu ft"], ["9'6\"", "tall"]],
    about: `The **40 ft high cube** is the largest standard container: 40 ft long and 9'6" tall, with about 2,700 cu ft inside. The first choice for bulky storage, container homes, offices and workshops.`,
    specs: [["Length", "40 ft"], ["External size", "40' L × 8' W × 9'6\" H"], ["Internal height", "≈8'10\""], ["Internal volume", "≈2,700 cu ft"], ["Construction", "Corten steel, cargo doors"], ["Condition", "New or used — confirmed in your quote"]],
    old: ["high-cube-shipping-containers"],
  }),
  I({
    slug: "40ft-double-door-container", name: "40′ Shipping Container with Doors on Both Ends", cat: "shipping-containers", cond: "New or used", price: 4050, img: ["c-40ft-open"], tag: "Double door",
    blurb: "Tunnel-style 40 ft container with cargo doors at both ends — load from either side.",
    key: [["40", "ft long"], ["2", "door ends"], ["9'6\"", "high cube"]],
    about: `A **double-door ("tunnel") 40 ft container** opens at both ends, so you can reach anything inside without unloading the front, and it doesn't need exact positioning on delivery. Built in high cube height for tall cargo.`,
    specs: [["Length", "40 ft"], ["Doors", "Cargo doors at both ends"], ["Height", "9'6\" high cube"], ["Construction", "Corten steel"], ["Condition", "New or used — confirmed in your quote"]],
    old: ["40%e2%80%b2-shipping-container-with-doors"],
  }),
  I({
    slug: "open-side-shipping-container", name: "Open Side Shipping Container", cat: "shipping-containers", cond: "New", price: 4000, img: ["c-20ft-white"], tag: "Full-side access",
    blurb: "Container with a fully opening side wall for forklift loading, pop-up shops and wide equipment.",
    key: [["Full", "side opening"], ["Forklift", "friendly"], ["20 / 40", "ft"]],
    about: `An **open-side container** has folding doors along one full side, so a forklift can load from the long side and the whole interior is visible at once. Popular for pop-up shops, bars, equipment storage and wide items.`,
    specs: [["Sizes", "20 ft or 40 ft — confirm in your quote"], ["Access", "Full-length side doors plus end cargo doors"], ["Construction", "Corten steel"], ["Condition", "New"]],
    old: ["open-side-shipping-containers"],
  }),
  I({
    slug: "20ft-refrigerated-container", name: "20′ Refrigerated Container (Reefer)", cat: "shipping-containers", cond: "New or used", price: 6500, img: ["c-reefer-20"], tag: "Cold storage",
    blurb: "20 ft refrigerated container for on-site cold storage of food, produce and temperature-sensitive goods.",
    key: [["20", "ft long"], ["−30°C", "to +30°C"], ["Plug-in", "power"]],
    about: `A **20 ft reefer** is a walk-in cooler or freezer you can place anywhere with power: restaurants, farms, food distributors, events and pharmacies use them for extra cold storage. Insulated walls, stainless interior and an integrated refrigeration unit.

Tell us the temperature you need and your power supply — reefers normally run on 3-phase power.`,
    specs: [["Length", "20 ft"], ["Temperature range", "about −30°C to +30°C (−22°F to 86°F), depending on unit"], ["Power", "Usually 380–460 V 3-phase — confirm for your site"], ["Insulation", "Polyurethane foam panels"], ["Condition", "New or used — confirmed in your quote"]],
    old: ["20%e2%80%b2-refrigerated-container-for-sale-near-me"],
  }),
  I({
    slug: "40ft-reefer-container", name: "40ft Reefer Container", cat: "shipping-containers", cond: "New or used", img: ["c-reefer-40"], tag: "Cold storage",
    blurb: "40 ft high cube refrigerated container for large cold-storage and cold-chain needs.",
    key: [["40", "ft long"], ["≈67", "m³"], ["−30°C", "to +30°C"]],
    about: `A **40 ft reefer** gives you roughly 67 m³ (about 2,370 cu ft) of temperature-controlled space — enough for a full cold-storage room on site. Used for meat, seafood, dairy, produce, flowers and pharmaceuticals.`,
    specs: [["Length", "40 ft"], ["External length", "12.19 m"], ["Internal volume", "≈67 m³"], ["Temperature range", "about −30°C to +30°C"], ["Power", "380–460 V 3-phase"], ["Insulation", "High-density polyurethane"]],
    old: ["40ft-reefer-container"],
  }),
  I({
    slug: "20ft-hazmat-storage-container", name: "20′ Hazmat Storage Container", cat: "shipping-containers", cond: "New", price: 3400, img: ["c-hazmat"], tag: "Chemical storage",
    seoTitle: "20ft Hazmat Storage Container for Sale — $3,400",
    seoDesc: "20 ft hazmat storage container for chemicals, fuels and paints: spill containment sump, vents, lockable doors. $3,400 USD, delivered in the USA and Canada.",
    blurb: "Steel storage unit for flammable and hazardous materials with spill containment and ventilation.",
    key: [["Spill", "sump"], ["Vented", "walls"], ["Lockable", "doors"]],
    about: `A **hazmat storage container** keeps fuels, solvents, paints and chemicals separate from your other stock. Typical features: a built-in spill containment sump under a grated floor, passive or powered ventilation, lockable doors and optional shelving.

## Drum capacity and sump size
How many 55-gallon drums fit depends on the layout: four drums sit on a standard 48 × 40 in pallet, and you need a clear aisle from the doors. Tell us your drum and pallet count and we confirm the layout. The sump should hold at least 10% of the total volume stored or the largest single container, whichever is greater (the US EPA rule for hazardous waste storage, 40 CFR 264.175) — see our [hazmat storage container guide](/guides/hazmat-chemical-storage-container-guide) for a worked example.

Need a smaller or bigger unit? We also source [10 ft and 40 ft hazmat storage containers](/item/10ft-40ft-hazmat-storage-container).

Storage rules depend on what you store and your local fire code — tell us the materials and quantities and we confirm the right build before you order.`,
    specs: [["Length", "20 ft"], ["Spill containment", "Integrated sump with grated floor"], ["Ventilation", "Vents; powered options on request"], ["Options", "Shelving, explosion-proof lighting, fire rating — on request"], ["Condition", "New"]],
    old: ["20%e2%80%b2-hazmat-storage-container", "hazmat-storage-container"],
  }),
  I({
    slug: "10ft-40ft-hazmat-storage-container", name: "10′ & 40′ Hazmat Storage Containers", cat: "shipping-containers", cond: "Sourced to order", sourced: true, added: "2026-12-22", img: ["c-hazmat"], tag: "Chemical storage",
    seoTitle: "Hazmat Storage Containers — 10 ft & 40 ft, Sourced to Order",
    seoDesc: "10 ft and 40 ft hazardous material storage containers with spill sump, ventilation and a drum layout built to your needs. Price on request; USA and Canada.",
    blurb: "Hazardous material storage in a compact 10 ft or a large 40 ft steel unit — spill sump, ventilation and layout built around your drums.",
    key: [["10 or 40", "ft long"], ["Spill", "sump"], ["Vented", "steel"]],
    about: `Our [20 ft hazmat storage container](/item/20ft-hazmat-storage-container) is the size most buyers pick, but some sites need less or more room. We source **hazmat storage containers in 10 ft and 40 ft lengths** for buyers in the USA and Canada (the photo shows our 20 ft unit).

- **10 ft** — about 10' × 8' × 8'6" outside. For a few drums, pallets of paint, oil and fuel cans, or chemicals kept apart from your main storage on a small site, farm or shop.
- **40 ft** — about 40' × 8' × 8'6" outside (9'6" on a high cube). For larger chemical inventories, or one unit split into separate rooms for incompatible materials.

## How we size it
Hazmat units are built in several configurations, so we quote the build that matches what you store rather than a fixed drum number. Tell us:
- What you store (product names or classes) and the largest container — drum, tote or pail.
- How many drums, pallets or totes, and whether you use a forklift or drum truck.
- What your fire marshal, environmental agency or insurer requires: sump capacity, fire rating, ventilation, explosion-proof electrical, separation distances.

A common sizing rule for the spill sump is 10% of the total volume stored or the largest container, whichever is greater — see the [hazmat storage container guide](/guides/hazmat-chemical-storage-container-guide) for drum math and a worked example.

## Delivery
Both sizes are delivered by truck to your ZIP or postal code; a 40 ft unit needs a longer straight run for the truck. Prepare a level base first — see [container site prep](/guides/shipping-container-foundation-site-prep).`,
    specs: [["Lengths", "10 ft or 40 ft (standard container footprint)"], ["Outside width × height", "About 8 ft × 8 ft 6 in (40 ft high cube 9 ft 6 in)"], ["Spill containment", "Sump with grated floor, sized to your storage"], ["Drum capacity", "Depends on layout and racking — confirmed in your quote"], ["Ventilation", "Passive vents; powered exhaust on request"], ["Options", "Shelving, partitions, fire rating, explosion-proof lighting, insulation — on request"]],
  }),
  I({
    slug: "20ft-mobile-office-container-trailer", name: "20′ Mobile Office Container with Trailer", cat: "shipping-containers", cond: "New", price: 5600, img: ["c-office-trailer", "c-office-40"], tag: "Site office",
    blurb: "Insulated office container on a trailer chassis — tow it from site to site.",
    key: [["20", "ft office"], ["On", "trailer"], ["Wired", "& insulated"]],
    about: `A **mobile office container** combines a weatherproof steel container with a trailer chassis, so your site office moves with the job. Insulated, wired for lights and outlets, with a personnel door and windows; heating and A/C on request.

Used for construction site offices, security posts, project command centers and remote work camps.`,
    specs: [["Length", "20 ft"], ["Chassis", "Trailer-mounted"], ["Fit-out", "Insulation, lighting, outlets, door and window"], ["Options", "A/C / heat, desks, partitions"], ["Condition", "New"]],
    old: ["20%e2%80%b2-mobile-office-container-w-trailer", "office-container-trailer"],
  }),
  I({
    slug: "combo-office-storage-container", name: "Combo Office & Storage Container", cat: "shipping-containers", cond: "New", price: 4500, img: ["c-combo-inside"], tag: "Office + storage",
    blurb: "One container split into a finished office and a lockable storage area.",
    key: [["2", "rooms"], ["Office", "+ storage"], ["20 / 40", "ft"]],
    about: `A **combo container** puts a finished office at one end and secure storage behind a partition at the other — e.g. a 10 ft office and 10 ft store in a 20 ft unit. One delivery, one footprint, everything a small site needs.`,
    specs: [["Sizes", "20 ft or 40 ft"], ["Layout", "Office + storage with partition wall"], ["Office fit-out", "Insulation, lighting, outlets, door and window"], ["Storage", "Cargo doors with lock box"], ["Condition", "New"]],
    old: ["combo-office-and-storage-container", "affordable-combo-office-storage-units"],
  }),
  I({
    slug: "custom-container-conversions", name: "Custom Container Conversions", cat: "shipping-containers", cond: "Built to order", img: ["c-converted"], tag: "Built to order",
    blurb: "Containers converted into offices, workshops, kiosks, living space and more — built to your layout.",
    key: [["Your", "layout"], ["20 / 40", "ft"], ["Doors", "windows, power"]],
    about: `Need more than a box? We quote **custom container conversions**: extra doors and windows, insulation and interior lining, electrical, A/C, partitions, shelving and paint. Projects range from job-site offices and workshops to pop-up shops and container homes.

Send a sketch or a description of what you need and we'll come back with a layout and price.`,
    specs: [["Base unit", "20 ft or 40 ft, standard or high cube"], ["Options", "Doors, windows, insulation, electrical, HVAC, partitions, paint"], ["Price", "Quoted per project"]],
    old: ["high-end-shipping-container-homes", "luxury-shipping-container-homes-in-the-usa"],
  }),
  I({
    slug: "mobile-solar-container", name: "Mobile Solar Container Power Station", cat: "shipping-containers", cond: "New", price: 130000, img: ["c-solar"], tag: "Off-grid power",
    blurb: "Solar PV array, battery storage and inverter packed in a 20 ft container for off-grid power.",
    key: [["20", "ft"], ["PV +", "battery"], ["Off-grid", "power"]],
    about: `A **mobile solar container** is a complete off-grid power plant in a 20 ft container: fold-out solar panels, lithium battery storage, a hybrid inverter and monitoring. Used on remote construction sites, farms, telecom sites, events and emergency response.

Tell us your daily load and peak power and we confirm the right system size with your quote.`,
    specs: [["Base", "20 ft container"], ["System", "Solar PV, lithium batteries, hybrid inverter, monitoring"], ["Options", "Generator input, extra battery capacity"], ["Sizing", "Confirmed against your load in the quote"]],
    old: ["mobile-solar-container-portable-pv-power-stations"],
  }),

  // ---------------- water tanks ----------------
  I({
    slug: "10000-liter-water-tank", name: "10,000-Liter Vertical Water Tank", cat: "water-tanks", cond: "New", price: 2109, img: ["t-10000", "t-10000-yard", "t-10000-side", "t-10000-top", "t-10000-outlet"], tag: "Bulk storage",
    seoTitle: "10,000-Liter (2,640-Gallon) Vertical Water Tank — $2,109",
    seoDesc: "10,000-liter (about 2,640-gallon) vertical poly water tank with manway lid and bottom outlet for farm, site and rainwater storage. $2,109 USD, USA & Canada.",
    blurb: "Large UV-stabilized poly tank with a manway lid and bottom outlet for farm, site and rainwater storage.",
    key: [["10,000", "liters"], ["≈2,640", "US gal"], ["UV", "stabilized"]],
    about: `A **10,000-liter (about 2,640-gallon) vertical tank** in UV-stabilized polyethylene, with a screw-on manway lid on top and a threaded bottom outlet. A good all-round size for rainwater harvesting, irrigation, livestock water, construction water and backup supply.

Set it on a level, compacted base. Ask for fitting sizes and dimensions with your quote.

Need more storage in one tank? We also source a [5,500-gallon vertical tank](/item/5500-gallon-water-tank) and a [10,000-gallon vertical tank](/item/10000-gallon-water-tank) — about two and almost four times this capacity.`,
    specs: [["Capacity", "10,000 L (≈2,640 US gal)"], ["Material", "UV-stabilized polyethylene"], ["Fittings", "Top manway lid, threaded bottom outlet"], ["Color", "Black"], ["Base", "Level compacted pad or concrete"]],
    old: ["water-tank-10000l-gallon"],
  }),
  I({
    slug: "5500-gallon-water-tank", name: "5,500-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "Sourced to order", sourced: true, added: "2026-12-18", art: "vtank", color: "#343A40", tag: "Large storage",
    seoTitle: "5,500 Gallon Water Tank — Vertical Poly Storage Tank",
    seoDesc: "5,500 gallon vertical poly water tank sourced to order for farms, rainwater, livestock and fire reserve. Size, fittings and delivery quoted for USA and Canada.",
    blurb: "Large vertical poly tank for rainwater, livestock, irrigation and fire reserve — about 20,800 liters in one tank.",
    key: [["5,500", "US gal"], ["≈20,800", "liters"], ["≈102\"", "wide"]],
    about: `A **5,500-gallon vertical water tank** is one of the most popular large poly sizes in North America: big enough for a real reserve, and typically built about **102 inches (8.5 ft) in diameter**, which is the standard legal width for a load on US highways. That makes it far easier to deliver than larger tanks.

Typical uses: rainwater harvesting from a barn or shop roof, livestock and irrigation reserve, a rural fire-protection supply, construction and dust-control water, and backup water for a home or cabin on a well.

**Weight and base:** water weighs about 8.34 lb per US gallon, so a full 5,500-gallon tank holds roughly 45,900 lb of water. Set it on a level, compacted gravel or concrete pad a little wider than the tank, never on loose fill or a slope.

Tell us the use (potable or non-potable), the color you prefer (black or dark green limit algae), the fittings you need and your ZIP or postal code. See our [5,500 vs 10,000 gallon tank guide](/guides/5500-10000-gallon-water-tank-guide) and [how to choose a water storage tank](/guides/choosing-a-water-storage-tank).`,
    specs: [["Capacity", "5,500 US gal (≈20,800 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene, rotationally molded"], ["Typical size", "≈102 in diameter × 160–166 in tall (varies by maker)"], ["Typical fittings", "Threaded vented top manway, 2 in bottom outlet — confirmed in quote"], ["Weight of water", "≈45,900 lb when full"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "10000-gallon-water-tank", name: "10,000-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "Sourced to order", sourced: true, added: "2026-12-18", art: "vtank", color: "#495057", tag: "Bulk storage",
    seoTitle: "10,000 Gallon Water Tank — Vertical Poly Storage Tank",
    seoDesc: "10,000 gallon vertical poly water tank sourced to order for fire reserve, farms, rainwater and job sites. Size, fittings and delivery quoted for USA and Canada.",
    blurb: "Very large vertical poly tank — about 37,850 liters — for fire reserve, farm, rainwater and site water storage.",
    key: [["10,000", "US gal"], ["≈37,850", "liters"], ["≈140\"", "wide"]],
    about: `A **10,000-gallon vertical water tank** is the biggest single poly tank most buyers put on a farm, ranch, rural home or job site. It's often chosen for a **fire-protection reserve**, large rainwater systems, livestock water and irrigation, or as construction and process water storage.

Not to be confused with our [10,000-liter tank](/item/10000-liter-water-tank), which holds about 2,640 gallons — this one holds almost four times as much.

**Size and delivery:** typical 10,000-gallon poly tanks are about **140 inches (11.7 ft) across** and around 160 inches tall. That is wider than a standard legal load, so the tank moves as an over-dimensional shipment and the route and drop-off need planning — your quote includes delivery to your ZIP or postal code and tells you what access the truck needs.

**Weight and base:** a full tank holds roughly 83,400 lb of water (8.34 lb per gallon). It needs a level, compacted pad or concrete slab larger than the tank. In windy areas, anchor it or keep some water in it.

Tell us the use (potable, fire reserve, irrigation), color, fittings and your location. Compare sizes in our [5,500 vs 10,000 gallon tank guide](/guides/5500-10000-gallon-water-tank-guide) and read the [rural fire water tank guide](/guides/fire-protection-water-tank-rural).`,
    specs: [["Capacity", "10,000 US gal (≈37,850 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene, rotationally molded"], ["Typical size", "≈140 in diameter × ≈160 in tall (varies by maker)"], ["Typical fittings", "Threaded vented top manway, 2 in bottom outlet — confirmed in quote"], ["Weight of water", "≈83,400 lb when full"], ["Shipping", "Over-dimensional load — access confirmed in quote"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "rotomolded-water-collection-tank", name: "Rotomolded Water Collection Tank", cat: "water-tanks", cond: "New", img: ["t-rotomolded"], tag: "Rainwater",
    blurb: "Seamless one-piece poly tank for rainwater collection and general water storage.",
    key: [["One", "piece"], ["No", "seams"], ["Many", "sizes"]],
    about: `**Rotomolded tanks** are made in one seamless piece, so there are no joints to leak. They're light, rust-free and easy to place — the standard choice for rainwater collection, irrigation and livestock water. Available in a range of capacities.`,
    specs: [["Process", "Rotational molding, one-piece"], ["Material", "Polyethylene (HDPE / LLDPE)"], ["Capacity", "Range of sizes — tell us what you need"], ["Uses", "Rainwater, irrigation, livestock, backup water"]],
    old: ["rotomolded-water-collection-tanks"],
  }),
  I({
    slug: "pvc-reservoir-water-tank", name: "PVC / Poly Reservoir Water Tank", cat: "water-tanks", cond: "New", img: ["t-poly-white"], tag: "Water treatment",
    blurb: "Corrosion-resistant plastic reservoir tank for water treatment, potable water and irrigation systems.",
    key: [["Rust", "free"], ["Light", "weight"], ["Many", "sizes"]],
    about: `Plastic **reservoir tanks** don't rust or scale, which makes them a good fit for water-treatment systems, potable water, irrigation reservoirs and chemical dosing. Tell us the liquid, capacity and whether you need potable-water certification.

This is a stationary tank. To haul water on a pickup, flatbed or trailer, you need a [poly water transport tank for trucks and trailers](/item/water-transport-tank) — see our [truck and trailer water tank sizing guide](/guides/poly-water-tanks-for-trucks-trailers).`,
    updated: "2027-01-01",
    specs: [["Material", "PVC / polyethylene"], ["Uses", "Water treatment, potable water, irrigation"], ["Capacity", "Range of sizes"], ["Certification", "Potable-water rating on request"]],
    old: ["pvc-reservoir-water-tanks"],
  }),
  I({
    slug: "chemical-resistant-tank", name: "Chemical-Resistant Storage Tank", cat: "water-tanks", cond: "New", img: ["t-frp"], tag: "Chemical",
    blurb: "Fiberglass and HDPE tanks for acids, brine and process liquids such as hydrochloric acid.",
    key: [["FRP /", "HDPE"], ["Acid", "rated"], ["Process", "plants"]],
    about: `For acids and aggressive liquids you need the right material. We quote **fiberglass (FRP) and HDPE tanks** rated for hydrochloric acid, brine, fertilizers and other process liquids. Always tell us the chemical, concentration and temperature — the material and wall thickness depend on them.`,
    specs: [["Materials", "FRP fiberglass, HDPE"], ["Typical liquids", "Hydrochloric acid, brine, fertilizers, process water"], ["Required info", "Chemical, concentration, temperature, capacity"]],
    old: ["chemical-resistant-hdpe-tanks-for-hcl"],
  }),
  I({
    slug: "stainless-steel-thermocline-tank", name: "Stainless Steel Thermocline Storage Tank", cat: "water-tanks", cond: "New", img: ["t-thermocline"], tag: "Hot / chilled water",
    blurb: "Stainless tank that stores hot and cold water in layers for solar heating, HVAC and process systems.",
    key: [["304 / 316", "stainless"], ["Hot +", "cold"], ["HVAC", "& solar"]],
    about: `A **thermocline tank** stores hot and cold water in the same vessel, separated by a thin temperature layer, so you lose less energy. Stainless steel (304 or 316) resists corrosion and keeps water clean — used for solar water heating, chilled-water HVAC storage and process plants.`,
    specs: [["Material", "Stainless steel 304 / 316"], ["Uses", "Solar hot water, chilled-water HVAC, process water"], ["Sizing", "Quoted to your system"]],
    old: ["thermocline-storage-water-tanks-usa"],
  }),
  I({
    slug: "water-transport-tank", name: "Water Transport Tank (Leg Tank)", cat: "water-tanks", cond: "Sourced to order", sourced: true, added: "2026-12-15", art: "tank", color: "#F8F9FA", tag: "Water hauling",
    seoTitle: "Poly Water Transport Tank for Trucks & Trailers — Leg Tanks",
    seoDesc: "Poly water transport and leg tanks for trucks, trailers and flatbeds, sourced to order — water hauling for farms, job sites and dust control, USA and Canada.",
    updated: "2027-01-01",
    blurb: "Poly leg and transport tanks for hauling water on a pickup, trailer or flatbed — sourced to your size.",
    key: [["Leg", "tank"], ["Baffles", "available"], ["8.34", "lb per gal"]],
    about: `A **water transport tank** (often called a **leg tank**) is a horizontal poly tank with molded legs that sits on a pickup bed, trailer or flatbed. Farms, ranches, landscapers, contractors and dust-control crews use them to haul water to livestock, crops, job sites and remote cabins.

Size it against your truck or trailer first: water weighs about **8.34 lb per US gallon**, so a full tank adds a lot to your GVWR and axle loads. Larger tanks should have **baffles** to cut sloshing and keep the truck stable when braking and turning, and tanks must be strapped down. Tell us the capacity, the vehicle it goes on, potable or non-potable use and the outlet size you need. Two common sizes have set prices: the [525-gallon](/item/525-gallon-water-transport-tank) and [1,025-gallon](/item/1025-gallon-water-transport-tank) leg tanks. Our [guide to poly water tanks for trucks and trailers](/guides/poly-water-tanks-for-trucks-trailers) shows the payload math step by step; see also the [water storage tank guide](/guides/choosing-a-water-storage-tank) and [livestock water sizing](/guides/livestock-water-tank-sizing).`,
    specs: [["Type", "Horizontal poly leg / transport tank"], ["Material", "UV-stabilized polyethylene"], ["Mounting", "Pickup bed, trailer or flatbed — strapped down"], ["Baffles", "Recommended on larger tanks"], ["Weight of water", "≈8.34 lb per US gallon"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),

  I({
    slug: "500-gallon-water-tank", name: "500-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "New", price: 1050, sourced: true, added: "2026-12-30", art: "vtank", color: "#495057", tag: "US top seller",
    seoTitle: "500 Gallon Water Tank for Sale — $1,050",
    seoDesc: "New 500 gallon vertical poly water tank for homes, cabins, gardens and livestock, sourced to order at $1,050. Delivery quoted to your ZIP or postal code, USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "500-gallon vertical poly tank for homes, cabins, gardens and small livestock needs.",
    key: [["500", "US gal"], ["≈1,890", "liters"], ["48 in", "diameter"]],
    about: `A **500-gallon vertical water tank** is a frequent choice for homes, cabins, gardens and small livestock needs, and one of the best-selling poly tank sizes.

A tank this size is typically about **48 in diameter × 73 in tall**. Exact dimensions vary by maker, so your quote confirms them before you prepare the base.

**Weight and base:** water weighs about 8.34 lb per US gallon, so this tank holds roughly 4,200 lb of water when full. Set it on a level, compacted gravel or concrete pad that supports the whole bottom.

Tell us the use (potable or non-potable), color, fittings and your ZIP or postal code. Our guide on [how to choose a water storage tank](/guides/choosing-a-water-storage-tank) helps you size it.`,
    specs: [["Capacity", "500 US gal (≈1,890 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene"], ["Typical size", "≈48 in diameter × 73 in tall (varies by maker)"], ["Weight of water", "≈4,200 lb when full"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "1000-gallon-water-tank", name: "1,000-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "New", price: 1600, sourced: true, added: "2026-12-30", art: "vtank", color: "#343A40", tag: "US top seller",
    seoTitle: "1,000 Gallon Water Tank for Sale — $1,600",
    seoDesc: "New 1,000 gallon vertical poly water tank for homes, wells, irrigation and livestock, sourced to order at $1,600. Delivery quoted to your ZIP or postal code, USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "1,000-gallon vertical poly tank for homes, wells, irrigation and livestock.",
    key: [["1,000", "US gal"], ["≈3,790", "liters"], ["64 in", "diameter"]],
    about: `A **1,000-gallon vertical water tank** is one of the best-selling poly tank sizes: enough for a household backup, a well buffer or a small irrigation system without a large footprint.

A tank this size is typically about **64 in diameter × 80 in tall**. Exact dimensions vary by maker, so your quote confirms them before you prepare the base.

**Weight and base:** water weighs about 8.34 lb per US gallon, so this tank holds roughly 8,300 lb of water when full. Set it on a level, compacted gravel or concrete pad that supports the whole bottom.

Tell us the use (potable or non-potable), color, fittings and your ZIP or postal code. Our guide on [how to choose a water storage tank](/guides/choosing-a-water-storage-tank) helps you size it.`,
    specs: [["Capacity", "1,000 US gal (≈3,790 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene"], ["Typical size", "≈64 in diameter × 80 in tall (varies by maker)"], ["Weight of water", "≈8,300 lb when full"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "1500-gallon-water-tank", name: "1,500-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "New", price: 1850, sourced: true, added: "2026-12-30", art: "vtank", color: "#495057", tag: "Popular",
    seoTitle: "1,500 Gallon Water Tank for Sale — $1,850",
    seoDesc: "New 1,500 gallon vertical poly water tank for rainwater, wells and farm use, sourced to order at $1,850. Delivery quoted to your ZIP or postal code, USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "1,500-gallon vertical poly tank for rainwater, wells and farm use.",
    key: [["1,500", "US gal"], ["≈5,680", "liters"], ["93 in", "diameter"]],
    about: `A **1,500-gallon vertical water tank** is a popular mid-size choice for rainwater collection, well storage and farm use. Its low profile helps where a tall tank won't fit under a roof or gutter.

A tank this size is typically about **93 in diameter × 60 in tall**. Exact dimensions vary by maker, so your quote confirms them before you prepare the base.

**Weight and base:** water weighs about 8.34 lb per US gallon, so this tank holds roughly 12,500 lb of water when full. Set it on a level, compacted gravel or concrete pad that supports the whole bottom.

Tell us the use (potable or non-potable), color, fittings and your ZIP or postal code. Our guide on [how to choose a water storage tank](/guides/choosing-a-water-storage-tank) helps you size it.`,
    specs: [["Capacity", "1,500 US gal (≈5,680 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene"], ["Typical size", "≈93 in diameter × 60 in tall (varies by maker)"], ["Weight of water", "≈12,500 lb when full"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "2500-gallon-water-tank", name: "2,500-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "New", price: 2299, sourced: true, added: "2026-12-30", art: "vtank", color: "#343A40", tag: "US top seller",
    seoTitle: "2,500 Gallon Water Tank for Sale — $2,299",
    seoDesc: "New 2,500 gallon vertical poly water tank for wells, rainwater, livestock and fire reserve, sourced to order at $2,299. Delivery quoted to your ZIP or postal code, USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "2,500-gallon vertical poly tank for wells, rainwater, livestock and fire reserve.",
    key: [["2,500", "US gal"], ["≈9,460", "liters"], ["95 in", "diameter"]],
    about: `A **2,500-gallon vertical water tank** is one of the best-selling larger sizes for rural homes and farms, used for well storage, rainwater, livestock and a fire reserve. It ships within the 102-inch legal load width.

A tank this size is typically about **95 in diameter × 90 in tall**. Exact dimensions vary by maker, so your quote confirms them before you prepare the base.

**Weight and base:** water weighs about 8.34 lb per US gallon, so this tank holds roughly 20,800 lb of water when full. Set it on a level, compacted gravel or concrete pad that supports the whole bottom.

Tell us the use (potable or non-potable), color, fittings and your ZIP or postal code. Our guide on [how to choose a water storage tank](/guides/choosing-a-water-storage-tank) helps you size it.`,
    specs: [["Capacity", "2,500 US gal (≈9,460 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene"], ["Typical size", "≈95 in diameter × 90 in tall (varies by maker)"], ["Weight of water", "≈20,800 lb when full"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "3000-gallon-water-tank", name: "3,000-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "New", price: 2900, sourced: true, added: "2026-12-30", art: "vtank", color: "#495057", tag: "Popular",
    seoTitle: "3,000 Gallon Water Tank for Sale — $2,900",
    seoDesc: "New 3,000 gallon vertical poly water tank for farms, rural homes and irrigation, sourced to order at $2,900. Delivery quoted to your ZIP or postal code, USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "3,000-gallon vertical poly tank for farms, rural homes and irrigation.",
    key: [["3,000", "US gal"], ["≈11,360", "liters"], ["95 in", "diameter"]],
    about: `A **3,000-gallon vertical water tank** is a popular step up from 2,500 gallons for farms, rural homes and irrigation. It usually keeps the same footprint and adds height.

A tank this size is typically about **95 in diameter × 109 in tall**. Exact dimensions vary by maker, so your quote confirms them before you prepare the base.

**Weight and base:** water weighs about 8.34 lb per US gallon, so this tank holds roughly 25,000 lb of water when full. Set it on a level, compacted gravel or concrete pad that supports the whole bottom.

Tell us the use (potable or non-potable), color, fittings and your ZIP or postal code. Our guide on [how to choose a water storage tank](/guides/choosing-a-water-storage-tank) helps you size it.`,
    specs: [["Capacity", "3,000 US gal (≈11,360 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene"], ["Typical size", "≈95 in diameter × 109 in tall (varies by maker)"], ["Weight of water", "≈25,000 lb when full"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "5000-gallon-water-tank", name: "5,000-Gallon Vertical Poly Water Tank", cat: "water-tanks", cond: "New", price: 5400, sourced: true, added: "2026-12-30", art: "vtank", color: "#343A40", tag: "US top seller",
    seoTitle: "5,000 Gallon Water Tank for Sale — $5,400",
    seoDesc: "New 5,000 gallon vertical poly water tank for farms, fire reserve and job sites, sourced to order at $5,400. Delivery quoted to your ZIP or postal code, USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "5,000-gallon vertical poly tank for farms, fire reserve and job sites.",
    key: [["5,000", "US gal"], ["≈18,930", "liters"], ["102 in", "diameter"]],
    about: `A **5,000-gallon vertical water tank** is a best-selling bulk size for farms, fire reserve, irrigation and construction water. The tall version stays at about 102 inches wide, which makes delivery simpler than the low-profile shape.

A tank this size is typically about **102 in diameter × 152–158 in tall, or about 141 in × 86–92 in in the low-profile shape**. Exact dimensions vary by maker, so your quote confirms them before you prepare the base.

**Weight and base:** water weighs about 8.34 lb per US gallon, so this tank holds roughly 41,700 lb of water when full. Set it on a level, compacted gravel or concrete pad that supports the whole bottom.

Tell us the use (potable or non-potable), color, fittings and your ZIP or postal code. Our guide on [how to choose a water storage tank](/guides/choosing-a-water-storage-tank) helps you size it.`,
    specs: [["Capacity", "5,000 US gal (≈18,930 L)"], ["Type", "Vertical, flat bottom"], ["Material", "UV-stabilized polyethylene"], ["Typical size", "≈102 in diameter × 152–158 in tall, or about 141 in × 86–92 in in the low-profile shape (varies by maker)"], ["Weight of water", "≈41,700 lb when full"], ["Use", "Potable or non-potable — tell us which"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "525-gallon-water-transport-tank", name: "525-Gallon Water Transport Tank (Leg Tank)", cat: "water-tanks", cond: "New", price: 1299, sourced: true, added: "2026-12-30", art: "tank", color: "#F8F9FA", tag: "Water hauling",
    seoTitle: "525 Gallon Water Hauling Leg Tank — $1,299",
    seoDesc: "New 525 gallon poly leg tank for hauling water on trailers and flatbeds, sourced to order at $1,299. Delivery quoted across the USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "525-gallon horizontal poly leg tank for trailers and flatbed trucks.",
    key: [["525", "US gal"], ["71 in", "long"], ["≈4,400", "lb full load"]],
    about: `A **525-gallon leg tank** is a horizontal poly tank with molded legs, made to haul water on a vehicle. Farms, ranches, landscapers and dust-control crews use this size on trailers and flatbed trucks.

It is typically about **71 in long × 49 in wide × 54 in high** and weighs around 139 lb empty. A full load is another **4,400 lb of water**, so check the payload, GVWR and axle ratings of your truck or trailer before you choose. Strap the tank down, and ask about baffles if you'll drive with it partly full.

Tell us the vehicle, potable or non-potable use and outlet size. For other capacities, see the [water transport tank](/item/water-transport-tank) page.`,
    specs: [["Capacity", "525 US gal (≈1,990 L)"], ["Type", "Horizontal poly leg tank"], ["Typical size", "≈71 in long × 49 in wide × 54 in high (varies by maker)"], ["Empty weight", "≈139 lb"], ["Weight of water", "≈4,400 lb when full"], ["Mounting", "Trailer or flatbed — strapped down"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "1025-gallon-water-transport-tank", name: "1,025-Gallon Water Transport Tank (Leg Tank)", cat: "water-tanks", cond: "New", price: 2399, sourced: true, added: "2026-12-30", art: "tank", color: "#F8F9FA", tag: "Water hauling",
    seoTitle: "1,025 Gallon Water Hauling Leg Tank — $2,399",
    seoDesc: "New 1,025 gallon poly leg tank for hauling water on trailers and flatbeds, sourced to order at $2,399. Delivery quoted across the USA and Canada.",
    priceNote: "Price for the tank only, before delivery and taxes. Extra fittings are quoted separately.",
    blurb: "1,025-gallon horizontal poly leg tank for heavier trailers and flatbed trucks.",
    key: [["1,025", "US gal"], ["139 in", "long"], ["≈8,500", "lb full load"]],
    about: `A **1,025-gallon leg tank** is a horizontal poly tank with molded legs, made to haul water on a vehicle. Farms, ranches, landscapers and dust-control crews use this size on heavier trailers and flatbed trucks.

It is typically about **139 in long × 49 in wide × 54 in high** and weighs around 310 lb empty. A full load is another **8,500 lb of water**, so check the payload, GVWR and axle ratings of your truck or trailer before you choose. Strap the tank down, and ask about baffles if you'll drive with it partly full.

Tell us the vehicle, potable or non-potable use and outlet size. For other capacities, see the [water transport tank](/item/water-transport-tank) page.`,
    specs: [["Capacity", "1,025 US gal (≈3,880 L)"], ["Type", "Horizontal poly leg tank"], ["Typical size", "≈139 in long × 49 in wide × 54 in high (varies by maker)"], ["Empty weight", "≈310 lb"], ["Weight of water", "≈8,500 lb when full"], ["Mounting", "Trailer or flatbed — strapped down"], ["Condition", "New — sourced to order"]],
  }),

  // ---------------- truck tires ----------------
  I({
    slug: "11r22-5-295-75r22-5-truck-tires", name: "11R22.5 & 295/75R22.5 Truck Tires", cat: "truck-tires", cond: "New", img: ["tire-wide", "x-truck-tires-stacked"], tag: "Most used size",
    blurb: "The two most common Class 8 sizes — steer, drive and trailer treads for long-haul and regional fleets.",
    key: [["22.5\"", "rim"], ["Steer", "drive, trailer"], ["Bulk", "pricing"]],
    about: `**11R22.5** and **295/75R22.5** are the sizes most US and Canadian tractors and trailers run. Both fit a 22.5 × 8.25 rim; 11R22.5 is slightly taller with a stronger sidewall, 295/75R22.5 is a lower-profile radial with good fuel economy.

We quote steer (rib), drive (lug) and trailer treads by the set, pallet or trailer load. See our [tire size guide](/guides/truck-tire-sizes-explained) before mixing sizes.`,
    specs: [["Sizes", "11R22.5, 295/75R22.5"], ["Positions", "Steer, drive, trailer, all-position"], ["Load range", "G (14 ply) and H (16 ply)"], ["Rim", "22.5 × 8.25"], ["Marking", "DOT"]],
    old: ["commercial-truck-tire-11r22-5", "tbr-tire-75-r-22-5"],
  }),
  I({
    slug: "295-80r22-5-truck-tires", name: "295/80R22.5 Commercial Truck Tires", cat: "truck-tires", cond: "New", img: ["tire-steer", "x-tread-stack"], tag: "Heavy load",
    blurb: "Taller-sidewall 22.5-inch radial for heavy regional work, trailers and mixed service.",
    key: [["295", "mm wide"], ["80", "series"], ["22.5\"", "rim"]],
    about: `**295/80R22.5** has a taller sidewall than 295/75R22.5 for extra load capacity and ride comfort. Common on heavy regional tractors, trailers, buses and mixed-service trucks. Quoted by the set or in bulk.`,
    specs: [["Size", "295/80R22.5"], ["Width", "295 mm"], ["Aspect ratio", "80"], ["Construction", "Radial, tubeless"], ["Positions", "Steer, drive, trailer"], ["Marking", "DOT"]],
    old: ["commercial-truck-tires-295-80r22-5"],
  }),
  I({
    slug: "315-80r22-5-truck-tires", name: "315/80R22.5 Heavy-Duty Truck Tires", cat: "truck-tires", cond: "New", img: ["x-drive-tread", "x-tire-stacks"], tag: "Vocational",
    blurb: "Wide, high-load 22.5-inch radial for dump trucks, mixers and heavy steer axles.",
    key: [["315", "mm wide"], ["High", "load"], ["On / off", "road"]],
    about: `**315/80R22.5** is the go-to size for heavy steer axles and vocational trucks — dump trucks, mixers and construction vehicles that run on and off the road. Wider footprint and higher load capacity than 295 sizes.`,
    specs: [["Size", "315/80R22.5"], ["Width", "315 mm"], ["Aspect ratio", "80"], ["Construction", "Radial, tubeless"], ["Uses", "Heavy steer, dump trucks, mixers, mixed service"], ["Marking", "DOT"]],
    old: ["heavy-duty-truck-tires-315-80r22-5"],
  }),
  I({
    slug: "11r24-5-truck-tires", name: "11R24.5 Truck Tires", cat: "truck-tires", cond: "New", price: 329, sourced: true, added: "2026-12-30", img: ["x-truck-tires-stacked", "x-tread-stack"], tag: "US top seller",
    seoTitle: "11R24.5 Truck Tires for Sale — $329 Each",
    seoDesc: "New 11R24.5 commercial truck tires, 16 ply, sourced to order at $329 each. Steer, drive and trailer treads by the set or pallet, USA and Canada.",
    priceNote: "Price per tire for a value-brand tire, before delivery, taxes and any federal excise tax. Premium brands are quoted separately.",
    blurb: "The third most common US replacement truck tire size — tall 24.5-inch radial for long-haul and heavy work.",
    key: [["24.5\"", "rim"], ["16", "ply"], ["Per tire", "pricing"]],
    about: `**11R24.5** is the third most common replacement truck tire size in the US, after 295/75R22.5 and 11R22.5. You'll find it on long-haul tractors, logging and heavy regional trucks that run 24.5-inch wheels.

It does not fit a 22.5-inch rim, so check the sidewall of your current tires first. If you run 22.5s, see [11R22.5 and 295/75R22.5](/item/11r22-5-295-75r22-5-truck-tires).

Tell us the axle position, tread type and quantity. Our [tire size guide](/guides/truck-tire-sizes-explained) explains how the sizes compare.`,
    specs: [["Size", "11R24.5"], ["Ply rating", "16 ply (load range H)"], ["Rim diameter", "24.5 in"], ["Positions", "Steer, drive, trailer, all-position"], ["Construction", "Radial, tubeless"], ["Marking", "DOT"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "225-70r19-5-truck-tires", name: "225/70R19.5 Truck Tires", cat: "truck-tires", cond: "New", price: 149, sourced: true, added: "2026-12-30", img: ["x-tread-stack", "x-tire-stacks"], tag: "US top seller",
    seoTitle: "225/70R19.5 Truck Tires for Sale — $149 Each",
    seoDesc: "New 225/70R19.5 medium-duty truck tires, 14 ply, sourced to order at $149 each. For box trucks, tow trucks and dually chassis, USA and Canada.",
    priceNote: "Price per tire for a value-brand tire, before delivery, taxes and any federal excise tax. Premium brands are quoted separately.",
    blurb: "The standard medium-duty size for box trucks, tow trucks and dually chassis — 14 ply, sold per tire.",
    key: [["19.5\"", "rim"], ["14", "ply"], ["Medium", "duty"]],
    about: `**225/70R19.5** is the most common medium-duty replacement size in the US. It's fitted to many box trucks, delivery trucks, tow trucks, motorhomes and dually chassis cabs.

Most trucks in this class run six tires, so tell us whether you need a full set or only one axle, and whether you want an all-position rib or a drive tread.

Shopping for the truck too? See the [26 ft box truck](/item/26ft-box-truck), and check our [tire size guide](/guides/truck-tire-sizes-explained) before you order.`,
    specs: [["Size", "225/70R19.5"], ["Ply rating", "14 ply (load range G)"], ["Rim diameter", "19.5 in"], ["Positions", "All-position, drive"], ["Uses", "Box trucks, delivery, tow trucks, motorhomes"], ["Marking", "DOT"], ["Condition", "New — sourced to order"]],
  }),
  I({
    slug: "275-80r22-5-truck-tires", name: "275/80R22.5 Truck Tires", cat: "truck-tires", cond: "New", price: 399, sourced: true, added: "2026-12-30", img: ["x-tire-stacks", "x-truck-tires-stacked"], tag: "Popular",
    seoTitle: "275/80R22.5 Truck Tires for Sale — $399 Each",
    seoDesc: "New 275/80R22.5 commercial truck tires, 16 ply, sourced to order at $399 each. Steer, drive and trailer treads by the set or pallet, USA and Canada.",
    priceNote: "Price per tire for a value-brand tire, before delivery, taxes and any federal excise tax. Premium brands are quoted separately.",
    blurb: "A top-five US replacement size for highway tractors, trailers and buses — 16 ply, sold per tire.",
    key: [["22.5\"", "rim"], ["16", "ply"], ["Highway", "service"]],
    about: `**275/80R22.5** is one of the five most common replacement truck tire sizes in the US. It's used on highway tractors, trailers and buses with 22.5-inch wheels.

It is close in size to 295/75R22.5, but don't mix the two on the same axle. Match the size, load range and tread on your door placard and current tires.

Tell us the axle position and quantity. See our [tire size guide](/guides/truck-tire-sizes-explained) and [steer, drive and trailer positions guide](/guides/steer-drive-trailer-tire-positions).`,
    specs: [["Size", "275/80R22.5"], ["Ply rating", "16 ply (load range H)"], ["Rim diameter", "22.5 in"], ["Positions", "Steer, drive, trailer, all-position"], ["Construction", "Radial, tubeless"], ["Marking", "DOT"], ["Condition", "New — sourced to order"]],
  }),
];

export const BY_SLUG = new Map(ITEMS.map((i) => [i.slug, i]));
export const inCat = (cat: string) => ITEMS.filter((i) => i.cat === cat);
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Heavy machinery we source on request (no listing yet). */
export const MACHINERY = ["Excavators", "Wheel loaders", "Bulldozers", "Backhoe loaders", "Skid steers", "Motor graders", "Articulated dump trucks", "Rollers & compactors", "Lowboy & flatbed trailers"];
