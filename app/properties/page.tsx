import type { Metadata } from "next";
import { Suspense } from "react";
import Browser from "@/components/Browser";
import CallBand from "@/components/CallBand";

export const metadata: Metadata = { title: "Properties", description: "Homes to buy and lease in Nigeria and the United States, and land to hold.", alternates: { canonical: "/properties" } };
export default function Page() {
  return <><div className="page page--list"><header className="lead"><h1>Homes and land</h1></header><Suspense fallback={<p className="count">Loading properties</p>}><Browser /></Suspense></div><CallBand title="Want us to look for you?" /></>;
}
