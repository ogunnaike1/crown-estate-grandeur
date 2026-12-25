import type { Metadata } from "next";
import CallBand from "@/components/CallBand";
import PropertyItem from "@/components/PropertyItem";
import Shot from "@/components/Shot";
import { Button } from "@/components/ui";
import { properties } from "@/content/properties";

export const metadata: Metadata = { title: "Leasing", description: "Flexible leases that fit your work, your visits and your family.", alternates: { canonical: "/leasing" } };
const kinds = [
  ["A season", "For long visits, weddings and work trips. Furnished, with the bills agreed up front."],
  ["A year", "For a new job or a new school, with a renewal date you choose."],
  ["Until you buy", "Lease while your own house is being built or your purchase goes through."],
];
export default function Page() {
  const homes = properties.filter((p) => p.purpose === "lease");
  return (
    <>
      <div className="page page--dark">
        <header className="lead lead--photo"><div><h1>Lease for a season, or stay for years</h1><p>Terms shaped around how you live, not around a form.</p><div className="row"><Button href="#homes">See places to lease</Button><Button href="/contact" kind="glass">Book a call</Button></div></div><Shot src="/homes/oriel-2" alt="Living room with tall windows, a pale sofa and a marble wall" eager /></header>
      </div>
      <section className="facts facts--three">{kinds.map(([t, b]) => <div key={t}><h2>{t}</h2><p>{b}</p></div>)}</section>
      <section className="list" id="homes"><header className="list__head"><h2>Ready to lease</h2><p>Tell us the city, the dates and the number of people, and we will look for more.</p></header><div className="list__grid">{homes.map((p) => <PropertyItem key={p.slug} property={p} />)}</div></section>
      <CallBand title="Tell us your dates" />
    </>
  );
}
