import type { Metadata } from "next";
import CallBand from "@/components/CallBand";
import PlotMap from "@/components/PlotMap";
import Shot from "@/components/Shot";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Land banking", description: "Buy a surveyed plot now and build when you are ready. See the layout, the sizes and what to check first.", alternates: { canonical: "/land-banking" } };
const facts = [
  ["What it is", "You buy a surveyed plot, put the title in your name, and hold it. You can build on it, pass it on or sell it later."],
  ["Who it suits", "Families who want a place back home but are not ready to build this year, and who will not need the money soon."],
  ["What to check", "The title at the land registry, the survey chart, the access road, and any deadline for starting to build."],
  ["What can go wrong", "Land can take a long time to sell, its price can fall, and an unwatched plot can be encroached on. Nobody can promise you a return."],
];
export default function Page() {
  return (
    <>
      <div className="page page--dark">
        <header className="lead lead--photo"><div><h1>Hold the land now, build the house later</h1><p>A plot with clear corners and clean papers will wait for you.</p><div className="row"><Button href="#plots">Pick a plot</Button><Button href="/contact" kind="glass">Book a call</Button></div></div><Shot src="/homes/palmgrove-1" alt="Green land divided into plots by footpaths, seen from above" eager /></header>
      </div>
      <section className="facts">{facts.map(([t, b]) => <div key={t}><h2>{t}</h2><p>{b}</p></div>)}</section>
      <div id="plots"><PlotMap /></div>
      <CallBand title="Walk the land with us" />
    </>
  );
}
