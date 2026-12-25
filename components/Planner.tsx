"use client";
import { useState } from "react";
import type { Currency } from "@/content/properties";
import { money } from "@/lib/format";
import { useStore } from "./Store";

export default function Planner({ amount, currency: from, id = "plan" }: { amount: number; currency: Currency; id?: string }) {
  const { currency } = useStore(); const [dep, setDep] = useState(30); const [mon, setMon] = useState(12);
  const first = (amount * dep) / 100, each = (amount - first) / mon;
  return (
    <div className="plan">
      <h2>Plan the payments</h2>
      <div className="plan__row"><label htmlFor={`${id}-d`}>First payment <output>{dep}%</output></label><input id={`${id}-d`} type="range" min={10} max={90} step={5} value={dep} onChange={(e) => setDep(+e.target.value)} /></div>
      <div className="plan__row"><label htmlFor={`${id}-m`}>Spread the rest over <output>{mon} months</output></label><input id={`${id}-m`} type="range" min={3} max={36} step={3} value={mon} onChange={(e) => setMon(+e.target.value)} /></div>
      <div className="plan__bar" aria-hidden="true"><i style={{ width: `${dep}%` }} /></div>
      <dl><div><dt>You start with</dt><dd>{money(first, from, currency)}</dd></div><div><dt>Then each month</dt><dd>{money(each, from, currency)}</dd></div></dl>
      <p>A guide with no interest or fees added. Your signed agreement sets the real terms.</p>
    </div>
  );
}
