"use client";
import Link from "next/link";
import { money, priceLabel } from "@/lib/format";
import type { Property } from "@/content/properties";
import { useStore } from "./Store";

export function Button({ href, children, kind = "brass", onClick, type, disabled }: { href?: string; children: React.ReactNode; kind?: "brass" | "glass" | "ink" | "line"; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean }) {
  const cls = `btn btn--${kind}`;
  if (href?.startsWith("/")) return <Link href={href} className={cls} onClick={onClick}><span>{children}</span></Link>;
  if (href) return <a href={href} className={cls} onClick={onClick}><span>{children}</span></a>;
  return <button type={type ?? "button"} className={cls} onClick={onClick} disabled={disabled}><span>{children}</span></button>;
}
export function Price({ property }: { property: Property }) { const { currency } = useStore(); return <>{priceLabel(property, currency)}</>; }
export function Money({ ngn }: { ngn: number }) { const { currency } = useStore(); return <>{money(ngn, "NGN", currency)}</>; }

export function CurrencySwitch() {
  const { currency, setCurrency } = useStore();
  return (
    <div className="cur" role="group" aria-label="Show prices in">
      {(["USD", "NGN"] as const).map((c) => (
        <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)} aria-label={c === "USD" ? "US dollars" : "Nigerian naira"}>{c === "USD" ? "$" : "₦"}</button>
      ))}
    </div>
  );
}
export function SaveButton({ slug, name, label }: { slug: string; name: string; label?: boolean }) {
  const { saved, toggleSaved } = useStore(); const on = saved.includes(slug);
  return (
    <button type="button" className={`save${label ? " save--label" : ""}`} aria-pressed={on} aria-label={`${on ? "Remove" : "Save"} ${name}`} onClick={() => toggleSaved(slug)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V3.6L18.6 8 6 12.6" /></svg>
      {label && <span>{on ? "Saved" : "Save"}</span>}
    </button>
  );
}
