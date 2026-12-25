"use client";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { slides } from "@/content/site";
import { Button } from "./ui";
import { clamp } from "@/lib/format";

/*
 * The carousel is a pane of reeded glass. At rest the pane stands at the edge of the picture and you see the NEXT
 * scene through it, broken up by the ribs. To change slide the pane sweeps across and leaves the next scene clear.
 */
const VERT = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;varying vec2 v;
uniform sampler2D a,b;uniform vec2 res,sa,sb,fa,fb,par;uniform float e,w,axis,za,zb,rib,tall;
vec2 cov(vec2 u,vec2 s,vec2 f,float z){float R=res.x/(res.y*tall),I=s.x/s.y;vec2 k=R>I?vec2(1.,I/R):vec2(R/I,1.);k/=z;return clamp(f*(1.-k)+u*k+par*.006,.001,.999);}
vec3 A(vec2 u){return texture2D(a,cov(vec2(u.x,u.y/tall),sa,fa,za)).rgb;}
vec3 B(vec2 u){return texture2D(b,cov(vec2(u.x,u.y/tall),sb,fb,zb)).rgb;}
void main(){
  float p=mix(v.x,v.y,axis),L=mix(res.x,res.y,axis);
  vec3 c;float low=axis*(1.-smoothstep(.99,1.,tall))*smoothstep(tall-.27,tall-.02,v.y);
  if(p<e)c=mix(A(v),vec3(.04,.063,.2),low);
  else if(p>e+w)c=mix(B(v),vec3(.04,.063,.2),low);
  else{
    float x=v.x*res.x/rib,f=fract(x)-.5,cell=(floor(x)+.5)*rib/res.x;
    float bend=sin(f*3.14159);
    vec2 u=vec2(cell+bend*rib*2.3/res.x,mix(v.y,(.24+.34*(p-e)/w)*tall,axis));
    float s=rib*.55;vec3 q=vec3(0.);
    q+=B(u)*.3;q+=B(u+vec2(s*.5,s)/res)*.175;q+=B(u-vec2(s*.5,s)/res)*.175;q+=B(u+vec2(-s*.6,s*1.8)/res)*.175;q+=B(u-vec2(-s*.6,s*1.8)/res)*.175;
    float sh=.74+.34*cos(f*3.14159+.5);
    q*=sh;
    q=mix(q,vec3(.055,.075,.2),.26);
    q+=vec3(1.,.95,.86)*(pow(max(0.,1.-abs(f+.3)*7.),2.)*.17+pow(max(0.,1.-abs(f-.42)*12.),2.)*.08);
    float d=min(p-e,e+w-p)*L;
    q+=vec3(1.,.9,.72)*exp(-d*.55)*.55;
    c=q;
  }
  float g=smoothstep(.35,1.,v.y);
  c=mix(c,c*vec3(.18,.2,.34),g*.78);
  c=mix(c,c*vec3(.35,.38,.55),smoothstep(.26,0.,v.y)*.82);
  c=mix(c,c*vec3(.2,.22,.34),axis*smoothstep(.17,.5,v.y)*(1.-smoothstep(.95,1.,tall))*.62);
  c=mix(c,c*vec3(.4,.42,.58),(1.-axis)*smoothstep(.62,.0,v.x)*.45);
  gl_FragColor=vec4(c,1.);
}`;
const REST = 6800, SWEEP = 1500, ENTER = 950;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const out = (t: number) => 1 - (1 - t) ** 3;
const N = slides.length;
/** The plot the hero is cut down to, in percent. styles/hero.css uses the same numbers in its clip-path. */
const CORNERS = [[7, 17], [95, 10.5], [91, 86], [10, 91]] as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), line = useRef<SVGSVGElement>(null);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [gl, setGl] = useState(false);
  const go = useRef<(to?: number) => void>(() => {});
  const play = useRef(true); play.current = playing;
  const idx = useRef(0), scrolled = useRef(0);

  useEffect(() => {
    const cv = canvas.current!, st = stage.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) setPlaying(false);
    const g = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!g || still) { go.current = (to) => { const n = ((to ?? idx.current + 1) + N) % N; idx.current = n; setI(n); }; return; }
    const sh = (t: number, s: string) => { const o = g.createShader(t)!; g.shaderSource(o, s); g.compileShader(o); return o; };
    const pr = g.createProgram()!; g.attachShader(pr, sh(g.VERTEX_SHADER, VERT)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, "p"); g.vertexAttribPointer(g.getAttribLocation(pr, "p"), 2, g.FLOAT, false, 0, 0);
    const U = Object.fromEntries(["a", "b", "res", "sa", "sb", "fa", "fb", "par", "e", "w", "axis", "za", "zb", "rib", "tall"].map((n) => [n, g.getUniformLocation(pr, n)]));
    g.uniform1i(U.a, 0); g.uniform1i(U.b, 1);
    let portrait = innerHeight > innerWidth * 1.05;
    const tex: { t: WebGLTexture; s: [number, number]; ok: boolean; wait?: Promise<void> }[] = slides.map(() => ({ t: g.createTexture()!, s: [16, 9], ok: false }));
    let dead = false;
    const load = (k: number) => {
      const T = tex[k]; if (T.wait) return T.wait;
      return (T.wait = new Promise((res) => {
        const im = new Image(); im.decoding = "async";
        im.onload = () => {
          if (dead) return res();
          try {
            g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, T.t);
            g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im);
            for (const [a, b] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]] as const) g.texParameteri(g.TEXTURE_2D, a, b);
            T.s = [im.naturalWidth, im.naturalHeight]; T.ok = true;
          } catch { /* keeps the plain picture */ }
          res();
        };
        im.onerror = () => res();
        im.src = `${slides[k].image}${portrait ? "-m" : ""}.webp`;
      }));
    };
    let W = 0, H = 0, css = 1;
    const size = () => { const r = st.getBoundingClientRect(); css = Math.min(devicePixelRatio || 1, innerWidth < 800 ? 2 : 1.5); W = Math.round(st.clientWidth * css); H = Math.round(st.clientHeight * css); if (r.width) { cv.width = W; cv.height = H; g.viewport(0, 0, W, H); } };
    size(); const ro = new ResizeObserver(size); ro.observe(st);

    let A = 0, B = 1 % N, phase: "rest" | "sweep" | "enter" = "enter", t0 = 0, last = 0, acc = 0, raf = 0, seen = true, titled = true;
    const born = slides.map(() => 0), mouse = [0, 0], par = [0, 0];
    const paneW = () => (portrait ? 0.17 : 0.27);
    const start = (to?: number) => { if (phase === "sweep") return; if (to !== undefined) { const n = (to + N) % N; if (n === A) return; B = n; } if (!tex[B].ok) { load(B).then(() => tex[B].ok && start(to)); return; } phase = "sweep"; t0 = 0; titled = false; born[B] = last; };
    go.current = start;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame); if (!seen || document.hidden) { last = now; return; }
      const dt = Math.min(60, now - last); last = now; const w = paneW(); t0 += dt;
      let e = 1 - w;
      if (phase === "enter") { const k = clamp(t0 / ENTER); e = 1 - w * out(k); if (k === 1) { phase = "rest"; acc = 0; } }
      else if (phase === "sweep") {
        const k = clamp(t0 / SWEEP); e = 1 - w - ease(k); // from (1-w) to (-w)
        if (k > 0.34 && !titled) { titled = true; idx.current = B; setI(B); }
        if (k === 1) { A = B; B = (A + 1) % N; phase = "enter"; t0 = 0; load(B); load((B + 1) % N); if (!tex[B].ok) phase = "enter"; }
      } else if (play.current && tex[B].ok) { acc += dt; if (acc > REST) start(); }
      st.style.setProperty("--e", String(e)); st.style.setProperty("--k", String(phase === "rest" ? clamp(acc / REST) : phase === "sweep" ? 1 : 0)); st.dataset.phase = phase;
      if (!tex[A].ok) return;
      par[0] += (mouse[0] - par[0]) * 0.05; par[1] += (mouse[1] - par[1]) * 0.05;
      const z = (k: number) => 1.02 + 0.07 * out(clamp((now - born[k]) / 11000));
      const f = (k: number) => (portrait ? slides[k].focusMobile : slides[k].focus);
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tex[A].t); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, tex[tex[B].ok ? B : A].t);
      const b = tex[B].ok ? B : A;
      g.uniform2f(U.res, W, H); g.uniform2f(U.sa, ...tex[A].s); g.uniform2f(U.sb, ...tex[b].s); g.uniform2f(U.fa, ...f(A)); g.uniform2f(U.fb, ...f(b)); g.uniform2f(U.par, par[0], par[1]);
      g.uniform1f(U.e, e); g.uniform1f(U.w, w); g.uniform1f(U.axis, portrait ? 1 : 0); g.uniform1f(U.za, z(A)); g.uniform1f(U.zb, phase === "sweep" ? z(b) : 1.02); g.uniform1f(U.rib, (portrait ? 17 : 30) * css);
      g.uniform1f(U.tall, portrait ? 0.72 + 0.28 * scrolled.current : 1);
      g.drawArrays(g.TRIANGLES, 0, 3);
    };
    load(0).then(() => { if (dead || !tex[0].ok) return; setGl(true); born[0] = performance.now(); last = performance.now(); raf = requestAnimationFrame(frame); load(1); });
    const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; }); io.observe(st);
    const move = (ev: PointerEvent) => { if (ev.pointerType === "mouse") { mouse[0] = ev.clientX / innerWidth - 0.5; mouse[1] = ev.clientY / innerHeight - 0.5; } };
    addEventListener("pointermove", move, { passive: true });
    const turn = () => { const p = innerHeight > innerWidth * 1.05; if (p !== portrait) { portrait = p; tex.forEach((T) => { T.wait = undefined; }); load(A); load(B); } };
    addEventListener("resize", turn);
    const lost = (ev: Event) => { ev.preventDefault(); cancelAnimationFrame(raf); setGl(false); }; cv.addEventListener("webglcontextlost", lost);
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", move); removeEventListener("resize", turn); cv.removeEventListener("webglcontextlost", lost); };
  }, []);

  /* On scroll the picture is cut down to a surveyed plot: four uneven corners, a gold line, four flags. */
  useEffect(() => {
    const el = root.current!; let raf = 0;
    const fit = () => { const s = line.current; if (!s) return; const w = s.clientWidth, h = s.clientHeight; s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.firstElementChild?.setAttribute("points", CORNERS.map(([x, y]) => `${(x * w) / 100},${(y * h) / 100}`).join(" ")); };
    fit(); const ro = new ResizeObserver(fit); ro.observe(line.current!);
    const run = () => { raf = 0; const r = el.getBoundingClientRect(); const s = clamp(-r.top / Math.max(1, r.height - innerHeight)); scrolled.current = s; el.style.setProperty("--s", s.toFixed(4)); };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); }; run();
    addEventListener("scroll", on, { passive: true }); return () => { ro.disconnect(); removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  const touch = useRef<[number, number] | null>(null);
  const next = useCallback(() => go.current(), []);
  const s = slides[i], n = slides[(i + 1) % N];
  return (
    <section ref={root} className="hero" aria-roledescription="carousel" aria-label="What we do"
      onKeyDown={(e) => { if (e.key === "ArrowRight") go.current(idx.current + 1); if (e.key === "ArrowLeft") go.current(idx.current - 1); }}>
      <div className="hero__pin">
        <div ref={stage} className={`hero__stage${gl ? " is-gl" : ""}`}
          onTouchStart={(e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
          onTouchEnd={(e) => { if (!touch.current) return; const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1]; touch.current = null; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go.current(idx.current + (dx < 0 ? 1 : -1)); }}>
          <picture>
            <source media="(max-aspect-ratio: 20/21)" srcSet={`${s.image}-m.webp`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${s.image}.webp`} alt={s.alt} fetchPriority="high" />
          </picture>
          <canvas ref={canvas} aria-hidden="true" />
          <div className="hero__copy" aria-live={playing ? "off" : "polite"}>
            <h1 key={`t${i}`} className="hero__title">{s.title.split(" ").map((w, k) => <Fragment key={k}><span><span style={{ "--n": k } as React.CSSProperties}>{w}</span></span>{" "}</Fragment>)}</h1>
            <div key={`b${i}`} className="hero__body"><p>{s.body}</p><div className="row"><Button href={s.cta.href}>{s.cta.label}</Button><Button href="/contact" kind="glass">Book a call</Button></div></div>
          </div>
          <button type="button" className="hero__next" onClick={next} aria-label={`Next: ${n.name}`}><span>Next</span><strong>{n.name}</strong></button>
          <i className="hero__edge" aria-hidden="true" />
          <div className="hero__ctrl">
            {slides.map((x, k) => <button key={x.id} type="button" aria-label={x.name} aria-current={k === i} onClick={() => go.current(k)} />)}
            <button type="button" className="hero__play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause the slides" : "Play the slides"}>{playing ? <svg viewBox="0 0 16 16"><path d="M4 2v12M12 2v12" /></svg> : <svg viewBox="0 0 16 16"><path d="M4 2l9 6-9 6z" /></svg>}</button>
          </div>
        </div>
        <svg ref={line} className="hero__line" aria-hidden="true"><polygon pathLength={1} /></svg>
        {CORNERS.map(([x, y], k) => <svg key={k} className="hero__flag" style={{ left: `${x}%`, top: `${y}%`, "--n": k, "--f": x > 50 ? -1 : 1 } as React.CSSProperties} viewBox="0 0 30 60" aria-hidden="true"><path d="M2 60V2" /><path d="M2 2l26 9L2 21z" /></svg>)}
      </div>
      <Link href="#find" className="sr">Skip the slides</Link>
    </section>
  );
}
