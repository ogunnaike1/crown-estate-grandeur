import Link from "next/link";
import { exchange, nav, site } from "@/content/site";
import { Lockup } from "./Chrome";

export default function Footer() {
  return (
    <footer className="foot">
      <Lockup />
      <nav aria-label="Footer">{[...nav, { href: "/contact", label: "Contact" }, { href: "/privacy", label: "Privacy" }].map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
      <p>Prices shown in a second currency use the Central Bank of Nigeria rate of ₦{exchange.ngnPerUsd.toLocaleString("en-US")} to the dollar on {exchange.date}, and are rounded. Nothing on this site is legal, tax or investment advice.</p>
      <p>{site.name}, <a href={site.phoneHref}>{site.phone}</a></p>
    </footer>
  );
}
