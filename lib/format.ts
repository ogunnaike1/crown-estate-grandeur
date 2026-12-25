import { exchange } from "@/content/site";
import type { Currency, Property } from "@/content/properties";

export function convert(amount: number, from: Currency, to: Currency) {
  if (from === to) return amount;
  return from === "USD" ? amount * exchange.ngnPerUsd : amount / exchange.ngnPerUsd;
}
/** Converted prices are rounded to three figures, because the rate moves every day. */
export function money(amount: number, from: Currency, to: Currency) {
  let v = convert(amount, from, to);
  if (from !== to && v > 0) { const p = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 2); v = Math.round(v / p) * p; }
  return (to === "USD" ? "$" : "₦") + Math.round(v).toLocaleString("en-US");
}
export function priceLabel(p: Property, to: Currency) {
  const per = p.price.per ? (p.price.per === "plot" ? "" : ` a ${p.price.per}`) : "";
  return `${p.price.per === "plot" ? "From " : ""}${money(p.price.amount, p.price.currency, to)}${per}`;
}
export const sqm = (n: number) => `${n.toLocaleString("en-US")} m²`;
export function specs(p: Property) {
  const s: string[] = [];
  if (p.beds) s.push(`${p.beds} bedrooms`);
  if (p.baths) s.push(`${p.baths} bathrooms`);
  s.push(p.purpose === "land" ? `Plots from ${sqm(p.area)}` : sqm(p.area));
  return s;
}
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
