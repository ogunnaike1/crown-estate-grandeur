export const site = {
  name: "The Crown Estate Grandeur",
  phone: "667-320-7321",
  phoneHref: "tel:+16673207321",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  /** Until this is true every page is noindex, because the listings are samples. */
  launched: process.env.NEXT_PUBLIC_LAUNCHED === "true",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "The Crown Estate Grandeur helps families at home and in the diaspora own with confidence: homes in Nigeria, property across the United States, leasing and land banking.",
};

/** Used for the $ / ₦ switch. Central Bank of Nigeria central rate, 24 December 2026. Update it here. */
export const exchange = { ngnPerUsd: 1396.96, date: "24 December 2026" };

export const nav = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/land-banking", label: "Land banking" },
  { href: "/leasing", label: "Leasing" },
  { href: "/buying-from-abroad", label: "Buying from abroad" },
  { href: "/about", label: "About" },
];

export type Slide = {
  id: string; image: string; focus: [number, number]; focusMobile: [number, number];
  title: string; body: string; cta: { href: string; label: string }; name: string; alt: string;
};

/* Neighbouring slides never share a scene, including the last one looping back to the first. */
export const slides: Slide[] = [
  { id: "land", image: "/hero/land", focus: [0.5, 0.45], focusMobile: [0.55, 0.5], name: "Home and abroad",
    title: "Own with confidence, at home and abroad",
    body: "Homes in Nigeria, property across the United States, and land to build on when you are ready.",
    cta: { href: "/properties", label: "See all properties" }, alt: "A family on open land at sunset, a child pointing towards a red survey flag" },
  { id: "villa", image: "/hero/villa", focus: [0.45, 0.4], focusMobile: [0.5, 0.45], name: "Homes in Nigeria",
    title: "A front door waiting back home",
    body: "Family houses and city apartments in Nigeria, chosen with you and checked before you pay.",
    cta: { href: "/properties?market=nigeria", label: "See homes in Nigeria" }, alt: "A white villa with tall columns behind an open gate" },
  { id: "field", image: "/hero/field", focus: [0.4, 0.45], focusMobile: [0.45, 0.5], name: "Land banking",
    title: "Hold the land now, build the house later",
    body: "Pick a surveyed plot, secure the papers, and take your time with the rest.",
    cta: { href: "/land-banking", label: "Look at the plots" }, alt: "Green land marked with red survey flags under a golden sky" },
  { id: "keys", image: "/hero/keys", focus: [0.5, 0.35], focusMobile: [0.5, 0.4], name: "Homes in the United States",
    title: "The keys, handed over on your own steps",
    body: "Houses across the United States for families putting down a second set of roots.",
    cta: { href: "/properties?market=usa", label: "See homes in the US" }, alt: "A family receiving the keys on the steps of a brick house" },
  { id: "host", image: "/hero/host", focus: [0.42, 0.3], focusMobile: [0.45, 0.35], name: "Leasing",
    title: "Lease for a season, or stay for years",
    body: "Flexible terms that fit your work, your visits and your family.",
    cta: { href: "/leasing", label: "See places to lease" }, alt: "A woman in blue and gold welcoming visitors into a family living room" },
];
