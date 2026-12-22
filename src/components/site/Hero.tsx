import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { BUSINESS } from "@/data";
import { Btn, CountUp, prefersReduced } from "./common";
import { StatusPill } from "./Header";
import type { ControllerHandle } from "@/three/controllerScene";

function JobCard() {
  return (
    <div className="float-slow w-[290px] rounded-2xl border border-ink bg-[hsl(var(--ink-850)/.78)] p-5 shadow-ink backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="eyebrow text-[.7rem] text-ink-300">Job card #2471</span>
        <span className="whitespace-nowrap rounded-full bg-sun/15 px-2.5 py-1 text-xs font-semibold text-sun">On the bench</span>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[15px]">
        {[["Device", "PS5 DualSense"], ["Fault", "Left stick drifting"], ["Fix", "Hall-effect upgrade"], ["Part price", "R650 (pair)"]].map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-ink-300">{k}</dt>
            <dd className="tnum text-right font-medium text-white">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-center gap-3 border-t border-ink pt-3">
        <span className="font-mono text-xs text-sun">DRIFT +0.18 X</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full w-3/4 rounded-full grad-progress" /></span>
      </div>
    </div>
  );
}

const WORDS = ["Stick", "drift,", "dead", "HDMI,", "no", "power?"];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState<"loading" | "on" | "off">("loading");
  const [inView, setInView] = useState(false);

  useEffect(() => { const t = requestAnimationFrame(() => setInView(true)); return () => cancelAnimationFrame(t); }, []);

  useEffect(() => {
    let handle: ControllerHandle | undefined, dead = false, raf = 0;
    const c = canvas.current!;
    const ok = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
    if (!ok) { setGl("off"); return; }
    const start = () => import("@/three/controllerScene").then(({ mountController }) => {
      if (dead) return;
      try {
        handle = mountController(c, { reduced: prefersReduced(), mobile: matchMedia("(max-width: 767px)").matches });
        setGl("on");
      } catch { setGl("off"); }
    }).catch(() => setGl("off"));
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number }).requestIdleCallback;
    if (idle) idle(start, { timeout: 900 }); else setTimeout(start, 200);

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = section.current!.getBoundingClientRect();
        const pinned = r.height > innerHeight * 1.2; // desktop: hero is pinned while the controller opens
        const p = Math.min(1, Math.max(0, pinned ? -r.top / (r.height - innerHeight) : -r.top / (r.height * 0.75)));
        handle?.setProgress(p);
        // copy, job card and hint fade out together as one group
        const f = pinned ? Math.min(1, p * 2.2) : p * 1.3;
        if (inside.current) { const q = pinned ? Math.min(1, Math.max(0, (p - 0.45) * 3)) : 0; inside.current.style.opacity = String(q); inside.current.style.transform = `translateY(${(1 - q) * 24}px)`; }
        if (fade.current && !prefersReduced()) { fade.current.style.opacity = String(1 - f); fade.current.style.transform = `translateY(${f * -40}px)`; }
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { dead = true; removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); handle?.dispose(); };
  }, []);

  return (
    <section ref={section} id="top" className="relative isolate bg-ink-950 text-white md:h-[190svh]">
      <div className="grad-hero relative flex h-svh-full flex-col overflow-hidden md:sticky md:top-0 md:h-svh">
      <div className="bench-grid absolute inset-0 -z-10" aria-hidden="true" />
      {gl === "off" && (
        <div className="absolute right-[6%] top-1/2 -z-10 hidden h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--blue)/.45)_0%,hsl(var(--blue)/.2)_35%,hsl(var(--blue)/.06)_65%,transparent_100%)] md:block" aria-hidden="true" />
      )}
      <div className="scrim-hero absolute inset-0 -z-10 hidden md:block" aria-hidden="true" />

      <div ref={fade} className="flex flex-1 flex-col will-change-[opacity,transform]">
      <div ref={copy} className={`mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-4 pt-28 md:justify-center md:px-8 md:pb-16 md:pt-24 ${inView ? "in" : ""}`}>
        <div className="max-w-[44rem]">
          <div className="reveal flex flex-wrap items-center gap-2" data-reveal>
            <span className="eyebrow whitespace-nowrap rounded-full border border-ink bg-white/[.04] px-3 py-1.5 text-[.72rem] text-sun"><span className="hidden sm:inline">Console &amp; controller repairs</span><span className="sm:hidden">Console repairs</span> · Muizenberg</span>
            <StatusPill className="xl:hidden" />
          </div>
          <h1 className="mt-6 text-[clamp(2.6rem,min(7vw,9svh),5.4rem)] font-bold leading-[.95] tracking-[-.02em]">
            {WORDS.map((w, i) => <span key={i} className="word mr-[.22em]" style={{ ["--d" as string]: `${0.1 + i * 0.08}s` }}>{w}</span>)}
            <br />
            <span className="word text-blue-bright" style={{ ["--d" as string]: "0.62s" }}><span className="highlight px-1 text-white [-webkit-box-decoration-break:clone]">We fix it.</span></span>
          </h1>
          <p className="reveal mt-6 max-w-[50ch] text-[clamp(1.05rem,1.5vw,1.2rem)] leading-relaxed text-ink-200" data-reveal style={{ ["--d" as string]: ".5s" }}>
            PlayStation and Xbox repairs at the bench on Main Road, plus the parts, cables and pre-owned games to keep you playing.
            Send us the fault on WhatsApp and get your price before you drive over.
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: ".65s" }}>
            <Btn href="#quote" variant="blue">Get my repair quote <ArrowRight className="h-4 w-4" /></Btn>
            <Btn href="#shop" variant="ghost">Shop parts &amp; prices</Btn>
          </div>
          <dl className="reveal mt-10 grid max-w-xl grid-cols-3 gap-5 border-t border-ink pt-6" data-reveal style={{ ["--d" as string]: ".8s" }}>
            <div>
              <dt className="sr-only">Google rating</dt>
              <dd className="flex items-center gap-1.5 font-display text-2xl font-bold sm:text-3xl"><CountUp to={BUSINESS.rating} /> <Star className="h-5 w-5 fill-sun text-sun" /></dd>
              <dd className="text-sm text-ink-300">{BUSINESS.reviews} Google reviews</dd>
            </div>
            <div>
              <dt className="sr-only">Open</dt>
              <dd className="font-display text-2xl font-bold sm:text-3xl"><CountUp to={7} /> days</dd>
              <dd className="text-sm text-ink-300">a week</dd>
            </div>
            <div>
              <dt className="sr-only">Platforms</dt>
              <dd className="whitespace-nowrap font-display text-2xl font-bold sm:text-3xl">PS3–PS5</dd>
              <dd className="text-sm text-ink-300">&amp; Xbox 360 / One</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-28 right-10 hidden xl:block [@media(max-height:820px)]:hidden"><JobCard /></div>
      <a href="#repairs" className="absolute bottom-6 right-1/2 hidden translate-x-1/2 flex-col items-center gap-1 text-ink-300 transition-colors hover:text-white [@media(min-height:860px)]:md:flex">
        <span className="eyebrow text-[.68rem]">Scroll to open it up</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
      </div>
      <div ref={inside} className="pointer-events-none absolute left-[max(2.5rem,calc((100vw-80rem)/2+2rem))] top-1/2 hidden max-w-[24rem] -translate-y-1/2 opacity-0 md:block" aria-hidden="true">
        <p className="eyebrow flex items-center gap-3 text-sun"><span className="h-px w-8 bg-sun" />On the bench</p>
        <p className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.02]">Opened up, the fault is usually one small part.</p>
        <p className="mt-4 text-lg leading-relaxed text-ink-300">Worn stick modules, a loose HDMI port, a tired power supply. We find it, fit it and test it.</p>
      </div>
      <canvas ref={canvas} aria-hidden="true"
        className={`-z-10 -mt-4 h-[44svh] min-h-[280px] w-full transition-opacity duration-1000 md:absolute md:inset-0 md:mt-0 md:h-full ${gl === "on" ? "opacity-100" : "opacity-0"}`} />
      </div>
    </section>
  );
}
