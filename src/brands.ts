// US truck brands — served at /brands and /brands/<slug>. Slugs are permanent URLs.
// Yumar is an independent seller: never claim to be an authorized/franchised dealer for any brand.
// Photos are from Wikimedia Commons under CC BY-SA — keep the credit (photo, by, licence, page) with each image.

export type Brand = {
  slug: string; name: string; short: string; parent: string; base: string;
  img: string; credit: { by: string; lic: string; licUrl: string; page: string; what: string };
  tagline: string; intro: string;
  models: [string, string, string][]; // model, class/type, typical work
  known: string[]; // what the brand is known for
  inventory?: string; // prefix used to find matching listings by name
  seoTitle?: string; // <title> override (≤ 65 chars)
  seoDesc?: string; // meta description override (140–160 chars)
  h1?: string; // H1 override (default "<name> trucks for sale")
  more?: string; // extra sections (mini markdown, see content.ts md) shown after the models table
  faq?: [string, string][]; // extra FAQ entries, shown before the shared ones
  updated?: string; // YYYY-MM-DD, sitemap lastmod when the brand copy changes
};

const SA4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const SA3 = "https://creativecommons.org/licenses/by-sa/3.0/";

export const BRANDS: Brand[] = [
  {
    slug: "kenworth", name: "Kenworth", short: "Kenworth", parent: "PACCAR", base: "Kirkland, Washington",
    img: "brand-kenworth", credit: { by: "Elise240SX", lic: "CC BY-SA 4.0", licUrl: SA4, page: "https://commons.wikimedia.org/wiki/File:2022_Kenworth_T680_in_White,_Front_Right,_10-05-2022.jpg", what: "2022 Kenworth T680" },
    tagline: "The Kenworth T680, T880 and W900 — on our lot and on request.",
    intro: "Kenworth builds Class 5–8 trucks for long haul, regional, vocational and medium-duty work, and is part of PACCAR together with Peterbilt. Most units run PACCAR MX-13 or PX engines, with Cummins options on many models.",
    models: [
      ["T680", "Class 8 on-highway", "Long haul and regional freight; the aerodynamic flagship"],
      ["T880", "Class 8 vocational", "Dump, mixer, heavy haul and lowboy work"],
      ["W900", "Class 8 long-hood", "Owner-operators and custom sleepers"],
      ["W990", "Class 8 long-hood", "Modern long-hood highway tractor"],
      ["T380 / T480", "Class 7–8 medium duty", "Dump bodies, municipal, local delivery"],
      ["T280", "Class 6–7 medium duty", "Box trucks, service and utility bodies"],
      ["K270E / T680E", "Battery electric", "Urban delivery, drayage and regional routes"],
    ],
    known: ["Driver comfort and resale value", "PACCAR MX-13 engines and TX-12 automated transmissions", "Wide vocational range from dump to heavy haul"],
    inventory: "Kenworth",
  },
  {
    slug: "peterbilt", name: "Peterbilt", short: "Peterbilt", parent: "PACCAR", base: "Denton, Texas",
    img: "brand-peterbilt", credit: { by: "Agnieszka Kwiecień, Nova", lic: "CC BY-SA 4.0", licUrl: SA4, page: "https://commons.wikimedia.org/wiki/File:Peterbilt_579_Lone_Pine_2018-04-07_California_01.jpg", what: "Peterbilt 579" },
    tagline: "Peterbilt 579, 589, 567 and medium-duty trucks — sourced to your spec.",
    intro: "Peterbilt builds its heavy-duty trucks in Denton, Texas, and shares PACCAR engines and transmissions with Kenworth. The long-hood Model 589 replaced the classic 389, and the 579 is its flagship highway tractor.",
    models: [
      ["Model 579", "Class 8 on-highway", "Long haul, regional and fleet tractors"],
      ["Model 589", "Class 8 long-hood", "Premium owner-operator, heavy haul and car carrier"],
      ["Model 567", "Class 8 vocational", "Dump, mixer, hydrovac, plow and heavy haul"],
      ["Model 548 / 537 / 536", "Class 6–8 medium duty", "Box, flatbed, dump and service bodies"],
      ["Model 520", "Class 8 low cab-forward", "Refuse and recycling"],
      ["579EV / 567EV / 220EV", "Battery electric", "Drayage, regional and urban routes"],
    ],
    known: ["Classic long-hood styling and strong resale", "PACCAR MX-13 or Cummins X15 power", "Vocational chassis ready for body upfit"],
    inventory: "Peterbilt",
  },
  {
    slug: "mack", name: "Mack Trucks", short: "Mack", parent: "Volvo Group", base: "Greensboro, North Carolina",
    img: "brand-mack", credit: { by: "Mr.choppers", lic: "CC BY-SA 3.0", licUrl: SA3, page: "https://commons.wikimedia.org/wiki/File:2025_Mack_Anthem_6x4_tractor_(Stand_Up_Sleeper)_in_Lacquer_Red,_front_right.jpg", what: "2025 Mack Anthem" },
    tagline: "Mack Anthem, Pioneer, Granite and Keystone — highway and vocational.",
    intro: "Mack Trucks is part of the Volvo Group and builds its trucks in Pennsylvania. The lineup now covers the Pioneer and Anthem for highway work, the Granite and new Keystone (successor to the Pinnacle) for vocational work, and the MD and LR for medium duty and refuse.",
    models: [
      ["Pioneer", "Class 8 on-highway", "Long haul with an aerodynamic sleeper"],
      ["Anthem", "Class 8 highway / regional", "Regional haul and day-cab tractors"],
      ["Granite", "Class 8 vocational", "Dump, mixer, plow and construction"],
      ["Keystone (formerly Pinnacle)", "Class 8 vocational tractor", "Heavy haul, logging, agriculture and construction"],
      ["MD Series", "Class 6–7 medium duty", "Box, flatbed and service bodies"],
      ["LR / LR Electric", "Low-entry cab-over", "Refuse and recycling"],
    ],
    known: ["Mack MP engines and mDRIVE automated transmissions", "Tough vocational chassis", "Strong in construction and refuse"],
    inventory: "Mack",
  },
  {
    slug: "freightliner", name: "Freightliner", short: "Freightliner", parent: "Daimler Truck North America", base: "Portland, Oregon",
    img: "brand-freightliner", credit: { by: "Oleg Yunakov", lic: "CC BY-SA 4.0", licUrl: SA4, page: "https://commons.wikimedia.org/wiki/File:Freightliner_Cascadia.jpg", what: "Freightliner Cascadia" },
    tagline: "Freightliner Cascadia, M2 and SD trucks — the most common fleet trucks in America.",
    intro: "Freightliner is the largest heavy-truck brand in North America and part of Daimler Truck North America, alongside Western Star. The Cascadia is the best-known highway tractor in US fleets, and the M2 and SD Plus trucks cover medium-duty and severe-duty work.",
    models: [
      ["Cascadia (5th gen)", "Class 8 on-highway", "Long haul and regional fleets"],
      ["eCascadia", "Battery electric", "Drayage and regional routes"],
      ["M2 106 Plus / M2 112 Plus", "Class 6–8 medium duty", "Box, flatbed, dump, tanker and tractors"],
      ["108SD Plus", "Severe duty", "Dump, plow, crane and utility"],
      ["114SD Plus", "Severe duty", "Mixer, dump, heavy haul and sewer vac"],
      ["eM2", "Battery electric medium duty", "Urban delivery and pickup routes"],
    ],
    known: ["Detroit DD13/DD15 engines and DT12 automated transmissions", "Easy parts and service availability nationwide", "Huge used-truck market"],
    inventory: "Freightliner",
    seoTitle: "Freightliner Trucks for Sale — Cascadia, M2 106, 114SD",
    seoDesc: "Freightliner trucks for sale, new and used: Cascadia tractors, M2 106 box trucks, 108SD and 114SD dump and mixer chassis. Delivered across the USA and Canada.",
    h1: "Freightliner trucks for sale — Cascadia, M2 106, 114SD",
    updated: "2026-12-25",
    more: `## Freightliner models we source on request
Freightliner trucks are built by Daimler Truck North America, so you will also see them searched as "Daimler Freightliner trucks". We are an independent seller: we don't hold a franchise, we find the unit that matches your spec. The [Freightliner Cascadia](/item/freightliner-cascadia) has its own listing; every other model below is sourced on request through the [quote form](/quote?brand=freightliner#other), with current photos and a delivered price before you commit.

| Model | Cabs (BBC) | Engines (by build) | Typical bodies and work |
|---|---|---|---|
| Cascadia | Day cab; 48, 60 and 72 in sleepers | Detroit DD13 / DD15; Cummins X15 | Highway and regional tractors, drayage |
| M2 106 Plus | Day 106 in, extended 132 in, crew 154 in | Cummins B6.7 or L9 (200–360 hp) | Box, flatbed, stake, tow, utility, refuse, light dump |
| 108SD Plus | Day 108 in, extended 134 in, crew 156 in | Cummins B6.7 or L9 (220–380 hp) | Dump, plow, crane, utility, municipal |
| 114SD Plus | Day 114 in, extended 140 in, crew 162 in | Detroit DD13; Cummins X12 or L9 (260–525 hp) | Mixer, dump, roll-off, heavy haul |

Cab and engine figures are from Freightliner's current model specifications; older used trucks may have different engines (for example earlier Detroit or Cummins families). Every unit we quote comes with its own build sheet, so you see the exact engine, transmission, axle ratings and wheelbase of the truck you are buying.

### Freightliner Cascadia: day cab or sleeper
The Cascadia is the fleet tractor most buyers ask about. Day cabs suit local and regional runs where the driver is home each night; the 48, 60 and 72 in sleepers are for over-the-road work. Most late-model units pair a Detroit DD13 or DD15 with the Detroit DT12 automated transmission. Not sure which cab you need? Read our [day cab vs sleeper guide](/guides/day-cab-vs-sleeper-truck).

### Freightliner M2 106: the medium-duty workhorse
The M2 106 Plus is rated from Class 6 to Class 8 (up to 66,000 lb GVWR, depending on build), with Allison automatic or Eaton manual transmissions. The most requested build is a 26 ft box truck under 26,001 lb GVWR, which a driver without a CDL can operate in the US — see our [26 ft box truck listing](/item/26ft-box-truck) and the [box truck buying guide](/guides/box-truck-buying-guide). Tell us the body length, door type, liftgate and GVWR you need.

### Freightliner 108SD and 114SD: severe-duty chassis
The SD trucks are Freightliner's vocational range. The 108SD Plus is the lighter one (up to 69,000 lb GVWR, depending on build) and is common as a single-axle dump, plow or crane truck. The 114SD Plus is the heavy one: Detroit DD13 power with the DT12-V automated transmission or Allison and Eaton options, tandem drives up to 58,000 lb, a tridem drive option and a front axle that can be set forward or set back to suit bridge-law weight on your route. It is the usual Freightliner for a concrete mixer, tandem or tri-axle dump, or a heavy-haul tractor. Our [dump truck chassis buying guide](/guides/dump-truck-chassis-buying-guide) explains which axle layout and ratings fit your loads.

## What to check on a used Freightliner
We send condition photos and a walk-around video for every unit we quote. Before you approve one, ask for (or let us check):

- **Engine records** — oil analysis if available, overhead adjustment, and any aftertreatment (DPF, SCR, EGR) repairs with dates.
- **Transmission** — on DT12 trucks, a clean shift log and no stored fault codes; on manual trucks, clutch condition.
- **Frame and suspension** — cracks or welds near spring hangers and crossmembers, especially on dump and mixer chassis.
- **PTO and hydraulics** on vocational trucks — hoist, pump and lines.
- **Tires and brakes** — tread depth on steer and drive positions; see our guide to [steer, drive and trailer tire positions](/guides/steer-drive-trailer-tire-positions).
- **Paperwork** — title, maintenance history and the emission label matching the engine.

Our full [used semi truck inspection checklist](/guides/used-semi-truck-inspection-checklist) covers each step. Buying for Canada? Read [importing a truck from the USA to Canada](/guides/import-truck-from-usa-to-canada) before you sign.`,
    faq: [
      ["Which Freightliner trucks can you get?", "We source the Cascadia (day cab and sleeper), M2 106 and M2 112, 108SD and 114SD, new or used. Send the model, year range, engine, transmission, axles and body you need, and we quote available units with photos and the delivered price."],
      ["Do you have Freightliner trucks on your lot?", "Freightliner trucks are sourced to order: we find a unit that matches your spec instead of selling only what is parked on a lot. Availability, condition photos and the delivered price are confirmed in your written quote."],
    ],
  },
  {
    slug: "international", name: "International Trucks", short: "International", parent: "Traton Group", base: "Lisle, Illinois",
    img: "brand-international", credit: { by: "MarcelX42", lic: "CC BY-SA 4.0", licUrl: SA4, page: "https://commons.wikimedia.org/wiki/File:International_LT625_6x4_-_Front_and_left_side_IAA_2018.jpg", what: "International LT625" },
    tagline: "International LT, RH, HX, HV, MV and CV trucks — highway to severe duty.",
    intro: "International (formerly Navistar) is part of the Traton Group and builds trucks in San Antonio, Texas and Springfield, Ohio. Its S13 Integrated Powertrain is now offered in the LT, RH, HX and HV Series.",
    models: [
      ["LT Series", "Class 8 on-highway", "Long haul sleeper and day-cab tractors"],
      ["RH Series", "Class 8 regional", "Regional haul and pickup-and-delivery"],
      ["HX Series", "Class 8 severe duty", "Dump, mixer, heavy haul and construction"],
      ["HV Series", "Class 7–8 vocational", "Dump, plow, utility and municipal"],
      ["MV / eMV Series", "Class 6–7 medium duty", "Box, flatbed and service bodies; eMV is electric"],
      ["CV Series", "Class 4–5", "Landscaping, service and light dump bodies"],
    ],
    known: ["S13 Integrated Powertrain and T14 transmission", "Full range from Class 4 to Class 8", "Popular with municipal and construction fleets"],
    inventory: "International",
  },
  {
    slug: "western-star", name: "Western Star", short: "Western Star", parent: "Daimler Truck North America", base: "Portland, Oregon (built in Cleveland, North Carolina)",
    img: "brand-western-star", credit: { by: "Mr.choppers", lic: "CC BY-SA 3.0", licUrl: SA3, page: "https://commons.wikimedia.org/wiki/File:2015_Western_Star_4900_dump_truck_in_red,_front_left.jpg", what: "2015 Western Star 4900 dump truck" },
    tagline: "Western Star 47X, 49X and the classic 4900 — built for tough jobs.",
    intro: "Western Star is Daimler Truck North America's premium vocational brand. Its X-Series trucks — the 47X and 49X — replaced the long-running 4700 and 4900, and the 57X highway truck has now been retired, so used 4900 and 5700XE units remain popular on the secondhand market.",
    models: [
      ["49X", "Class 8 vocational", "Heavy haul, dump, logging and construction"],
      ["47X", "Class 8 vocational", "Weight-sensitive mixer and bulk haul work"],
      ["57X (retired)", "Class 8 on-highway", "Available used"],
      ["4900 / 4700 (previous gen)", "Class 8 vocational", "Available used — dump, mixer and heavy haul"],
      ["5700XE (previous gen)", "Class 8 on-highway", "Available used"],
    ],
    known: ["Rugged frames and twin-steer options", "Detroit engines and Allison or DT12 transmissions", "Strong resale in heavy haul and logging"],
    inventory: "Western Star",
  },
  {
    slug: "autocar", name: "Autocar", short: "Autocar", parent: "Autocar LLC (privately owned)", base: "Hagerstown, Indiana",
    img: "brand-autocar", credit: { by: "Sedimentary", lic: "CC BY-SA 4.0", licUrl: SA4, page: "https://commons.wikimedia.org/wiki/File:2017_Autocar_ACX_truck_with_a_front-loader_body.jpg", what: "2017 Autocar ACX" },
    tagline: "Autocar ACX, ACMD, DC-64 and terminal tractors — severe-duty specialists.",
    intro: "Autocar builds only vocational trucks — refuse, construction and terminal tractors — and traces its history back to 1897. Its cab-overs are a common sight on US garbage and recycling routes.",
    models: [
      ["ACX Xpeditor", "Class 8 cab-over", "Refuse, recycling and road maintenance"],
      ["ACMD Xpert", "Class 6–8 cab-over", "Refuse and road maintenance; Class 6 non-CDL option"],
      ["DC-64R / DC-64D / DC-64M / DC-64P", "Class 8 conventional", "Refuse, dump, mixer and concrete pump"],
      ["ACTT / E-ACTT", "Terminal tractor", "Yard, port and distribution-center switching"],
    ],
    known: ["Purpose-built severe-duty chassis", "Excellent visibility for refuse work", "Cummins power across the range"],
  },
  {
    slug: "ford", name: "Ford Trucks", short: "Ford", parent: "Ford Motor Company", base: "Dearborn, Michigan",
    img: "brand-ford", credit: { by: "Elise240SX", lic: "CC BY-SA 4.0", licUrl: SA4, page: "https://commons.wikimedia.org/wiki/File:2009_Ford_F-750_in_Oxford_White,_Front_Right,_05-22-2022.jpg", what: "2009 Ford F-750" },
    tagline: "Ford F-650 and F-750 medium-duty trucks and Super Duty work trucks.",
    intro: "Ford's commercial range runs from Super Duty pickups and chassis cabs up to the F-650 and F-750 medium-duty trucks. The F-650/F-750 offers a 7.3L V8 gas engine or a 6.7L Power Stroke diesel, which makes it a popular choice for non-CDL and light vocational work.",
    models: [
      ["F-750", "Class 7 medium duty", "Dump, box, flatbed, aerial lift and service bodies"],
      ["F-650", "Class 6 medium duty", "Box, landscape, tow and service bodies"],
      ["F-600 / F-550 Super Duty chassis cab", "Class 5–6", "Dump, service, tow and utility bodies"],
      ["F-250 to F-450 Super Duty", "Class 2–4 pickup", "Crew trucks and towing"],
    ],
    known: ["Gas or diesel choice in medium duty", "Huge parts and service network", "Easy upfit for vocational bodies"],
  },
  {
    slug: "battle-motors", name: "Battle Motors", short: "Battle Motors", parent: "Battle Motors, Inc.", base: "New Philadelphia, Ohio",
    img: "brand-battle-motors", credit: { by: "Mr.choppers", lic: "CC BY-SA 4.0", licUrl: SA4, page: "https://commons.wikimedia.org/wiki/File:2025_Battle_LETII_garbage_truck,_front_right.jpg", what: "2025 Battle Motors LET II" },
    tagline: "Battle Motors LET II, LNT, Raider and Striker — diesel, CNG and electric vocational trucks.",
    intro: "Battle Motors builds severe-service vocational trucks in New Philadelphia, Ohio. It grew out of Crane Carrier Company (CCC), a truck builder with roots going back to the 1940s, and now offers diesel, CNG and battery-electric chassis.",
    models: [
      ["LET II and LNT", "Class 8 low-entry cab-over", "Refuse and recycling, including stand-up right-hand drive"],
      ["Raider", "Class 8 conventional", "Infrastructure, construction and heavy hauling; crew-cab option"],
      ["Striker", "Class 6 non-CDL", "Urban refuse and vocational routes"],
      ["EV versions", "Battery electric", "Zero-emission refuse and municipal routes"],
    ],
    known: ["Low-entry cabs with great visibility", "Diesel, CNG or electric", "Built for refuse, municipal and severe service"],
  },
];

export const BRAND_BY = new Map(BRANDS.map((b) => [b.slug, b]));
