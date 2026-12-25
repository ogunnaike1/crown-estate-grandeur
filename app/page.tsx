import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Finder from "@/components/Finder";
import BuildStory from "@/components/BuildStory";
import PropertyItem from "@/components/PropertyItem";
import Clocks from "@/components/Clocks";
import Papers from "@/components/Papers";
import Film from "@/components/Film";
import CallBand from "@/components/CallBand";
import { Button } from "@/components/ui";
import { properties } from "@/content/properties";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const ld = { "@context": "https://schema.org", "@type": "RealEstateAgent", name: site.name, telephone: "+1-667-320-7321", url: site.url, image: `${site.url}/brand/share.jpg`, areaServed: ["Nigeria", "United States"] };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero />
      <Finder />
      <BuildStory />
      <section className="list">
        <header className="list__head"><h2>Homes to walk into</h2><p>Open one for more photos, the price in dollars or naira, and a way to spread the payments.</p></header>
        <div className="list__grid">{properties.slice(1, 5).map((p, i) => <PropertyItem key={p.slug} property={p} flip={i % 2 === 1} />)}</div>
        <div className="row row--mid"><Button href="/properties" kind="ink">See every property</Button></div>
      </section>
      <Clocks />
      <Papers />
      <Film />
      <CallBand />
    </>
  );
}
