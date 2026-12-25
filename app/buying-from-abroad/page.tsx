import type { Metadata } from "next";
import CallBand from "@/components/CallBand";
import Clocks from "@/components/Clocks";
import Route from "@/components/Route";

export const metadata: Metadata = { title: "Buying from abroad", description: "How to buy property in Nigeria or the United States when you live somewhere else, step by step.", alternates: { canonical: "/buying-from-abroad" } };
const stops = ["Pay today and the papers will follow", "The price is far below the street", "You may not send your own inspector", "The account is in a person's name"];
export default function Page() {
  return (
    <>
      <div className="page"><header className="lead"><h1>Buy from wherever you live</h1><p>The order matters more than the speed. This is the order we suggest, whoever you buy from.</p></header><Route /></div>
      <section className="stops"><h2>Stop if you hear any of these</h2><ul>{stops.map((s) => <li key={s}>{s}</li>)}</ul><p>This page is a general guide. Take advice from a lawyer in the state where you are buying.</p></section>
      <Clocks /><CallBand />
    </>
  );
}
