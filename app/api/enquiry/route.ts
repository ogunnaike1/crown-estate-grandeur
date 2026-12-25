import { NextResponse } from "next/server";
import { site } from "@/content/site";

export const runtime = "nodejs";
const hits = new Map<string, number[]>(); // per-instance limit; put a shared store behind it if spam becomes a problem
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 6) return fail(`Too many messages from here. Please call ${site.phone}.`, 429);
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b || typeof b !== "object") return fail("That message could not be read.", 400);
  if (text(b.website, 200)) return NextResponse.json({ ok: true }); // honeypot: bots only
  const row = {
    name: text(b.name, 120), email: text(b.email, 200), phone: text(b.phone, 40), topic: text(b.topic, 120), about: text(b.about, 200),
    message: text(b.message, 3000), call_date: /^\d{4}-\d{2}-\d{2}$/.test(text(b.callDate, 10)) ? text(b.callDate, 10) : null,
    call_hour_lagos: /^\d{1,2}$/.test(text(b.callHourLagos, 2)) && Number(b.callHourLagos) < 24 ? Number(b.callHourLagos) : null, zone: text(b.zone, 60),
  };
  if (!row.name) return fail("Please add your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) return fail("Please check the email address.", 400);

  const e = process.env, jobs: Promise<Response>[] = [];
  if (e.SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY)
    jobs.push(fetch(`${e.SUPABASE_URL}/rest/v1/enquiries`, { method: "POST", headers: { apikey: e.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${e.SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(row) }));
  if (e.RESEND_API_KEY && e.ENQUIRY_TO_EMAIL && e.ENQUIRY_FROM_EMAIL)
    jobs.push(fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${e.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: e.ENQUIRY_FROM_EMAIL, to: e.ENQUIRY_TO_EMAIL.split(",").map((x) => x.trim()), reply_to: row.email, subject: `Website enquiry: ${row.about || row.topic || "General"}`.replace(/[\r\n]+/g, " "), text: Object.entries(row).filter(([, v]) => v !== null && v !== "").map(([k, v]) => `${k}: ${v}`).join("\n") }) }));
  if (!jobs.length) return fail(`Online messages are not switched on yet. Please call ${site.phone}.`, 503);
  recent.push(now); hits.set(ip, recent);
  const done = await Promise.allSettled(jobs);
  const ok = done.some((r) => r.status === "fulfilled" && r.value.ok);
  done.forEach((r) => { if (r.status === "rejected" || !r.value.ok) console.error("enquiry delivery failed", r.status === "rejected" ? r.reason : r.value.status); });
  return ok ? NextResponse.json({ ok: true }) : fail(`That did not send. Please call ${site.phone}.`, 502);
}
