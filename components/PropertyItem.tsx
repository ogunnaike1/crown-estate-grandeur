"use client";
import Link from "next/link";
import type { Property } from "@/content/properties";
import { specs } from "@/lib/format";
import { Price, SaveButton } from "./ui";
import Shot from "./Shot";

export default function PropertyItem({ property: p, level = 3, flip = false }: { property: Property; level?: 2 | 3; flip?: boolean }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <article className="item">
      <Link href={`/properties/${p.slug}`} className="item__photo" tabIndex={-1} aria-hidden="true"><Shot src={p.photos[0].src} alt="" flip={flip} /></Link>
      <div className="item__text">
        <div className="item__head"><H><Link href={`/properties/${p.slug}`}>{p.name}</Link></H><SaveButton slug={p.slug} name={p.name} /></div>
        <p className="item__price"><Price property={p} /></p>
        <p>{p.place}</p>
        <ul>{specs(p).map((s) => <li key={s}>{s}</li>)}</ul>
        {p.sample && <small>Sample listing</small>}
      </div>
    </article>
  );
}
