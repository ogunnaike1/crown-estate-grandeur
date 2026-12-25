import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import { Button } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Book a call", description: `Call ${site.phone} or ask for a time that suits both sides.`, alternates: { canonical: "/contact" } };
export default function Page() {
  return (
    <div className="page contact">
      <header className="lead"><h1>Tell us where home is</h1><p>Call now, or pick a time and we will call you.</p><a className="contact__num" href={site.phoneHref}>{site.phone}</a>{site.whatsapp && <Button href={`https://wa.me/${site.whatsapp}`} kind="line">Message on WhatsApp</Button>}</header>
      <Suspense><EnquiryForm /></Suspense>
    </div>
  );
}
