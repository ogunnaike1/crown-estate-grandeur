"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { properties } from "@/content/properties";
import { convert } from "@/lib/format";
import PropertyItem from "./PropertyItem";
import { Button } from "./ui";
import { useStore } from "./Store";

const groups = {
  purpose: { label: "I want to", all: "Do anything", opts: [["buy", "Buy"], ["lease", "Lease"], ["land", "Hold land"]] },
  market: { label: "Country", all: "Any country", opts: [["nigeria", "Nigeria"], ["usa", "United States"]] },
  beds: { label: "Bedrooms", all: "Any size", opts: [["2", "2 or more"], ["3", "3 or more"], ["4", "4 or more"], ["5", "5 or more"]] },
  sort: { label: "Order", all: "As listed", opts: [["low", "Lowest price first"], ["high", "Highest price first"]] },
} as const;

export default function Browser() {
  const q = useSearchParams(), router = useRouter(); const { saved } = useStore();
  const get = (k: string) => q.get(k) ?? "";
  const set = (k: string, v: string) => { const n = new URLSearchParams(q.toString()); if (v) n.set(k, v); else n.delete(k); router.replace(`/properties${n.size ? `?${n}` : ""}`, { scroll: false }); };
  const onlySaved = get("saved") === "1";
  const list = useMemo(() => {
    const beds = Number(q.get("beds")) || 0, usd = (p: (typeof properties)[number]) => convert(p.price.amount, p.price.currency, "USD");
    const r = properties.filter((p) => (!q.get("purpose") || p.purpose === q.get("purpose")) && (!q.get("market") || p.market === q.get("market")) && (p.beds ?? 0) >= beds && (q.get("saved") !== "1" || saved.includes(p.slug)));
    const s = q.get("sort"); return s ? [...r].sort((a, b) => (s === "low" ? usd(a) - usd(b) : usd(b) - usd(a))) : r;
  }, [q, saved]);
  return (
    <>
      <div className="filters"><div className="filters__in">
        {(Object.keys(groups) as (keyof typeof groups)[]).map((k) => { const g = groups[k]; return <div key={k} className="field"><label htmlFor={`b-${k}`}>{g.label}</label><select id={`b-${k}`} value={get(k)} onChange={(e) => set(k, e.target.value)}><option value="">{g.all}</option>{g.opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></div>; })}
        <button type="button" className="filters__saved" aria-pressed={onlySaved} onClick={() => set("saved", onlySaved ? "" : "1")}>Saved ({saved.length})</button>
      </div></div>
      <p className="count" aria-live="polite">{list.length === 1 ? "1 property" : `${list.length} properties`}</p>
      {list.length ? <div className="list__grid">{list.map((p, i) => <PropertyItem key={p.slug} property={p} level={2} flip={i % 2 === 1} />)}</div> :
        <div className="empty"><h2>{onlySaved && !saved.length ? "You have not saved anything yet" : "Nothing fits those choices"}</h2><p>{onlySaved && !saved.length ? "Press the flag on a property to keep it here." : "Loosen one of them, or tell us what you are looking for."}</p><div className="row row--mid"><Button kind="ink" onClick={() => router.replace("/properties", { scroll: false })}>Show every property</Button><Button kind="line" href="/contact">Tell us what you need</Button></div></div>}
    </>
  );
}
