"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";

/** Swipe on a phone, arrows or thumbnails anywhere. It is a native scroller, so the swipe is the phone's own. */
export default function Gallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const row = useRef<HTMLDivElement>(null); const [i, setI] = useState(0);
  const go = (n: number) => { const r = row.current; if (!r) return; const k = (n + photos.length) % photos.length; r.scrollTo({ left: k * r.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  return (
    <div className="gal" role="group" aria-roledescription="carousel" aria-label="Photos">
      <div ref={row} className="gal__row" tabIndex={0} aria-label={`Photo ${i + 1} of ${photos.length}`}
        onScroll={(e) => { const r = e.currentTarget; setI(Math.round(r.scrollLeft / Math.max(1, r.clientWidth))); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); } }}>
        {photos.map((p, k) => <img key={p.src} src={`${p.src}.webp`} srcSet={`${p.src}-s.webp 760w, ${p.src}.webp 1296w`} sizes="(max-width: 820px) 100vw, 58vw" alt={p.alt} width={1296} height={864} loading={k ? "lazy" : "eager"} draggable={false} />)}
      </div>
      <div className="gal__bar">
        <div className="gal__thumbs">{photos.map((p, k) => <button key={p.src} type="button" aria-label={`Photo ${k + 1}: ${p.alt}`} aria-current={k === i} onClick={() => go(k)}><img src={`${p.src}-s.webp`} alt="" width={760} height={507} loading="lazy" /></button>)}</div>
        <div className="gal__nav"><button type="button" aria-label="Previous photo" onClick={() => go(i - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button><button type="button" aria-label="Next photo" onClick={() => go(i + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button></div>
      </div>
    </div>
  );
}
