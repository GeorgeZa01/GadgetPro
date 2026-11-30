import { Cable, Fan, MonitorSmartphone, Power, Gamepad2, TerminalSquare, Check } from "lucide-react";
import { SectionHead } from "./common";
import { Photo } from "./Photo";
import { STOCK } from "@/data";

const SERVICES = [
  { icon: Gamepad2, img: STOCK.stickDrift, title: "Stick drift repairs", body: "Character walking on its own or the camera creeping? We replace worn analog sticks and caps on PlayStation and Xbox controllers.", tags: ["DualSense", "DualShock 4", "DualShock 3", "Xbox One"], note: "Drift-proof hall-effect & TMR upgrades" },
  { icon: MonitorSmartphone, img: STOCK.hdmi, title: "HDMI port replacement", body: "No picture, flickering, or a loose port from a yanked cable. We fit a new HDMI port and test the output before you collect.", tags: ["PS5", "PS4", "PS4 Slim"], note: "Ports in stock from R200" },
  { icon: Power, img: STOCK.power, title: "Power supply repairs", body: "Console won't switch on, beeps and shuts down, or cuts out mid-game. We diagnose the power supply and board before quoting.", tags: ["PlayStation", "Xbox"], note: "Diagnosis before any work" },
  { icon: TerminalSquare, img: STOCK.software, title: "Software repairs", body: "Boot loops, failed updates and safe-mode errors. We reinstall and restore system software so your console starts cleanly.", tags: ["Boot loops", "Update errors", "Safe mode"], note: "PlayStation & Xbox" },
  { icon: Fan, img: STOCK.heat, title: "Overheating & noise", body: "Jet-engine fans and thermal shutdowns. Replacement fans and casing parts for older consoles.", tags: ["Xbox One S fans", "Top cases"], note: "New & used parts" },
  { icon: Cable, img: STOCK.cables, title: "Laptops, cables & chargers", body: "Replacement laptop chargers, phone charging cables, HDMI leads and network cable cut to the exact length you need.", tags: ["HP chargers", "HDMI", "Cat5 1–300 m"], note: "Network cable from R5 a metre" },
];

export function Services() {
  return (
    <section id="repairs" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Repairs" title="What we fix">
          Most console faults come down to a handful of worn or damaged parts. We stock them, so many repairs don't wait on an order.
        </SectionHead>
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ img, icon: Icon, title, body, tags, note }) => (
            <article key={title} className="group flex flex-col bg-card transition-colors hover:bg-secondary/50">
              <div className="relative aspect-[16/9] overflow-hidden bg-navy bench-grid">
                <Photo src={img} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--navy)/.55)] to-transparent" aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-semibold">{title}</h3>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{body}</p>
              <ul className="flex flex-wrap gap-1.5">
                {tags.map((t) => <li key={t} className="rounded-md border px-2 py-0.5 text-xs text-muted-foreground">{t}</li>)}
              </ul>
              <p className="mt-auto flex items-center gap-2 pt-2 text-sm font-medium text-foreground">
                <Check className="h-4 w-4 text-primary" /> {note}
              </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Upgrade() {
  return (
    <section className="bg-navy text-white" aria-labelledby="upgrade-h">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:py-20">
        <div>
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-navy-2 ring-1 ring-white/10">
            <Photo src={STOCK.upgrade} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[hsl(var(--navy)/.7)] via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-4 left-4 rounded-md bg-accent px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-foreground">Magnetic sensing · no contact wear</span>
          </div>
          <p className="eyebrow text-accent">Worth the upgrade</p>
          <h2 id="upgrade-h" className="mt-3 text-3xl font-bold md:text-4xl">Fix drift once, not every year</h2>
          <p className="mt-4 max-w-[55ch] leading-relaxed text-slate-300">
            Standard analog sticks wear out because a contact rubs along a track inside. Hall-effect and TMR sticks read position with magnets,
            so there's nothing to wear down. Ask for the upgrade when you book your controller in.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[.03] p-5">
            <span className="eyebrow text-slate-400">Standard</span>
            <h3 className="mt-3 text-lg font-semibold">ALPS replacement stick</h3>
            <p className="mt-1.5 text-sm text-slate-400">Like the original. Fixes drift today, wears like the original did.</p>
            <p className="tnum mt-5 font-display text-2xl font-bold">R50 <span className="font-sans text-sm font-normal text-slate-400">PS4 part</span></p>
          </div>
          <div className="relative rounded-xl border-2 border-accent bg-accent/[.06] p-5">
            <span className="eyebrow text-accent">Recommended</span>
            <h3 className="mt-3 text-lg font-semibold">Hall-effect / TMR pair</h3>
            <p className="mt-1.5 text-sm text-slate-300">Magnetic sensing for the PS5 DualSense. No contact wear, built to stop drift.</p>
            <p className="tnum mt-5 font-display text-2xl font-bold text-accent">from R450 <span className="font-sans text-sm font-normal text-slate-400">pair</span></p>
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
  return (
    <section id="how" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="How it works" title="From broken to back online" />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, b], i) => (
            <li key={t} className={`border-t-2 pt-5 ${i === 0 ? "border-primary" : "border-border"}`}>
              <span className="font-mono text-sm font-medium text-primary">0{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{b}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="pb-20 md:pb-28" aria-labelledby="gallery-h">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-4 md:grid-cols-[1.35fr_1fr] md:grid-rows-2">
          <figure className="group relative min-h-[300px] overflow-hidden rounded-2xl bg-navy bench-grid md:row-span-2">
            <Photo src={STOCK.bench} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--navy)/.92)] via-[hsl(var(--navy)/.25)] to-transparent" aria-hidden="true" />
            <figcaption className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
              <p className="eyebrow text-accent">Repair, don't replace</p>
              <h2 id="gallery-h" className="mt-2 max-w-md text-3xl font-bold md:text-4xl">A new controller costs a lot. A new stick doesn't.</h2>
              <p className="mt-3 max-w-md text-slate-300">Most faults are one worn part. Fixing it keeps your console running and keeps electronics out of landfill.</p>
            </figcaption>
          </figure>
          <figure className="group relative min-h-[200px] overflow-hidden rounded-2xl bg-navy bench-grid">
            <Photo src={STOCK.play} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--navy)/.85)] to-transparent" aria-hidden="true" />
            <figcaption className="absolute bottom-0 p-6 text-white">
              <p className="font-display text-xl font-semibold">Back to game night</p>
              <p className="text-sm text-slate-300">Tested before it leaves the bench.</p>
            </figcaption>
          </figure>
          <figure className="group relative min-h-[200px] overflow-hidden rounded-2xl bg-navy bench-grid">
            <Photo src={STOCK.xbox} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--navy)/.85)] to-transparent" aria-hidden="true" />
            <figcaption className="absolute bottom-0 p-6 text-white">
              <p className="font-display text-xl font-semibold">PlayStation &amp; Xbox</p>
              <p className="text-sm text-slate-300">Controllers, consoles and parts.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
