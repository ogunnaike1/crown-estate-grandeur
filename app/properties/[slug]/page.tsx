import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import Gallery from "@/components/Gallery";
import Planner from "@/components/Planner";
import PropertyItem from "@/components/PropertyItem";
import ShareButton from "@/components/ShareButton";
import { Button, Price, SaveButton } from "@/components/ui";
import { getProperty, marketName, properties } from "@/content/properties";
import { site } from "@/content/site";
import { specs, sqm } from "@/lib/format";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => properties.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProperty((await params).slug); if (!p) return {};
  return { title: `${p.name}, ${p.place}`, description: p.summary, alternates: { canonical: `/properties/${p.slug}` }, robots: !site.launched ? { index: false, follow: false } : p.sample ? { index: false } : undefined };
}
export default async function Page({ params }: Params) {
  const p = getProperty((await params).slug); if (!p) notFound();
  const more = properties.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.market === p.market) + Number(b.purpose === p.purpose) - Number(a.market === p.market) - Number(a.purpose === p.purpose)).slice(0, 2);
  const topic = p.purpose === "land" ? "Hold land" : p.purpose === "lease" ? "Lease a home" : p.market === "nigeria" ? "Buy a home in Nigeria" : "Buy a home in the United States";
  return (
    <div className="page">
      <section className="prop">
        <div className="prop__view">
          <Gallery photos={p.photos} />
        </div>
        <div className="prop__info">
          <h1>{p.name}</h1>
          <p className="prop__place">{p.place}, {marketName[p.market]}</p>
          <p className="prop__price"><Price property={p} /></p>
          <ul className="prop__specs">{specs(p).map((s) => <li key={s}>{s}</li>)}{p.plot && <li>{sqm(p.plot)} plot</li>}</ul>
          <p className="prop__sum">{p.summary}</p>
          <div className="row"><Button href="#ask">Ask about it</Button><Button href={site.phoneHref} kind="line">Call {site.phone}</Button></div>
          <div className="row"><SaveButton slug={p.slug} name={p.name} label /><ShareButton title={p.name} /></div>
          {p.sample && <p className="note">Sample listing. The name, price, details and photos are placeholders.</p>}
        </div>
      </section>
      <section className="split">
        <div><h2>What comes with it</h2><ul className="ticks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
        {p.purpose !== "lease" ? <Planner amount={p.price.amount} currency={p.price.currency} /> : <div className="plan"><h2>How leasing works</h2><p>Pick a length of stay, view by video or in person, then sign and collect the keys. Terms and deposit are confirmed in writing before you pay.</p><Button href="/leasing" kind="line">Read about leasing</Button></div>}
      </section>
      <section className="ask" id="ask"><h2>Ask about {p.name}</h2><Suspense><EnquiryForm subject={p.name} topic={topic} /></Suspense></section>
      <section className="list list--more"><header className="list__head"><h2>Look at these too</h2></header><div className="list__grid">{more.map((x, i) => <PropertyItem key={x.slug} property={x} flip={i % 2 === 1} />)}</div></section>
    </div>
  );
}
