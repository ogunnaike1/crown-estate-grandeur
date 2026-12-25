"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Currency } from "@/content/properties";

type Store = { currency: Currency; setCurrency: (c: Currency) => void; saved: string[]; toggleSaved: (slug: string) => void };
const Ctx = createContext<Store | null>(null);
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private browsing: keep it in memory */ } };

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, set] = useState<Currency>("USD");
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    const c = read("ceg-currency"); if (c === "USD" || c === "NGN") set(c);
    try { const s = JSON.parse(read("ceg-saved") ?? "[]"); if (Array.isArray(s)) setSaved(s.filter((x) => typeof x === "string")); } catch { /* ignore */ }
  }, []);
  const setCurrency = useCallback((c: Currency) => { set(c); write("ceg-currency", c); }, []);
  const toggleSaved = useCallback((slug: string) => setSaved((s) => {
    const n = s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]; write("ceg-saved", JSON.stringify(n)); return n;
  }), []);
  const v = useMemo(() => ({ currency, setCurrency, saved, toggleSaved }), [currency, setCurrency, saved, toggleSaved]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export function useStore() { const c = useContext(Ctx); if (!c) throw new Error("useStore needs StoreProvider"); return c; }
