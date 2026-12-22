import { useEffect, useRef, useState } from "react";
import { ArrowRight, Cable, Check, Fan, Gamepad2, MonitorSmartphone, Power, TerminalSquare } from "lucide-react";
import { Btn, SectionHead, WhatsAppIcon, prefersReduced } from "./common";
import { Photo } from "./Photo";
import { STOCK, waLink } from "@/data";
import { cn } from "@/lib/utils";

const SERVICES = [
  { icon: Gamepad2, img: STOCK.stickDrift, title: "Stick drift repairs", short: "Controllers walking on their own", body: "Character walking on its own or the camera creeping? We replace worn analog sticks and caps on PlayStation and Xbox controllers.", tags: ["DualSense", "DualShock 4", "DualShock 3", "Xbox One"], note: "Drift-proof hall-effect & TMR upgrades" },
  { icon: MonitorSmartphone, img: STOCK.hdmi, title: "HDMI port replacement", short: "No picture or a loose port", body: "No picture, flickering, or a loose port from a yanked cable. We fit a new HDMI port and test the output before you collect.", tags: ["PS5", "PS4", "PS4 Slim"], note: "Ports in stock from R200" },
  { icon: Power, img: STOCK.power, title: "Power supply repairs", short: "Won't switch on or cuts out", body: "Console won't switch on, beeps and shuts down, or cuts out mid-game. We diagnose the power supply and board before quoting.", tags: ["PlayStation", "Xbox"], note: "Diagnosis before any work" },
  { icon: TerminalSquare, img: STOCK.software, title: "Software repairs", short: "Boot loops and update errors", body: "Boot loops, failed updates and safe-mode errors. We reinstall and restore system software so your console starts cleanly.", tags: ["Boot loops", "Update errors", "Safe mode"], note: "PlayStation & Xbox" },
  { icon: Fan, img: STOCK.heat, title: "Overheating & noise", short: "Loud fans and thermal shutdowns", body: "Jet-engine fans and thermal shutdowns. Replacement fans and casing parts for older consoles.", tags: ["Xbox One S fans", "Top cases"], note: "New & used parts" },
  { icon: Cable, img: STOCK.cables, title: "Laptops, cables & chargers", short: "Chargers, HDMI and network cable", body: "Replacement laptop chargers, phone charging cables, HDMI leads and network cable cut to the exact length you need.", tags: ["HP chargers", "HDMI", "Cat5 1–300 m"], note: "Network cable from R5 a metre" },
];

const PLATFORMS = ["PlayStation 5", "PlayStation 4", "PlayStation 3", "Xbox One", "Xbox 360", "Laptops", "HDMI ports", "Stick drift", "Power supplies"];

export function Ticker() {
  const row = [...PLATFORMS, ...PLATFORMS];
  return (
    <div className="ticker-wrap overflow-hidden bg-sun py-4 text-ink-900" aria-label="We repair PlayStation 5, 4 and 3, Xbox One and 360, and laptops">
      <div className="ticker" aria-hidden="true">
        {row.map((p, i) => (
          <span key={i} className="flex items-center gap-6 whitespace-nowrap px-6 font-display text-[clamp(1.25rem,2.6vw,1.8rem)] font-bold">
            {p}<span className="h-2.5 w-2.5 rotate-45 bg-ink-900" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];
  return (
    <section id="repairs" className="relative bg-ink-900 py-[clamp(72px,10vw,128px)] text-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead dark eyebrow="Repairs" title={<>Most faults are <span className="text-sun">one worn part.</span> We stock it.</>}>
          Pick the problem to see how we fix it. Many repairs don't wait on an order, because the parts are already on our shelf.
        </SectionHead>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div role="tablist" aria-label="Repair types" className="stagger grid gap-1.5" data-reveal>
            {SERVICES.map(({ icon: Icon, title, short }, i) => (
              <button key={title} role="tab" id={`tab-${i}`} aria-selected={active === i} aria-controls="svc-panel"
                onClick={() => setActive(i)}
                className={cn("group relative flex items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors duration-500",
                  active === i ? "bg-white/[.07]" : "hover:bg-white/[.035]")} style={{ ["--d" as string]: `${i * 0.06}s` }}>
                <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-[14px] transition-transform duration-500 [transition-timing-function:var(--pop)]",
                  active === i ? "-rotate-6 scale-105 bg-sun text-ink-900" : "bg-white/[.06] text-blue-bright")}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="grid flex-1">
                  <span className="font-display text-lg font-semibold">{title}</span>
                  <span className="text-[15px] text-ink-300">{short}</span>
                </span>
                <span className={cn("font-mono text-sm", active === i ? "text-sun" : "text-ink-500")}>0{i + 1}</span>
              </button>
            ))}
          </div>

          <div id="svc-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="reveal overflow-hidden rounded-[22px] border border-ink bg-white/[.04] shadow-ink" data-reveal>
            <div key={active} className="animate-[panel-in_.55s_var(--ease)_both]">
              <div className="zoom relative aspect-[16/9] overflow-hidden bg-ink-850">
                <Photo src={s.img} className="h-full w-full object-cover" />
                <div className="scrim-up absolute inset-0" aria-hidden="true" />
                <ul className="absolute bottom-4 left-5 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => <li key={t} className="eyebrow rounded-full bg-ink-950/70 px-2.5 py-1 text-[.68rem] text-ink-200 backdrop-blur">{t}</li>)}
                </ul>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold">{s.title}</h3>
                <p className="mt-3 max-w-[56ch] leading-relaxed text-ink-200">{s.body}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-5">
                  <p className="flex items-center gap-2 font-medium"><Check className="h-5 w-5 text-sun" /> {s.note}</p>
                  <Btn href={waLink(`Hi Gadgetpro, I need help with: ${s.title}.`)} external variant="wa" size="md">
                    <WhatsAppIcon className="h-4 w-4" /> Get my price <ArrowRight className="h-4 w-4" />
                  </Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Two stick read-outs: a worn stick wanders on its own, a magnetic one holds centre. */
function DriftScope({ worn }: { worn: boolean }) {
  const dot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!worn || prefersReduced()) return;
    let raf = 0; const t0 = performance.now();
    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      if (dot.current) dot.current.style.transform = `translate(${Math.sin(t * 1.3) * 16 + Math.sin(t * 3.1) * 5}px, ${Math.cos(t * 0.9) * 12 + Math.sin(t * 2.2) * 4}px)`;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); });
    io.observe(dot.current!);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [worn]);
  return (
    <div className="relative mx-auto grid h-28 w-28 place-items-center rounded-full border border-ink bg-ink-950/50" aria-hidden="true">
      <span className="absolute h-px w-full bg-white/10" /><span className="absolute h-full w-px bg-white/10" />
      <span className="absolute h-14 w-14 rounded-full border border-dashed border-white/15" />
      <span ref={dot} className={cn("h-4 w-4 rounded-full", worn ? "bg-red-400 shadow-[0_0_18px_hsl(0_90%_65%/.7)]" : "bg-sun shadow-[0_0_18px_hsl(var(--sun)/.7)]")} />
    </div>
  );
}

export function Upgrade() {
  return (
    <section className="relative overflow-hidden bg-ink-850 py-[clamp(72px,10vw,128px)] text-white" aria-labelledby="upgrade-h">
      <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,hsl(var(--blue)/.32)_0%,hsl(var(--blue)/.18)_30%,hsl(var(--blue)/.07)_60%,transparent_100%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div data-reveal className="reveal">
          <p className="eyebrow flex items-center gap-3 text-sun"><span className="h-px w-8 bg-sun" />Worth the upgrade</p>
          <h2 id="upgrade-h" className="mt-4 text-[clamp(2.1rem,4.6vw,3.5rem)] font-bold leading-[1.02]">Fix drift once, <span className="text-blue-bright">not every year.</span></h2>
          <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-relaxed text-ink-300">
            Standard analog sticks wear out because a contact rubs along a track inside. Hall-effect and TMR sticks read position with magnets,
            so there's nothing to wear down. Ask for the upgrade when you book your controller in.
          </p>
          <div className="mt-8"><Btn href={waLink("Hi Gadgetpro, I'd like the drift-proof stick upgrade for my controller.")} external variant="sun">Book my drift-proof upgrade <ArrowRight className="h-4 w-4" /></Btn></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div data-reveal className="reveal lift rounded-[22px] border border-ink bg-white/[.03] p-6">
            <DriftScope worn />
            <p className="eyebrow mt-6 text-ink-300">Standard</p>
            <h3 className="mt-2 font-display text-xl font-semibold">ALPS replacement stick</h3>
            <p className="mt-2 text-[15px] text-ink-300">Like the original. Fixes drift today, wears like the original did.</p>
            <p className="tnum mt-6 font-display text-3xl font-bold">R50 <span className="font-sans text-sm font-medium text-ink-300">PS4 part</span></p>
          </div>
          <div data-reveal className="reveal lift relative rounded-[22px] border-2 border-sun bg-sun/[.06] p-6" style={{ ["--d" as string]: ".1s" }}>
            <span className="absolute -top-3 right-5 whitespace-nowrap rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink-900">Recommended</span>
            <DriftScope worn={false} />
            <p className="eyebrow mt-6 text-sun">Magnetic</p>
            <h3 className="mt-2 font-display text-xl font-semibold">Hall-effect / TMR pair</h3>
            <p className="mt-2 text-[15px] text-ink-200">Magnetic sensing for the PS5 DualSense. No contact wear, built to stop drift.</p>
            <p className="tnum mt-6 font-display text-3xl font-bold text-sun">from R450 <span className="font-sans text-sm font-medium text-ink-300">pair</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    ["Message us", "WhatsApp 083 703 9219 with your console or controller model, what it's doing, and a photo or short video."],
    ["Get a quote", "We tell you the likely fault and the price up front, so there are no surprises at the counter."],
    ["Drop it off", "Bring it to 76 Main Road, Muizenberg. We're inside the Shell garage shop, open 7 days."],
    ["Collect & play", "We test the repair before handing it back and let you know on WhatsApp when it's ready."],
  ];
  const list = useRef<HTMLOListElement>(null);
  const [fill, setFill] = useState(prefersReduced() ? 1 : 0);
  useEffect(() => {
    if (prefersReduced()) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = list.current!.getBoundingClientRect();
        setFill(Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height)));
      });
    };
    on(); addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="how" className="on-paper bg-paper py-[clamp(72px,10vw,128px)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow="How it works" title="From broken to back online in four steps" className="!mb-6 md:!grid-cols-1">
            No appointment needed. Most quotes come back on WhatsApp the same day.
          </SectionHead>
          <div data-reveal className="reveal"><Btn href={waLink("Hi Gadgetpro, I'd like a repair quote.")} external variant="wa"><WhatsAppIcon className="h-4 w-4" /> Start step one now</Btn></div>
        </div>
        <ol ref={list} className="relative grid gap-10 pl-12">
          <span className="absolute bottom-2 left-[11px] top-2 w-[3px] rounded-full bg-[hsl(var(--ink-900)/.08)]" aria-hidden="true" />
          <span className="grad-track absolute left-[11px] top-2 w-[3px] origin-top rounded-full" style={{ height: "calc(100% - 16px)", transform: `scaleY(${fill})` }} aria-hidden="true" />
          {steps.map(([t, b], i) => {
            const on = fill >= i / steps.length + 0.02 || fill === 1;
            return (
              <li key={t} className={cn("relative transition-opacity duration-700", on ? "opacity-100" : "opacity-45")}>
                <span className={cn("absolute -left-12 top-1 grid h-[25px] w-[25px] place-items-center rounded-full border-2 bg-paper transition-colors duration-500", on ? "border-blue" : "border-[hsl(var(--ink-900)/.15)]")}>
                  <span className={cn("h-2 w-2 rounded-full transition-colors duration-500", on ? "bg-blue" : "bg-transparent")} />
                </span>
                <span className="font-mono text-sm font-medium text-blue">0{i + 1}</span>
                <h3 className="mt-1 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-bold">{t}</h3>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-muted-foreground">{b}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Tile({ src, className, children }: { src: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || prefersReduced()) return;
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.transform = `perspective(900px) rotateX(${((e.clientY - r.top) / r.height - 0.5) * -6}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 6}deg)`;
  };
  return (
    <figure ref={ref} onPointerMove={move} onPointerLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
      className={cn("zoom group relative overflow-hidden rounded-[20px] bg-ink-850 transition-transform duration-300 [transition-timing-function:var(--ease)]", className)}>
      <Photo src={src} className="absolute inset-0 h-full w-full object-cover" />
      <div className="scrim-up absolute inset-0" aria-hidden="true" />
      <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:-translate-y-1 md:p-8">{children}</figcaption>
    </figure>
  );
}

export function Gallery() {
  return (
    <section className="bg-ink-950 py-[clamp(56px,8vw,96px)]" aria-labelledby="gallery-h">
      <div className="mx-auto grid max-w-7xl gap-3.5 px-5 md:grid-cols-[1.35fr_1fr] md:grid-rows-[minmax(230px,1fr)_minmax(230px,1fr)] md:px-8">
        <Tile src={STOCK.bench} className="min-h-[340px] md:row-span-2">
          <p className="eyebrow text-sun">Repair, don't replace</p>
          <h2 id="gallery-h" className="mt-2 max-w-md text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight">A new controller costs a lot. A new stick doesn't.</h2>
          <p className="mt-3 max-w-md text-ink-200">Most faults are one worn part. Fixing it keeps your console running and keeps electronics out of landfill.</p>
        </Tile>
        <Tile src={STOCK.play} className="min-h-[230px]">
          <p className="font-display text-xl font-semibold">Back to game night</p>
          <p className="text-[15px] text-ink-200">Tested before it leaves the bench.</p>
        </Tile>
        <Tile src={STOCK.xbox} className="min-h-[230px]">
          <p className="font-display text-xl font-semibold">PlayStation &amp; Xbox</p>
          <p className="text-[15px] text-ink-200">Controllers, consoles and parts.</p>
        </Tile>
      </div>
    </section>
  );
}
