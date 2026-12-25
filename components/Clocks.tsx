"use client";
import { useEffect, useMemo, useState } from "react";
import { awake, clock, LAGOS, offsetFromLagos, parts, zones } from "@/lib/time";
import { Button } from "./ui";

export default function Clocks() {
  const [zone, setZone] = useState("America/New_York");
  const [now, setNow] = useState<Date | null>(null);
  const [hour, setHour] = useState(16);
  useEffect(() => {
    try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; if (z !== LAGOS && zones.some((x) => x.id === z)) setZone(z); } catch { /* keep default */ }
    setNow(new Date()); const t = setInterval(() => setNow(new Date()), 10_000); return () => clearInterval(t);
  }, []);
  const diff = useMemo(() => offsetFromLagos(zone, now ?? new Date(0)), [zone, now]);
  const there = (h: number) => (((h + diff) % 24) + 24) % 24;
  const label = zones.find((z) => z.id === zone)!.label;
  const a = now ? parts(now, LAGOS) : null, b = now ? parts(now, zone) : null;
  const both = awake(hour) && awake(Math.floor(there(hour)));
  const tm = Math.floor(there(hour)), mm = Math.round((there(hour) % 1) * 60);
  return (
    <section className="clocks">
      <h2>One family, two clocks</h2>
      <div className="clocks__faces">
        <Face name="Nigeria" t={a} /><Face name={label} t={b} />
      </div>
      <div className="clocks__plan">
        <div className="clocks__ask"><p>Slide to a time that suits both sides, then ask us for the call.</p>
          <label htmlFor="c-zone">The other side is in</label>
          <select id="c-zone" value={zone} onChange={(e) => setZone(e.target.value)}>{zones.filter((z) => z.id !== LAGOS).map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}</select></div>
        <div className="clocks__bars" style={{ "--h": hour } as React.CSSProperties}>
          <Row name="Nigeria" at={(h) => h} /><Row name={label} at={(h) => Math.floor(there(h))} />
          <input id="c-hour" type="range" min={0} max={23} step={1} value={hour} onChange={(e) => setHour(Number(e.target.value))} aria-label="Call time in Nigeria" aria-valuetext={`${clock(hour)} in Nigeria, ${clock(tm, mm)} in ${label}`} />
        </div>
        <div className="clocks__out">
          <p aria-live="polite"><strong>{clock(hour)}</strong> in Nigeria is <strong>{clock(tm, mm)}</strong> in {label}. {both ? "Good for both sides." : "Someone would be asleep."}</p>
          <Button href={`/contact?hour=${hour}&zone=${encodeURIComponent(zone)}`}>Ask for this time</Button>
        </div>
      </div>
    </section>
  );
}
function Row({ name, at }: { name: string; at: (h: number) => number }) {
  return <div className="hours"><span>{name}</span><div>{Array.from({ length: 24 }, (_, h) => <i key={h} data-day={awake(at(h))}>{h % 6 === 0 ? clock(at(h)).replace(":00", "") : ""}</i>)}</div></div>;
}
function Face({ name, t }: { name: string; t: { h: number; m: number; day: string } | null }) {
  const h = t?.h ?? 10, m = t?.m ?? 10;
  return (
    <figure className="face" data-day={h >= 6 && h < 19}>
      <svg viewBox="-110 -110 220 220" aria-hidden="true">
        <polygon points="-96,-84 100,-98 90,92 -86,102" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-76} x2={0} y2={i % 3 ? -70 : -62} transform={`rotate(${i * 30})`} />)}
        <line className="hand hand--h" y2={-38} transform={`rotate(${h * 30 + m / 2})`} /><line className="hand" y2={-58} transform={`rotate(${m * 6})`} />
      </svg>
      <figcaption><strong>{t ? clock(t.h, t.m) : "\u00a0"}</strong><span>{t ? `${name}, ${t.day}` : name}</span></figcaption>
    </figure>
  );
}
