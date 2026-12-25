"use client";
/* eslint-disable @next/next/no-img-element */
import Lenis from "lenis";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { useStore } from "./Store";
import { CurrencySwitch } from "./ui";

export function Lockup() {
  return <span className="lockup"><img src="/brand/crown.webp" alt="" width={611} height={460} /><img src="/brand/wordmark.webp" alt={site.name} width={1200} height={171} /></span>;
}

export default function Chrome() {
  const path = usePathname(); const { saved } = useStore();
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null), menu = useRef<HTMLDialogElement>(null);

  /* Weighted wheel scrolling on desktop only. Phones keep their own native scroll. */
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.11, anchors: true }); let raf = requestAnimationFrame(function f(t) { l.raf(t); raf = requestAnimationFrame(f); });
    return () => { cancelAnimationFrame(raf); l.destroy(); };
  }, []);
  useEffect(() => {
    let y = scrollY;
    const on = () => { const n = scrollY, el = bar.current; if (!el) return; el.dataset.solid = String(n > innerHeight * 0.12); if (Math.abs(n - y) > 6) { el.dataset.away = String(n > y && n > innerHeight * 0.2); y = n; } };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, [path]);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { const d = menu.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);

  const here = (h: string) => (path === h || path.startsWith(h + "/") ? "page" : undefined);
  return (
    <>
      <a href="#main" className="skip">Skip to the page</a>
      <header ref={bar} className="bar" data-home={path === "/"}>
        <Link href="/" className="bar__logo" aria-label={`${site.name}, home`}><Lockup /></Link>
        <nav aria-label="Main">{nav.map((n) => <Link key={n.href} href={n.href} aria-current={here(n.href)}>{n.label}</Link>)}</nav>
        <div className="bar__side"><CurrencySwitch /><Link href="/contact" className="bar__call">Book a call</Link></div>
      </header>

      <nav className="dock glass" aria-label="Quick">
        <Link href="/properties" aria-current={here("/properties")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5L12 4l9 7.5M5.5 10v10h13V10" /></svg>Homes</Link>
        <Link href="/properties?saved=1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V3.6L18.6 8 6 12.6" /></svg>Saved{saved.length > 0 && <b>{saved.length}</b>}</Link>
        <a href={site.phoneHref}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.8a12 12 0 005 5L15.500 13l4.500 2v4c0 1-1 2-2 2C10 20.500 3.500 14 3 6c0-1 1-2 2-2z" /></svg>Call</a>
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h10" /></svg>Menu</button>
      </nav>

      <dialog ref={menu} className="menu" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} aria-label="Menu">
        <div className="menu__top"><Lockup /><button type="button" onClick={() => setOpen(false)}>Close</button></div>
        <ul>{[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((n, i) => <li key={n.href} style={{ "--n": i } as React.CSSProperties}><Link href={n.href} aria-current={path === n.href ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</Link></li>)}</ul>
        <div className="menu__foot"><span>Show prices in</span><CurrencySwitch /></div>
      </dialog>
    </>
  );
}
