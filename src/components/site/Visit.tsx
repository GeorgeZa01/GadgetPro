import { ArrowRight, ArrowUpRight, MapPin, Navigation, Phone, Star } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BUSINESS, DAYS, HOURS, waLink } from "@/data";
import { Btn, CountUp, SectionHead, WhatsAppIcon, fmtHour, useSAClock } from "./common";
import { StatusPill } from "./Header";
import { cn } from "@/lib/utils";

const FAQ = [
  ["Can I get a quote before I bring it in?", "Yes. WhatsApp a photo or short video of the fault with your console or controller model and we'll come back with a price."],
  ["Do you sell parts for DIY repairs?", "Yes. Analog sticks, caps, HDMI ports, fans and cases are listed in the shop. Order on WhatsApp and collect in store."],
  ["Which consoles do you work on?", "PlayStation 3, 4 and 5 and Xbox 360 and One, including their controllers. We also do laptop chargers and cables."],
  ["Do you buy or sell games?", "We carry pre-owned Xbox 360 and Xbox One games from R50. Ask us which titles are in stock."],
];

const ROW = "flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition-colors duration-300";

export function Visit() {
  const today = useSAClock().getDay();
  return (
    <section id="visit" className="on-paper bg-paper-2 py-[clamp(72px,10vw,128px)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="Visit" title="Find us on Main Road, Muizenberg">
          {BUSINESS.landmark}, open 7 days a week. WhatsApp first and we'll have your part ready.
        </SectionHead>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
          <div data-reveal className="reveal grid gap-8 rounded-[22px] bg-card p-6 shadow-paper md:grid-cols-2 md:p-9">
            <div>
              <h3 className="font-display text-2xl font-bold">{BUSINESS.name}</h3>
              <p className="mt-4 flex gap-3 leading-relaxed">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-blue" />
                <span>{BUSINESS.address[0]}<br />{BUSINESS.address[1]}<br /><span className="text-muted-foreground">{BUSINESS.landmark}</span></span>
              </p>
              <div className="mt-7 grid gap-2.5">
                <a href={waLink()} target="_blank" rel="noopener" className={cn(ROW, "border-transparent bg-wa text-white shadow-wa hover:brightness-110")}>
                  <span className="flex items-center gap-2 font-semibold"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</span><span className="tnum whitespace-nowrap opacity-90">{BUSINESS.phoneDisplay}</span>
                </a>
                <a href={`tel:+${BUSINESS.phoneIntl}`} className={cn(ROW, "border-[hsl(var(--ink-900)/.14)] hover:bg-paper-2")}>
                  <span className="flex items-center gap-2 font-semibold"><Phone className="h-4 w-4 text-blue" /> Call</span><span className="tnum whitespace-nowrap text-muted-foreground">{BUSINESS.phoneDisplay}</span>
                </a>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener" className={cn(ROW, "border-[hsl(var(--ink-900)/.14)] hover:bg-paper-2")}>
                  <span className="flex items-center gap-2 font-semibold"><Navigation className="h-4 w-4 text-blue" /> Directions</span><span className="whitespace-nowrap text-muted-foreground">Google Maps</span>
                </a>
              </div>
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Opening hours</p>
              <table className="tnum mt-3 w-full text-[15px]" aria-label="Opening hours">
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                    <tr key={d} className={cn("border-b last:border-0", d === today && "font-semibold text-blue")}>
                      <td className="py-3">{DAYS[d]}{d === today && <span className="ml-2 rounded-full bg-blue/10 px-2 py-0.5 text-xs font-semibold">Today</span>}</td>
                      <td className="whitespace-nowrap py-3 text-right">{fmtHour(HOURS[d][0])} – {fmtHour(HOURS[d][1])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-5">
            <div data-reveal className="reveal relative overflow-hidden rounded-[22px] bg-ink-900 p-6 text-white shadow-ink md:p-9" style={{ ["--d" as string]: ".08s" }}>
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,hsl(var(--sun)/.28)_0%,hsl(var(--sun)/.12)_40%,hsl(var(--sun)/.03)_75%,transparent_100%)]" aria-hidden="true" />
              <p className="eyebrow text-ink-300">Google reviews</p>
              <div className="relative mt-3 flex items-center gap-5">
                <span className="font-display text-7xl font-bold leading-none"><CountUp to={BUSINESS.rating} /></span>
                <div>
                  <div className="flex gap-0.5" aria-label={`${BUSINESS.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-sun text-sun" />)}
                  </div>
                  <p className="mt-1 text-[15px] text-ink-300">from {BUSINESS.reviews} reviews</p>
                </div>
              </div>
              <a href={BUSINESS.reviewsUrl} target="_blank" rel="noopener" className="arrow-nudge relative mt-6 inline-flex items-center gap-1 font-semibold text-sun hover:underline">
                Read our reviews on Google <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div data-reveal className="reveal rounded-[22px] bg-card px-6 py-2 shadow-paper md:px-9" style={{ ["--d" as string]: ".16s" }}>
              <Accordion type="single" collapsible>
                {FAQ.map(([q, a]) => (
                  <AccordionItem key={q} value={q}>
                    <AccordionTrigger className="text-left font-display text-lg font-semibold">{q}</AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-blue py-[clamp(72px,9vw,112px)] text-white">
      <div className="bench-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--sun)/.35)_0%,hsl(var(--sun)/.18)_40%,hsl(var(--sun)/.05)_75%,transparent_100%)]" aria-hidden="true" />
      <div data-reveal className="reveal mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <StatusPill className="border-white/25 bg-white/10" />
          <h2 className="mt-5 text-[clamp(2.3rem,5.4vw,4.2rem)] font-bold leading-[1]">Controller acting up?<br />Get it fixed this week.</h2>
          <p className="mt-4 max-w-[46ch] text-lg text-blue-50">Send us a short video of the problem now and we'll quote you before you drive over.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Btn href={waLink("Hi Gadgetpro, my controller ")} external variant="sun"><WhatsAppIcon className="h-4 w-4" /> Send my video now <ArrowRight className="h-4 w-4" /></Btn>
          <Btn href={`tel:+${BUSINESS.phoneIntl}`} variant="ghost" className="border-white/30"><Phone className="h-4 w-4" /> Call {BUSINESS.phoneDisplay}</Btn>
        </div>
      </div>
    </section>
  );
}
