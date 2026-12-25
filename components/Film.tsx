"use client";
import { useRef, useState } from "react";
import { useProgress } from "@/lib/useProgress";
import { clamp } from "@/lib/format";

/** The brand film opens from a plot-shaped window to the full screen as you scroll. Sound plays only when asked for. */
export default function Film() {
  const root = useRef<HTMLElement>(null), video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useProgress(root, "pin", (p) => root.current?.style.setProperty("--o", clamp(p / 0.62).toFixed(4)));
  return (
    <section ref={root} className="film">
      <div className="film__pin">
        <div className="film__win" data-on={on}>
          <video ref={video} src="/media/film.mp4" preload="none" playsInline controls={on} onEnded={() => setOn(false)} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {!on && <picture><source media="(max-width: 820px)" srcSet="/hero/host-m.webp" /><img className="film__still" src="/hero/host.webp" alt="" loading="lazy" /></picture>}
          {!on && <button type="button" onClick={() => { setOn(true); video.current?.play().catch(() => setOn(true)); }}><i className="glass"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg></i><span>Play the film, 30 seconds with sound</span></button>}
        </div>
        <h2>Where everyone is treated like royalty</h2>
      </div>
    </section>
  );
}
