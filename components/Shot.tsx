"use client";
import { useRef } from "react";
import { useProgress } from "@/lib/useProgress";

/** A photo cut to a surveyed plot. The cut eases open and the picture drifts a little as it crosses the screen. */
export default function Shot({ src, alt, sizes = "(max-width: 820px) 100vw, 46vw", eager = false, flip = false }: { src: string; alt: string; sizes?: string; eager?: boolean; flip?: boolean }) {
  const el = useRef<HTMLSpanElement>(null);
  useProgress(el, "pass", (p) => el.current?.style.setProperty("--v", p.toFixed(3)));
  return (
    <span ref={el} className="shot" data-flip={flip}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${src}.webp`} srcSet={`${src}-s.webp 760w, ${src}.webp 1296w`} sizes={sizes} alt={alt} width={1296} height={864} loading={eager ? "eager" : "lazy"} decoding="async" />
    </span>
  );
}
