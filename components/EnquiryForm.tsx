"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { clock, LAGOS, offsetFromLagos, zones } from "@/lib/time";
import { Button } from "./ui";

const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";
const topics = ["Buy a home in Nigeria", "Buy a home in the United States", "Lease a home", "Hold land", "Something else"];
type State = { s: "idle" | "busy" | "done" | "error"; msg?: string };

export default function EnquiryForm({ subject, topic, withCall = true }: { subject?: string; topic?: string; withCall?: boolean }) {
  const q = useSearchParams();
  const [st, setSt] = useState<State>({ s: "idle" });
  const [zone, setZone] = useState("America/New_York");
  const [hour, setHour] = useState("");
  const [min, setMin] = useState("");
  useEffect(() => {
    const h = q.get("hour"), z = q.get("zone"); if (h && /^\d{1,2}$/.test(h) && Number(h) < 24) setHour(h); if (z && zones.some((x) => x.id === z)) setZone(z);
    const d = new Date(Date.now() + 86_400_000); setMin(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, [q]);
  const asked = topics.find((t) => t === (topic ?? q.get("topic"))) ?? topics[0];
  const about = subject ?? q.get("about") ?? "";
  const diff = offsetFromLagos(zone);
  const local = (h: number) => { const t = (((h + diff) % 24) + 24) % 24; return clock(Math.floor(t), Math.round((t % 1) * 60)); };

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const data = Object.fromEntries(new FormData(form));
    if (PREVIEW) { setSt({ s: "error", msg: "This is a preview, so nothing was sent. On the live site this goes to the team." }); return; }
    setSt({ s: "busy" });
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) { setSt({ s: "error", msg: j.error ?? `That did not send. Please call ${site.phone}.` }); return; }
      form.reset(); setSt({ s: "done" });
    } catch { setSt({ s: "error", msg: `That did not send. Check your connection and try again, or call ${site.phone}.` }); }
  }
  if (st.s === "done") return <div className="form form--done" role="status"><h3>Your message is with us</h3><p>We will write back to the email you gave. If it is urgent, call {site.phone}.</p><Button kind="line" onClick={() => setSt({ s: "idle" })}>Send another message</Button></div>;
  return (
    <form className="form" onSubmit={send}>
      {about && <p className="form__about">About <strong>{about}</strong><input type="hidden" name="about" value={about} /></p>}
      <div className="field"><label htmlFor="e-name">Your name</label><input id="e-name" name="name" autoComplete="name" required maxLength={120} /></div>
      <div className="field"><label htmlFor="e-email">Email</label><input id="e-email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="field"><label htmlFor="e-phone">Phone or WhatsApp, with country code</label><input id="e-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
      <div className="field"><label htmlFor="e-topic">What can we help with?</label><select id="e-topic" name="topic" defaultValue={asked}>{topics.map((t) => <option key={t}>{t}</option>)}</select></div>
      {withCall && <fieldset><legend>When should we call? Leave blank if you prefer email.</legend>
        <div className="field"><label htmlFor="e-date">Day</label><input id="e-date" name="callDate" type="date" min={min || undefined} /></div>
        <div className="field"><label htmlFor="e-zone">You are in</label><select id="e-zone" name="zone" value={zone} onChange={(e) => setZone(e.target.value)}>{zones.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}</select></div>
        <div className="field"><label htmlFor="e-hour">Time</label><select id="e-hour" name="callHourLagos" value={hour} onChange={(e) => setHour(e.target.value)}><option value="">Any time</option>{Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{local(h)}{zone === LAGOS ? "" : ` (${clock(h)} in Nigeria)`}</option>)}</select></div>
      </fieldset>}
      <div className="field field--wide"><label htmlFor="e-msg">Anything we should know</label><textarea id="e-msg" name="message" rows={4} maxLength={3000} /></div>
      <div className="trap" aria-hidden="true"><label>Company site<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form__end"><Button type="submit" disabled={st.s === "busy"}>{st.s === "busy" ? "Sending" : "Send message"}</Button><p>A call time is a request until we confirm it.</p></div>
      <p className="form__msg" role="alert">{st.s === "error" ? st.msg : ""}</p>
    </form>
  );
}
