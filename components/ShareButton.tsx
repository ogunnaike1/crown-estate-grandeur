"use client";
import { useState } from "react";
export default function ShareButton({ title }: { title: string }) {
  const [t, setT] = useState("Share");
  return <button type="button" className="save save--label" onClick={async () => {
    const url = location.href;
    try { if (navigator.share) { await navigator.share({ title, url }); return; } await navigator.clipboard.writeText(url); setT("Link copied"); } catch (e) { if ((e as Error).name !== "AbortError") setT("Copy the address bar"); }
    setTimeout(() => setT("Share"), 2400);
  }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7.500 7.500L12 3l4.500 4.500M5 12v8h14v-8" /></svg><span aria-live="polite">{t}</span></button>;
}
