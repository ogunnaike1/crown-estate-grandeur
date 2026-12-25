"use client";
import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { properties, type Market, type Purpose } from "@/content/properties";
import { convert } from "@/lib/format";
import { Button, Price } from "./ui";
import { useStore } from "./Store";
import Shot from "./Shot";

const limits = { any: [0, Infinity], low: [0, 100_000], mid: [0, 600_000], high: [600_000, Infinity] } as const;
type Limit = keyof typeof limits;

export default function Finder() {
  const { currency } = useStore();
  const [purpose, setPurpose] = useState<Purpose>("buy");
  const [market, setMarket] = useState<Market | "all">("nigeria");
  const [limit, setLimit] = useState<Limit>("any");
  const [k, setK] = useState(0);
  const found = useMemo(() => properties.filter((p) => {
    const usd = convert(p.price.amount, p.price.currency, "USD"); const [a, b] = limits[limit];
    return p.purpose === purpose && (market === "all" || p.market === market) && (purpose === "lease" || (usd >= a && usd <= b));
  }), [purpose, market, limit]);
  const p = found[k % Math.max(1, found.length)];
  const q = new URLSearchParams(); q.set("purpose", purpose); if (market !== "all") q.set("market", market);
  const cur = currency === "USD" ? { low: "$100,000", mid: "$600,000" } : { low: "₦140 million", mid: "₦840 million" };
  const reset = <T,>(f: (v: T) => void) => (v: T) => { f(v); setK(0); };
  return (
    <section id="find" className="find">
      <form className="find__form" onSubmit={(e) => e.preventDefault()}>
        <h2 className="find__line">
          I want to{" "}
          <Pick id="f-purpose" label="What you want to do" value={purpose} onChange={reset((v: string) => setPurpose(v as Purpose))} options={[["buy", "buy a home"], ["lease", "lease a home"], ["land", "hold land"]]} />{" "}
          in{" "}
          <Pick id="f-market" label="Where" value={market} onChange={reset((v: string) => setMarket(v as Market | "all"))} options={[["nigeria", "Nigeria"], ["usa", "the United States"], ["all", "either country"]]} />
          {purpose !== "lease" && <>{" "}for{" "}<Pick id="f-limit" label="Budget" value={limit} onChange={reset((v: string) => setLimit(v as Limit))} options={[["any", "any budget"], ["low", `up to ${cur.low}`], ["mid", `up to ${cur.mid}`], ["high", `${cur.mid} or more`]]} /></>}
        </h2>
        <div className="find__foot">
          <p aria-live="polite">{found.length === 0 ? "Nothing matches that yet. Change a choice, or tell us what you need and we will look for it." : found.length === 1 ? "One property matches." : `${found.length} properties match.`}</p>
          {found.length ? <Button href={`/properties?${q}`} kind="ink">{found.length === 1 ? "See it with the rest" : "See them all"}</Button> : <Button href="/contact" kind="ink">Tell us what you need</Button>}
        </div>
      </form>
      <div className="find__show">
        {p && <>
          <Link href={`/properties/${p.slug}`} className="find__photo" key={p.slug}><Shot {...p.photos[0]} /></Link>
          <div className="find__cap"><Link href={`/properties/${p.slug}`}><strong>{p.name}</strong></Link><span>{p.place}</span><span><Price property={p} /></span>
            {found.length > 1 && <button type="button" onClick={() => setK((k + 1) % found.length)}>Show the next match</button>}
            {p.sample && <small>Sample listing</small>}</div>
        </>}
      </div>
    </section>
  );
}
function Pick({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  const words = (options.find((o) => o[0] === value)?.[1] ?? "").split(" ");
  /* The display face has no naira sign, so a naira amount is set in the text face. The arrow stays with the last word. */
  const naira = (i: number) => words[i].startsWith("₦") || (words[i] === "million" && words[i - 1]?.startsWith("₦"));
  return (
    <span className="pick"><span aria-hidden="true">{words.map((w, i) => <Fragment key={i}>{i > 0 && " "}<span className={`${naira(i) ? "naira" : ""}${i === words.length - 1 ? " pick__end" : ""}`}>{w}</span></Fragment>)}</span>
      <select id={id} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
    </span>
  );
}
