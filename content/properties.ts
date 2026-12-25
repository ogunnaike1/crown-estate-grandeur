export type Market = "nigeria" | "usa";
export type Purpose = "buy" | "lease" | "land";
export type Currency = "USD" | "NGN";

export type Property = {
  slug: string;
  name: string;
  market: Market;
  purpose: Purpose;
  place: string;
  /** Price in the currency it is quoted in. For leases, per `per`. */
  price: { amount: number; currency: Currency; per?: "month" | "year" | "plot" };
  beds?: number;
  baths?: number;
  /** Building size in square metres, or plot size for land. */
  area: number;
  plot?: number;
  summary: string;
  features: string[];
  /** First photo is the cover. Each path needs two files in /public: name.webp (1296 wide) and name-s.webp (760 wide). */
  photos: { src: string; alt: string }[];
  /** true shows the "Sample listing" note. Remove it when the listing is real. */
  sample?: boolean;
};

/* SAMPLE DATA. Every listing below is made up so the design can be reviewed, and the photos are stock
   (credits in PHOTO-CREDITS.md). Replace both before launch. */
export const properties: Property[] = [
  { slug: "aduke-villa", name: "Aduke Villa", market: "nigeria", purpose: "buy", place: "Lekki, Lagos",
    price: { amount: 780_000_000, currency: "NGN" }, beds: 5, baths: 6, area: 620, plot: 1000, sample: true,
    summary: "A white villa stepped over three levels, with deep verandas, grey roofs and a line of royal palms.",
    features: ["Verandas on two floors", "Palm garden on three sides", "Main bedroom with a raised ceiling", "Family room with long windows", "Staff room", "Space for solar and inverter"],
    photos: [{ src: "/homes/aduke-1", alt: "White villa with grey roofs behind tall palm trees" }, { src: "/homes/aduke-2", alt: "Large family living room with cream sofas and long curtains" }, { src: "/homes/aduke-3", alt: "Main bedroom with panelled walls and hanging lamps" }] },
  { slug: "colburn-house", name: "Colburn House", market: "usa", purpose: "buy", place: "Bowie, Maryland",
    price: { amount: 685_000, currency: "USD" }, beds: 4, baths: 3, area: 290, plot: 1150, sample: true,
    summary: "A red-brick house with a white portico, arched windows and a curved stone drive through the roses.",
    features: ["Curved stone drive", "Arched windows on the ground floor", "Balcony over the front door", "Lawn at the front and side", "Four-poster main bedroom with its own bath", "Full basement"],
    photos: [{ src: "/homes/colburn-1", alt: "Red-brick house with a white columned entrance and a curved stone drive" }, { src: "/homes/colburn-2", alt: "Living room with a leather armchair and a dark corner sofa" }, { src: "/homes/colburn-3", alt: "Blue bedroom with a four-poster bed and a bathroom beyond" }] },
  { slug: "oju-osa-house", name: "Oju Osa House", market: "nigeria", purpose: "buy", place: "Ikoyi, Lagos",
    price: { amount: 1_450_000_000, currency: "NGN" }, beds: 4, baths: 5, area: 540, plot: 850, sample: true,
    summary: "Two deep floors of glass under timber ceilings, opening straight onto a long dark pool.",
    features: ["Long pool at the terrace edge", "Timber ceilings over the verandas", "Outdoor kitchen", "Glass balcony along the first floor", "Open kitchen with a stone island", "Covered parking"],
    photos: [{ src: "/homes/oju-1", alt: "Modern white house with timber ceilings and glass doors facing a pool" }, { src: "/homes/oju-2", alt: "Bright living room with two grey sofas and a long fireplace" }, { src: "/homes/oju-3", alt: "Open kitchen with a white stone island and glass lamps" }] },
  { slug: "palmgrove-plots", name: "Palmgrove Plots", market: "nigeria", purpose: "land", place: "Ibeju-Lekki, Lagos",
    price: { amount: 23_300_000, currency: "NGN", per: "plot" }, area: 490, sample: true,
    summary: "Twelve surveyed plots on a planned layout with marked corners and internal roads.",
    features: ["Corner beacons on every plot", "Planned internal roads", "Plots from 490 to 850 square metres", "Payment over time", "Shared green edge", "Build when you are ready"],
    photos: [{ src: "/homes/palmgrove-1", alt: "Green land divided into plots by footpaths, seen from above" }, { src: "/homes/palmgrove-2", alt: "An access road running past open green land" }, { src: "/homes/palmgrove-3", alt: "A wide field with a track along one side, seen from above" }] },
  { slug: "union-row", name: "Union Row", market: "usa", purpose: "buy", place: "Baltimore, Maryland",
    price: { amount: 465_000, currency: "USD" }, beds: 3, baths: 3, area: 198, sample: true,
    summary: "Tall brick townhouses with stone bay windows, navy doors and black railings under old trees.",
    features: ["Bay window on two floors", "Loft room", "Stone front steps", "Tree-lined street", "Fireplace in the front room", "Walkable neighbourhood"],
    photos: [{ src: "/homes/union-1", alt: "Row of brick townhouses with stone bay windows and navy doors" }, { src: "/homes/union-2", alt: "Front room with a bay window, a pale sofa and a fireplace" }, { src: "/homes/union-3", alt: "Dark fitted kitchen with a stone island" }] },
  { slug: "oriel-residences", name: "Oriel Residences", market: "nigeria", purpose: "lease", place: "Victoria Island, Lagos",
    price: { amount: 2_400_000, currency: "NGN", per: "month" }, beds: 2, baths: 2, area: 128, sample: true,
    summary: "Apartments with deep glass balconies and planted terraces, a short drive from the water.",
    features: ["Furnished or unfurnished", "Terms from three months", "Deep balcony", "Pool", "Backup power", "Concierge desk"],
    photos: [{ src: "/homes/oriel-1", alt: "Apartment building with long glass balconies and palms on the terraces" }, { src: "/homes/oriel-2", alt: "Living room with tall windows, a pale sofa and a marble wall" }, { src: "/homes/oriel-3", alt: "White kitchen with a marble counter" }] },
];

export const marketName: Record<Market, string> = { nigeria: "Nigeria", usa: "United States" };
export const purposeName: Record<Purpose, string> = { buy: "Buy a home", lease: "Lease a home", land: "Hold land" };
export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);

/** Plot layout for the land banking page. Units: metres / 2. */
export type Plot = { id: string; pts: [number, number][]; size: number; status: "open" | "reserved"; ngn: number };
const raw: [number, number][][] = [
  [[-13, -9.5], [-7.6, -9.5], [-7, -3.2], [-13, -2.6]], [[-7.1, -9.5], [-1.6, -9.5], [-1.6, -3.8], [-6.5, -3.25]],
  [[1.4, -9.5], [6.9, -9.5], [6.9, -4.4], [1.4, -4]], [[7.4, -9.5], [13, -9.5], [13, -5.2], [7.4, -4.45]],
  [[-13, 0.4], [-6.6, -0.2], [-6.1, 4.6], [-13, 4.6]], [[-6.1, -0.25], [-1.6, -0.8], [-1.6, 4.6], [-5.6, 4.6]],
  [[1.4, -1], [7.2, -1.5], [7.2, 4], [1.4, 4]], [[7.7, -1.55], [13, -2.2], [13, 4], [7.7, 4]],
  [[-13, 5.1], [-8, 5.1], [-7.4, 9.5], [-13, 9.5]], [[-7.5, 5.1], [-1.6, 5.1], [-1.6, 9.5], [-6.9, 9.5]],
  [[1.4, 4.5], [5.6, 4.5], [6.2, 9.5], [1.4, 9.5]], [[6.1, 4.5], [13, 4.5], [13, 9.5], [6.7, 9.5]],
];
const SCALE = 4.75; // drawing units to metres
const areaOf = (p: [number, number][]) => Math.abs(p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0) / 2);
export const plots: Plot[] = raw.map((pts, i) => {
  const size = Math.round((areaOf(pts) * SCALE * SCALE) / 10) * 10;
  return { id: `P${i + 1}`, pts, size, status: [1, 4, 10].includes(i) ? "reserved" : "open", ngn: Math.round((size * 47_500) / 100_000) * 100_000 };
});
export const sideMetres = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]) * SCALE;
