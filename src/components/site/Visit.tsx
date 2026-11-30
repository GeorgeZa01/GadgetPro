import { ArrowUpRight, MapPin, Navigation, Phone, Star } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BUSINESS, DAYS, HOURS, waLink } from "@/data";
import { SectionHead, WhatsAppIcon, fmtHour, useSAClock } from "./common";
import { cn } from "@/lib/utils";

const FAQ = [
  ["Can I get a quote before I bring it in?", "Yes. WhatsApp a photo or short video of the fault with your console or controller model and we'll come back with a price."],
  ["Do you sell parts for DIY repairs?", "Yes. Analog sticks, caps, HDMI ports, fans and cases are listed in the shop. Order on WhatsApp and collect in store."],
  ["Which consoles do you work on?", "PlayStation 3, 4 and 5 and Xbox 360 and One, including their controllers. We also do laptop chargers and cables."],
  ["Do you buy or sell games?", "We carry pre-owned Xbox 360 and Xbox One games from R50. Ask us which titles are in stock."],
];

export function Visit() {
  const today = useSAClock().getDay();
  return (
    <section id="visit" className="scroll-mt-20 border-t bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Visit" title="Find us on Main Road" />
        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className="rounded-2xl border bg-card p-6 md:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold">{BUSINESS.name}</h3>
                <p className="mt-4 flex gap-3 leading-relaxed">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>{BUSINESS.address[0]}<br />{BUSINESS.address[1]}<br /><span className="text-muted-foreground">{BUSINESS.landmark}</span></span>
                </p>
                <div className="mt-6 grid gap-2">
                  <Button asChild className="justify-between bg-wa text-white hover:bg-wa/90">
                    <a href={waLink()} target="_blank" rel="noopener"><span className="flex items-center gap-2"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</span><span className="opacity-80">{BUSINESS.phoneDisplay}</span></a>
                  </Button>
                  <Button asChild variant="outline" className="justify-between">
                    <a href={`tel:+${BUSINESS.phoneIntl}`}><span className="flex items-center gap-2"><Phone className="h-4 w-4" /> Call</span><span className="text-muted-foreground">{BUSINESS.phoneDisplay}</span></a>
                  </Button>
                  <Button asChild variant="outline" className="justify-between">
                    <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener"><span className="flex items-center gap-2"><Navigation className="h-4 w-4" /> Directions</span><span className="text-muted-foreground">Google Maps</span></a>
                  </Button>
                </div>
              </div>
              <div>
                <p className="eyebrow text-muted-foreground">Opening hours</p>
                <table className="tnum mt-3 w-full text-[15px]" aria-label="Opening hours">
                  <tbody>
                    {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                      <tr key={d} className={cn("border-b last:border-0", d === today && "font-semibold text-primary")}>
                        <td className="py-2.5">{DAYS[d]}{d === today && <span className="ml-2 rounded bg-primary/10 px-1.5 py-0.5 text-[11px] font-medium">Today</span>}</td>
                        <td className="py-2.5 text-right">{fmtHour(HOURS[d][0])} – {fmtHour(HOURS[d][1])}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-2xl bg-navy p-6 text-white md:p-8">
              <p className="eyebrow text-slate-400">Google reviews</p>
              <div className="mt-3 flex items-center gap-5">
                <span className="font-display text-6xl font-bold leading-none">{BUSINESS.rating}</span>
                <div>
                  <div className="flex gap-0.5" aria-label={`${BUSINESS.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-accent text-accent" />)}
                  </div>
                  <p className="mt-1 text-sm text-slate-400">from {BUSINESS.reviews} reviews</p>
                </div>
              </div>
              <a href={BUSINESS.reviewsUrl} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                Read our reviews on Google <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="rounded-2xl border bg-card px-6 py-2 md:px-8">
              <Accordion type="single" collapsible>
                {FAQ.map(([q, a]) => (
                  <AccordionItem key={q} value={q}>
                    <AccordionTrigger className="text-left font-display text-base font-semibold">{q}</AccordionTrigger>
                    <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{a}</AccordionContent>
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
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 text-white md:px-12">
          <div className="bench-grid absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">Controller acting up?</h2>
              <p className="mt-2 text-lg text-blue-100">Send us a short video of the problem and we'll quote you.</p>
            </div>
            <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-primary hover:bg-blue-50">
              <a href={waLink("Hi Gadgetpro, my controller ")} target="_blank" rel="noopener"><WhatsAppIcon className="h-4 w-4 text-wa" /> Start on WhatsApp</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
