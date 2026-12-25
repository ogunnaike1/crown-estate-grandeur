export const zones = [
  { id: "America/New_York", label: "US Eastern" }, { id: "America/Chicago", label: "US Central" }, { id: "America/Denver", label: "US Mountain" },
  { id: "America/Los_Angeles", label: "US Pacific" }, { id: "America/Toronto", label: "Toronto" }, { id: "Europe/London", label: "London" },
  { id: "Europe/Berlin", label: "Central Europe" }, { id: "Asia/Dubai", label: "Dubai" }, { id: "Africa/Lagos", label: "Nigeria" },
];
export const LAGOS = "Africa/Lagos";
export function parts(d: Date, zone: string) {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "long" }).formatToParts(d);
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  return { h: Number(g("hour")), m: Number(g("minute")), day: g("weekday") };
}
export const clock = (h: number, m = 0) => `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
/** Hours to add to Lagos time to get the time in `zone`. */
export function offsetFromLagos(zone: string, d = new Date()) {
  const a = parts(d, LAGOS), b = parts(d, zone);
  let diff = b.h * 60 + b.m - (a.h * 60 + a.m);
  if (diff > 840) diff -= 1440; if (diff < -840) diff += 1440;
  return diff / 60;
}
export const awake = (h: number) => h >= 8 && h < 21;
