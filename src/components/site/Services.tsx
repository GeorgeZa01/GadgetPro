import { Cable, Fan, MonitorSmartphone, Power, Gamepad2, TerminalSquare, Check } from "lucide-react";
import { SectionHead } from "./common";

const SERVICES = [
  { icon: Gamepad2, title: "Stick drift repairs", body: "Character walking on its own or the camera creeping? We replace worn analog sticks and caps on PlayStation and Xbox controllers.", tags: ["DualSense", "DualShock 4", "DualShock 3", "Xbox One"], note: "Drift-proof hall-effect & TMR upgrades" },
  { icon: MonitorSmartphone, title: "HDMI port replacement", body: "No picture, flickering, or a loose port from a yanked cable. We fit a new HDMI port and test the output before you collect.", tags: ["PS5", "PS4", "PS4 Slim"], note: "Ports in stock from R200" },
  { icon: Power, title: "Power supply repairs", body: "Console won't switch on, beeps and shuts down, or cuts out mid-game. We diagnose the power supply and board before quoting.", tags: ["PlayStation", "Xbox"], note: "Diagnosis before any work" },
  { icon: TerminalSquare, title: "Software repairs", body: "Boot loops, failed updates and safe-mode errors. We reinstall and restore system software so your console starts cleanly.", tags: ["Boot loops", "Update errors", "Safe mode"], note: "PlayStation & Xbox" },
  { icon: Fan, title: "Overheating & noise", body: "Jet-engine fans and thermal shutdowns. Replacement fans and casing parts for older consoles.", tags: ["Xbox One S fans", "Top cases"], note: "New & used parts" },
  { icon: Cable, title: "Laptops, cables & chargers", body: "Replacement laptop chargers, phone charging cables, HDMI leads and network cable cut to the exact length you need.", tags: ["HP chargers", "HDMI", "Cat5 1–300 m"], note: "Network cable from R5 a metre" },
];

export function Services() {
  return (
    <section id="repairs" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Repairs" title="What we fix">
          Most console faults come down to a handful of worn or damaged parts. We stock them, so many repairs don't wait on an order.
        </SectionHead>
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, body, tags, note }) => (
            <article key={title} className="group flex flex-col gap-4 bg-card p-7 transition-colors hover:bg-secondary/50">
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
