// Location pages — served at /locations/<slug>. One entry per US state / Canadian province or territory.
// Every entry must be written for that place: real cities, ports, rail hubs, highways, industries, climate and road rules.
// Never: invented prices, statistics, delivery-time promises, financing, dealer names, claims of a local yard or office
// (Yumar ships from Doral, FL and its supplier network — it has no branch outside Florida). Tax/legal points stay general.
export type Region = {
  slug: string; // permanent URL — never rename
  code: string; // 2-letter state / province code (matches site.ts)
  name: string;
  country: "US" | "CA";
  img: string; // file in public/img (no extension)
  intro: string; // mini-markdown, unique to the place
  cities: string[]; // metros and towns we quote delivery to
  hubs: string; // ports, rail ramps, highways
  demand: [string, string][]; // [who buys, what they order and why] — mini-markdown links allowed
  climate: string; // how climate and terrain change the equipment choice
  roads: string; // what matters when running trucks there
  near: string[]; // neighbouring region slugs
  faq?: [string, string][];
};
