import type { Metadata } from "next";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <div className="page plain"><header className="lead"><h1>Privacy</h1></header>
      <h2>What we collect</h2><p>The details you type into a form: your name, email, phone number, the property or service you asked about, and your message.</p>
      <h2>Why</h2><p>To answer you and arrange a call. We do not use this site to track you across other sites.</p>
      <h2>On your device</h2><p>Your saved properties and your choice of currency are kept in your own browser. Clearing your browser data removes them.</p>
      <h2>Ask us to delete it</h2><p>Call <a href={site.phoneHref}>{site.phone}</a> and we will remove what you sent.</p></div>
  );
}
