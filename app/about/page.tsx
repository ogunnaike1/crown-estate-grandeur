/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import CallBand from "@/components/CallBand";
import Film from "@/components/Film";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About", description: site.description, alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <>
      <div className="page about">
        <header className="lead"><h1>For families with a home in two places</h1></header>
        <figure><picture><source media="(max-width: 700px)" srcSet="/hero/host-m.webp" /><img src="/hero/host.webp" alt="A woman in blue and gold in a family living room, with her family on the sofa behind her" /></picture></figure>
        <div className="about__text">
          <p>{site.name} helps families at home and in the diaspora own with confidence. That means beautiful homes in Nigeria, opportunities across the United States, leasing that bends to your life, and land you can hold until you are ready to build.</p>
          <p>We think of land the way our parents did: something you mark, look after and hand on. So we start with the ground, and we take the papers as seriously as the house.</p>
        </div>
      </div>
      <section className="facts facts--three">
        <div><h2>Check us first</h2><p>Ask for our company registration, and for the licence of whoever handles your purchase. Write the numbers down and look them up yourself.</p></div>
        <div><h2>Bring your own lawyer</h2><p>We would rather you had someone independent read every page before you sign.</p></div>
        <div><h2>Ask for it in writing</h2><p>Price, dates, what is included and what happens if plans change.</p></div>
      </section>
      <Film /><CallBand />
    </>
  );
}
