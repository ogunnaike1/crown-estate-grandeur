"use client";
import { useState } from "react";
import { plots, sideMetres } from "@/content/properties";
import { sqm } from "@/lib/format";
import Planner from "./Planner";
import { Button, Money } from "./ui";

const centre = (p: [number, number][]) => [p.reduce((s, q) => s + q[0], 0) / p.length, -p.reduce((s, q) => s + q[1], 0) / p.length] as const;

export default function PlotMap() {
  const [id, setId] = useState("P7");
  const p = plots.find((x) => x.id === id)!; const [cx, cy] = centre(p.pts);
  return (
    <section className="plots">
      <header><h2>Pick a plot</h2><p>Tap any plot on the layout to see its size, its sides and its price. This layout is a sample.</p></header>
      <div className="plots__map">
        <svg viewBox="-14.6 -11.2 29.2 22.4" role="group" aria-label="Plot layout">
          <rect className="road" x={-14.2} y={-10.6} width={28.4} height={21.2} />
          <path className="lane" d="M0 -10.6V10.6M-14.2 1.400L0 .9L14.200 3.200" />
          {plots.map((x) => { const [a, b] = centre(x.pts); return (
            <g key={x.id} role="button" tabIndex={0} aria-pressed={x.id === id} aria-label={`Plot ${x.id.slice(1)}, ${sqm(x.size)}, ${x.status === "open" ? "available" : "reserved"}`} data-status={x.status} data-on={x.id === id}
              onClick={() => setId(x.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setId(x.id); } }}>
              <polygon points={x.pts.map(([u, v]) => `${u},${-v}`).join(" ")} /><text x={a} y={b + 0.38}>{x.id.slice(1)}</text>
            </g>); })}
          <g className="sides" key={id} aria-hidden="true"><polygon pathLength={1} points={p.pts.map(([u, v]) => `${u},${-v}`).join(" ")} />
            {p.pts.map((q, i) => { const r = p.pts[(i + 1) % 4]; const mx = (q[0] + r[0]) / 2, my = -(q[1] + r[1]) / 2; const v = Math.abs(q[0] - r[0]) < Math.abs(q[1] - r[1]); return <text key={i} x={mx + (cx - mx) * (v ? 0.44 : 0.2)} y={my + (cy - my) * 0.2 + 0.2}>{sideMetres(q, r).toFixed(1)} m</text>; })}
            {p.pts.map(([u, v], i) => <path key={i} className="pin" d={`M${u} ${-v}v-1.3l.9.35-.9.35`} />)}
          </g>
        </svg>
        <ul className="plots__key"><li data-k="open">Available</li><li data-k="reserved">Reserved</li><li data-k="on">Your choice</li></ul>
      </div>
      <div className="plots__side glass" aria-live="polite">
        <h3>Plot {id.slice(1)}</h3>
        <dl><div><dt>Size</dt><dd>{sqm(p.size)}</dd></div><div><dt>Price</dt><dd><Money ngn={p.ngn} /></dd></div><div><dt>Status</dt><dd>{p.status === "open" ? "Available" : "Reserved"}</dd></div></dl>
        {p.status === "open" ? <Button href={`/contact?about=${encodeURIComponent(`Palmgrove Plots, plot ${id.slice(1)}`)}&topic=${encodeURIComponent("Hold land")}`}>Ask about plot {id.slice(1)}</Button> : <p>Someone has asked us to hold this one. Choose another, or ask to be told if it opens.</p>}
      </div>
      <Planner amount={p.ngn} currency="NGN" id="plot" />
    </section>
  );
}
