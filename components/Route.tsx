"use client";
import { useRef, useState } from "react";
import { useProgress } from "@/lib/useProgress";

const routes = {
  nigeria: { label: "Buying in Nigeria", steps: [
    ["Say what it is for", "A family house, a place for your parents, a home to let or land to hold. The purpose decides the area, the size and the papers."],
    ["Hire your own lawyer", "Choose one who works for you, not for the seller, and who is registered to practise in Nigeria."],
    ["See it live", "Ask for a live video walk, dated photos with a location, and a report from someone independent."],
    ["Check everything", "Title search at the state land registry, survey charting, any government acquisition, any court case."],
    ["Sign from where you are", "A notarised power of attorney, limited to this one purchase, lets someone you trust sign for you."],
    ["Pay the company account", "By bank transfer, against signed documents, with an official receipt each time."],
    ["Register it in your name", "Stamp duty, registration and, where it applies, the Governor's Consent. It is not finished until this is."] ] },
  usa: { label: "Buying in the US", steps: [
    ["Settle how you will pay", "Cash or a mortgage. If you need a mortgage, ask a lender for pre-approval before you look at houses."],
    ["Work with a licensed agent", "Agents are licensed by each state. You can look a licence up on the state's website."],
    ["Make a written offer", "It names the price, the deposit and the conditions that let you walk away."],
    ["Inspect the house", "An independent inspector checks the roof, the structure and the systems, and you get the report."],
    ["Search the title", "A title company looks for liens and claims. Title insurance covers problems the search misses."],
    ["Close", "You review the final figures, sign, and the money and the keys change hands."] ] },
} as const;

export default function Route() {
  const [k, setK] = useState<keyof typeof routes>("nigeria"); const root = useRef<HTMLElement>(null);
  useProgress(root, "pass", (p) => root.current?.style.setProperty("--p", Math.min(1, Math.max(0, (p - 0.16) / 0.62)).toFixed(4)));
  return (
    <section ref={root} className="route">
      <div className="route__tabs" role="group" aria-label="Country">{(Object.keys(routes) as (keyof typeof routes)[]).map((x) => <button key={x} type="button" aria-pressed={x === k} onClick={() => setK(x)}>{routes[x].label}</button>)}</div>
      <ol style={{ "--count": routes[k].steps.length } as React.CSSProperties}>{routes[k].steps.map(([t, b], i) => <li key={t} style={{ "--i": i } as React.CSSProperties}><span aria-hidden="true">{i + 1}</span><div><h2>{t}</h2><p>{b}</p></div></li>)}</ol>
    </section>
  );
}
