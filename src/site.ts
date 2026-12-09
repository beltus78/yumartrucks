// Business details and promises — the owner's decisions. Change them here only.
export const SITE = {
  name: "Yumar Trucks",
  fullName: "Yumar Trucks & Construction Equipment",
  url: "https://yumartrucksconstructionequipment.us",
  oldUrl: "https://yumartrucksconstructionequipllc.com",
  company: "YUMAR TRUCKS & CONSTRUCTION EQUIPMENTS L.L.C.",
  docNo: "L11000120293", // Florida Division of Corporations document number
  formed: "2011", // filed July 17, 2011, effective October 20, 2011
  street: "1325 NW 93rd Ct, Ste B105",
  city: "Doral",
  region: "FL",
  zip: "33172-2834",
  country: "United States",
  email: "info@yumartrucksconstructionequipment.us",
  phone: "+1 (727) 591-0017",
  whatsapp: "+1 (727) 591-0017",
  hours: "Monday–Friday, 9 AM–5 PM Eastern Time",
  indexNowKey: "d67aa540798fe8de731f5668dc900f07",
};

export const addressLine = () => `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}, ${SITE.country}`;
export const tel = (p: string) => p.replace(/[^\d+]/g, "");
export const waLink = (text?: string) => `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Promises shown on the site. */
export const PROMISES = {
  market: "the United States and Canada",
  replyHours: "one business day", // every quote request gets an answer within this time
  currency: "USD",
};

export const PAY = ["wire", "zelle", "chime", "applepay", "cashapp"] as const;
export type PayMethod = (typeof PAY)[number];
export const PAY_LABEL: Record<PayMethod, string> = {
  wire: "Bank wire / ACH",
  zelle: "Zelle",
  chime: "Chime",
  applepay: "Apple Pay",
  cashapp: "Cash App",
};

export const US_STATES: [string, string][] = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "District of Columbia"], ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
];
export const CA_PROVINCES: [string, string][] = [
  ["AB", "Alberta"], ["BC", "British Columbia"], ["MB", "Manitoba"], ["NB", "New Brunswick"], ["NL", "Newfoundland and Labrador"], ["NS", "Nova Scotia"], ["NT", "Northwest Territories"], ["NU", "Nunavut"], ["ON", "Ontario"], ["PE", "Prince Edward Island"], ["QC", "Quebec"], ["SK", "Saskatchewan"], ["YT", "Yukon"],
];
export const REGION_CODES = [...US_STATES, ...CA_PROVINCES].map(([c]) => c);
export const isCanada = (code: string) => CA_PROVINCES.some(([c]) => c === code);

export const BUYER = ["Contractor / construction", "Trucking company / fleet", "Farm / agriculture", "Dealer / reseller", "Municipality / public agency", "Industrial / warehouse", "Private buyer", "Other"] as const;
export const TIMING = ["As soon as possible", "Within 30 days", "1–3 months", "Just comparing prices"] as const;
