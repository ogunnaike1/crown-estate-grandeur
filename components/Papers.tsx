"use client";
import { useRef } from "react";
import { useProgress } from "@/lib/useProgress";

const papers = [
  { title: "The title search", body: "Your own lawyer searches the state land registry to confirm the title is real, the seller owns it, and no court case is attached.", art: "search" },
  { title: "The survey plan", body: "Shows the exact corners of the plot. Have it charted, so you know government has not already claimed the land.", art: "survey" },
  { title: "The certificate or consent", body: "A Certificate of Occupancy, or the Governor's Consent when land that already has one is sold on.", art: "certificate" },
  { title: "The deed of assignment", body: "The document that moves ownership to you. It has to be signed, stamped and registered in your name.", art: "deed" },
  { title: "The receipt", body: "Pay the company account by bank transfer, never a person, and keep an official receipt for every payment.", art: "receipt" },
] as const;

export default function Papers() {
  const root = useRef<HTMLElement>(null);
  useProgress(root, "pin", (p) => root.current?.style.setProperty("--p", (p * papers.length).toFixed(3)));
  return (
    <section ref={root} className="papers" style={{ "--count": papers.length } as React.CSSProperties}>
      <div className="papers__pin">
        <header><h2>Five papers to hold before you pay</h2><p>For land and homes in Nigeria. Ask us, or anyone else, for every one of them.</p></header>
        <ol>{papers.map((p, i) => (
          <li key={p.title} className="paper" style={{ "--i": i } as React.CSSProperties}>
            <div className="paper__text"><h3>{p.title}</h3><p>{p.body}</p></div><Art kind={p.art} />
          </li>))}</ol>
      </div>
    </section>
  );
}
function Art({ kind }: { kind: (typeof papers)[number]["art"] }) {
  const rows = (n: number, y: number, gap: number, w = 180) => Array.from({ length: n }, (_, i) => <line key={i} x1={20} x2={20 + w * (i === n - 1 ? 0.55 : 0.86 + ((i * 7) % 5) * 0.035)} y1={y + i * gap} y2={y + i * gap} />);
  return (
    <svg className="paper__art" viewBox="0 0 220 260" aria-hidden="true">
      {kind === "search" && <><g>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M20 ${30 + i * 24}H200`} />)}<path d="M70 18V234M150 18V234" /></g><rect className="hit" x={20} y={126} width={180} height={24} /><circle className="gold" cx={140} cy={138} r={38} /><path className="gold" d="M167 166l30 34" /></>}
      {kind === "survey" && <><polygon className="gold" points="38,54 178,34 192,176 30,196" />{[[38, 54], [178, 34], [192, 176], [30, 196]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={4} /><path className="flag" d={`M${x} ${y}v-24l14 5-14 6z`} /></g>)}<path d="M0 226H220M0 240H220" strokeDasharray="7 5" /><path d="M110 78v68M110 78l-8 18M110 78l8 18" /><text x={104} y={70}>N</text><text x={88} y={36} transform="rotate(-8 88 36)">31.2 m</text><text x={92} y={210} transform="rotate(-7 92 210)">34.0 m</text></>}
      {kind === "certificate" && <><rect x={14} y={14} width={192} height={232} /><rect x={22} y={22} width={176} height={216} /><path className="gold" d="M84 72l-6-28 16 12 16-20 16 20 16-12-6 28z" />{rows(5, 104, 18)}<circle className="gold" cx={158} cy={206} r={20} /><circle className="gold" cx={158} cy={206} r={14} /></>}
      {kind === "deed" && <>{rows(8, 34, 17)}<path className="gold" d="M24 208c14-26 22-26 18-6s10 14 18-2 12-8 10 2 14 6 26-4" /><path d="M20 216H104M124 216H200" /><rect className="hit" x={140} y={172} width={36} height={36} transform="rotate(-9 158 190)" /></>}
      {kind === "receipt" && <><path d="M40 16H180V236l-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9z" /><g>{[48, 72, 96, 120].map((y) => <path key={y} d={`M56 ${y}h60M144 ${y}h20`} />)}</g><path className="gold" d="M56 152H164" /><path className="gold" d="M82 184l18 16 38-34" /></>}
    </svg>
  );
}
