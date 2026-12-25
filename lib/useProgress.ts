"use client";
import { useEffect, type RefObject } from "react";
import { clamp } from "./format";

/**
 * Calls `cb` with 0..1 while the element scrolls.
 * "pin": from the element's top reaching the top of the screen until its bottom reaches the bottom (use with position: sticky).
 * "pass": from the element entering at the bottom until it leaves at the top.
 * Pinning is pure CSS, so it stays smooth on phones: nothing here moves the page.
 */
export function useProgress(ref: RefObject<HTMLElement | null>, mode: "pin" | "pass", cb: (p: number) => void) {
  useEffect(() => {
    const el = ref.current; if (!el) return; let raf = 0, last = -1;
    const run = () => {
      raf = 0; const r = el.getBoundingClientRect(), h = innerHeight;
      const p = clamp(mode === "pin" ? -r.top / Math.max(1, r.height - h) : (h - r.top) / (h + r.height));
      if (p !== last) { last = p; cb(p); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
    // cb is expected to be stable (writes to refs)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, mode]);
}
