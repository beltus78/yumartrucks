// Inventory. Slugs are permanent URLs (/inventory/<cat>, /item/<slug>) — never rename one;
// add a redirect in src/redirects.ts if one must change.
// Prices are the owner's. Never invent a price: leave `price` out and the item shows "Price on request".
// Truck listings never carry a dealer name, VIN or stock number (owner's rule, Dec 9, 2026).

export const img = (name: string) => `/img/${name}.webp`;

export type Cat = { slug: string; name: string; short: string; line: string; title: string; h1: string; intro: string; img: string; body: string; unit: string };
export const CATS: Cat[] = [
  {
    slug: "trucks-equipment", line: "Kenworth trucks, dump chassis & trailers", name: "Trucks & heavy equipment", short: "Trucks", img: "x-dump-truck", unit: "unit",
    title: "Commercial Trucks & Heavy Equipment for Sale — USA & Canada",
    h1: "Trucks & heavy equipment",
    intro: "Class 6–8 Kenworth day cabs, dump trucks, box trucks, custom sleepers and drop-deck trailers — plus excavators, loaders and dozers sourced on request.",
    body: "Every unit is listed with its real build: engine, horsepower, transmission, axle ratings, wheelbase and tires. Pick a truck, send a quote request, and we confirm availability, condition photos and delivery to your yard in the US or Canada before you pay anything.",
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
    intro: "Vertical poly tanks, rotomolded collection tanks, fiberglass and chemical-resistant tanks and stainless steel thermocline tanks for farms, sites and plants.",
    body: "Tanks for rainwater collection, irrigation, livestock, fire reserve, construction water and process water. Tell us the capacity, the liquid you're storing and where the tank will sit — we confirm the right material and fittings before you order.",
  },
  {
    slug: "truck-tires", line: "11R22.5 · 295/75 · 295/80 · 315/80", name: "Truck tires", short: "Tires", img: "x-truck-tires-stacked", unit: "tire",
    title: "Commercial Truck Tires — 11R22.5, 295/75R22.5, 295/80R22.5, 315/80R22.5",
    h1: "Commercial truck tires",
    intro: "Steer, drive and trailer radial tires in the 22.5-inch sizes fleets run most — by the set, the pallet or the trailer load.",
    body: "Tell us the size, axle position, load range and quantity. We quote new DOT-marked tires for US and Canadian roads, by the set or in bulk for fleets and tire shops.",
  },
];
export const CAT_BY = new Map(CATS.map((c) => [c.slug, c]));

export type Art = "daycab" | "dump" | "box" | "sleeper" | "trailer";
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
    blurb: "Steel storage unit for flammable and hazardous materials with spill containment and ventilation.",
    key: [["Spill", "sump"], ["Vented", "walls"], ["Lockable", "doors"]],
    about: `A **hazmat storage container** keeps fuels, solvents, paints and chemicals separate from your other stock. Typical features: a built-in spill containment sump under a grated floor, passive or powered ventilation, lockable doors and optional shelving.

Storage rules depend on what you store and your local fire code — tell us the materials and quantities and we confirm the right build before you order.`,
    specs: [["Length", "20 ft"], ["Spill containment", "Integrated sump with grated floor"], ["Ventilation", "Vents; powered options on request"], ["Options", "Shelving, explosion-proof lighting, fire rating — on request"], ["Condition", "New"]],
    old: ["20%e2%80%b2-hazmat-storage-container", "hazmat-storage-container"],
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
    blurb: "Large UV-stabilized poly tank with a manway lid and bottom outlet for farm, site and rainwater storage.",
    key: [["10,000", "liters"], ["≈2,640", "US gal"], ["UV", "stabilized"]],
    about: `A **10,000-liter (about 2,640-gallon) vertical tank** in UV-stabilized polyethylene, with a screw-on manway lid on top and a threaded bottom outlet. A good all-round size for rainwater harvesting, irrigation, livestock water, construction water and backup supply.

Set it on a level, compacted base. Ask for fitting sizes and dimensions with your quote.`,
    specs: [["Capacity", "10,000 L (≈2,640 US gal)"], ["Material", "UV-stabilized polyethylene"], ["Fittings", "Top manway lid, threaded bottom outlet"], ["Color", "Black"], ["Base", "Level compacted pad or concrete"]],
    old: ["water-tank-10000l-gallon"],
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
    about: `Plastic **reservoir tanks** don't rust or scale, which makes them a good fit for water-treatment systems, potable water, irrigation reservoirs and chemical dosing. Tell us the liquid, capacity and whether you need potable-water certification.`,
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
];

export const BY_SLUG = new Map(ITEMS.map((i) => [i.slug, i]));
export const inCat = (cat: string) => ITEMS.filter((i) => i.cat === cat);
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Heavy machinery we source on request (no listing yet). */
export const MACHINERY = ["Excavators", "Wheel loaders", "Bulldozers", "Backhoe loaders", "Skid steers", "Motor graders", "Articulated dump trucks", "Rollers & compactors", "Lowboy & flatbed trailers"];
