import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BUSINESS, STOCK } from "@/data";
import { Photo } from "./Photo";

function JobCard() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-navy-2 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
      <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-[linear-gradient(90deg,hsl(var(--primary))_0_70%,hsl(var(--accent))_70%)]" />
      <div className="mb-4 flex items-center justify-between">
        <span className="eyebrow text-slate-400">Job card #2471</span>
        <Badge className="border-0 bg-accent/15 text-accent hover:bg-accent/15">On the bench</Badge>
      </div>
      <svg viewBox="0 0 300 170" className="mx-auto mb-4 block w-full max-w-[290px]" aria-hidden="true">
        <path d="M70 30h160c30 0 46 20 56 60l10 44c5 24-22 38-38 18l-26-32H68l-26 32c-16 20-43 6-38-18l10-44C24 50 40 30 70 30Z" fill="#0b1630" stroke="#1f5eff" strokeWidth="2" />
        <circle cx="100" cy="96" r="20" fill="#13203d" stroke="#ffc928" strokeWidth="2" />
        <circle cx="106" cy="90" r="7" fill="#ffc928" />
        <circle cx="100" cy="96" r="30" fill="none" stroke="#ffc928" strokeDasharray="3 5" opacity=".6" />
        <circle cx="200" cy="96" r="20" fill="#13203d" stroke="#34466b" strokeWidth="2" />
        <circle cx="200" cy="96" r="7" fill="#34466b" />
        <g fill="#34466b"><circle cx="232" cy="58" r="6" /><circle cx="246" cy="72" r="6" /><circle cx="218" cy="72" r="6" /><circle cx="232" cy="86" r="6" /></g>
        <path d="M58 62h14v-8h8v8h14v8H80v8h-8v-8H58z" fill="#34466b" />
        <text x="138" y="22" fill="#ffc928" fontFamily="IBM Plex Mono, monospace" fontSize="10">DRIFT +0.18 X</text>
      </svg>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-[15px]">
        {[["Device", "PS5 DualSense"], ["Fault", "Left stick drifting"], ["Fix", "Hall-effect stick upgrade"], ["Part price", "R650 (pair)"]].map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-slate-400">{k}</dt>
            <dd className="text-right font-medium text-white">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex gap-1.5" aria-hidden="true">
        <span className="h-1.5 flex-1 rounded bg-primary" /><span className="h-1.5 flex-1 rounded bg-primary" />
        <span className="h-1.5 flex-1 rounded bg-accent" /><span className="h-1.5 flex-1 rounded bg-white/10" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Photo src={STOCK.hero} eager className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,hsl(var(--navy))_0%,hsl(var(--navy)/.94)_38%,hsl(var(--navy)/.55)_100%)]" aria-hidden="true" />
      <div className="bench-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_.85fr] md:py-24">
        <div>
          <p className="eyebrow text-accent">Console &amp; controller repair · Muizenberg</p>
          <h1 className="mt-4 text-[2.5rem] font-bold leading-[1.02] md:text-[4.1rem]">
            Stick drift, dead HDMI, no power? <span className="text-[hsl(219,100%,66%)]">We fix it.</span>
          </h1>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-slate-300">
            PlayStation and Xbox repairs at the bench on Main Road, plus the parts, cables and pre-owned games to keep you playing.
            Tell us what's wrong on WhatsApp and get a quote before you drive over.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 bg-wa px-6 text-base text-white hover:bg-wa/90">
              <a href="#quote">Get a repair quote <ArrowRight className="h-4 w-4" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white">
              <a href="#shop">Browse parts &amp; prices</a>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 sm:gap-6 border-t border-white/10 pt-6">
            <div>
              <dt className="sr-only">Google rating</dt>
              <dd className="flex items-center gap-1.5 font-display text-xl font-bold sm:text-2xl">{BUSINESS.rating} <Star className="h-5 w-5 fill-accent text-accent" /></dd>
              <dd className="text-sm text-slate-400">{BUSINESS.reviews} Google reviews</dd>
            </div>
            <div>
              <dt className="sr-only">Open</dt>
              <dd className="font-display text-xl font-bold sm:text-2xl">7 days</dd>
              <dd className="text-sm text-slate-400">a week</dd>
            </div>
            <div>
              <dt className="sr-only">Platforms</dt>
              <dd className="whitespace-nowrap font-display text-xl font-bold sm:text-2xl">PS3–PS5</dd>
              <dd className="text-sm text-slate-400">&amp; Xbox 360 / One</dd>
            </div>
          </dl>
        </div>
        <JobCard />
      </div>
    </section>
  );
}
