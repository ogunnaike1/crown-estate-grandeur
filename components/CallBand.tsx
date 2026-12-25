/* eslint-disable @next/next/no-img-element */
import { site } from "@/content/site";
import { Button } from "./ui";

export default function CallBand({ title = "Tell us where home is" }: { title?: string }) {
  return (
    <section className="call">
      <img src="/brand/crown.webp" alt="" width={611} height={460} loading="lazy" />
      <h2>{title}</h2>
      <a href={site.phoneHref} className="call__num">{site.phone}</a>
      <div className="row row--mid"><Button href="/contact">Book a call</Button>{site.whatsapp && <Button href={`https://wa.me/${site.whatsapp}`} kind="glass">Message on WhatsApp</Button>}</div>
    </section>
  );
}
