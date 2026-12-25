"use client";
import { useEffect, useRef, useState } from "react";
import { useProgress } from "@/lib/useProgress";
import { Button } from "./ui";

const COUNT = 72;
const steps = [
  { at: 0, title: "Find the ground", body: "Choose a plot in person or on a live video walk. Flags mark the corners, so you see what you are paying for." },
  { at: 0.13, title: "Draw the line", body: "A survey fixes the boundary. Your lawyer checks it against the land registry before any money moves." },
  { at: 0.28, title: "Lay the base", body: "Once the papers are in your name, nothing rushes you. Start when the time and the budget are right." },
  { at: 0.44, title: "Let it rise", body: "Follow the walls, the roof and the bills from wherever you live." },
  { at: 0.86, title: "Come home", body: "The lights are on and somebody has started the rice." },
];

export default function BuildStory() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const st = useRef({ want: 0, now: 0, shown: -1, raf: 0 });
  const imgs = useRef<(HTMLImageElement | undefined)[]>([]);
  const [step, setStep] = useState(0);

  const paint = useRef(() => {});
  paint.current = () => {
    const s = st.current, c = canvas.current; s.raf = 0; if (!c) return;
    s.now += (s.want - s.now) * 0.2; if (Math.abs(s.want - s.now) < 0.001) s.now = s.want;
    let i = Math.round(s.now * (COUNT - 1)), f = imgs.current[i];
    for (let d = 1; !f && d < COUNT; d++) { f = imgs.current[i - d] ?? imgs.current[i + d]; if (f) i = imgs.current[i - d] ? i - d : i + d; }
    if (f && i !== s.shown) { const x = c.getContext("2d"); if (x) { x.clearRect(0, 0, c.width, c.height); x.drawImage(f, 0, 0, c.width, c.height); s.shown = i; } }
    if (s.now !== s.want) s.raf = requestAnimationFrame(() => paint.current());
  };
  const kick = () => { const s = st.current; if (!s.raf) s.raf = requestAnimationFrame(() => paint.current()); };

  useEffect(() => {
    const el = root.current!; let live = true, begun = false;
    const small = innerWidth < 800;
    /* Coarse frames first, then the gaps, so scrubbing works before everything has arrived. */
    const order: number[] = []; for (const gap of [12, 6, 3, 1]) for (let i = 0; i < COUNT; i += gap) if (!order.includes(i)) order.push(i);
    if (!order.includes(COUNT - 1)) order.unshift(COUNT - 1);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || begun) return; begun = true; let at = 0;
      const pull = () => { if (!live || at >= order.length) return; const i = order[at++]; const f = new Image(); f.decoding = "async"; f.onload = () => { if (!live) return; imgs.current[i] = f; st.current.shown = -1; kick(); pull(); }; f.onerror = pull; f.src = `/build/${small ? "s" : "l"}/${String(i).padStart(2, "0")}.webp`; };
      for (let n = 0; n < 6; n++) pull();
    }, { rootMargin: "1200px" });
    io.observe(el); const s = st.current;
    return () => { live = false; io.disconnect(); cancelAnimationFrame(s.raf); s.raf = 0; imgs.current = []; };
  }, []);

  useProgress(root, "pin", (p) => {
    root.current?.style.setProperty("--p", p.toFixed(4));
    const q = Math.min(1, p / 0.94); st.current.want = q; kick();
    let k = 0; steps.forEach((s, i) => { if (q >= s.at) k = i; }); setStep(k);
  });

  return (
    <section ref={root} className="build" aria-label="From bare land to a finished home">
      <div className="build__pin">
        <h2 className="build__big"><span>Build</span> <span>tomorrow</span> <span>today</span></h2>
        <canvas ref={canvas} width={1080} height={777} role="img" aria-label="An architectural model: bare land is flagged, outlined in gold, then a family house rises on it and its windows light up" />
        <div className="build__rail" aria-hidden="true"><i />{steps.map((s) => <b key={s.title} style={{ "--at": s.at } as React.CSSProperties} />)}</div>
        <ol className="build__steps">
          {steps.map((s, i) => <li key={s.title} className="glass" data-on={i === step} data-past={i < step}><h3>{s.title}</h3><p>{s.body}</p>{i === steps.length - 1 && <Button href="/land-banking">Look at the plots</Button>}</li>)}
        </ol>
      </div>
    </section>
  );
}
