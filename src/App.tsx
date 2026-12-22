import { Toaster } from "sonner";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Gallery, Process, Services, Ticker, Upgrade } from "@/components/site/Services";
import { Quote } from "@/components/site/Quote";
import { Shop } from "@/components/site/Shop";
import { FinalCta, Visit } from "@/components/site/Visit";
import { Brand, WhatsAppIcon, useReveal } from "@/components/site/common";
import { BUSINESS, waLink } from "@/data";

export default function App() {
  useReveal();
  return (
    <>
      <a href="#main" className="fixed -top-20 left-3 z-50 rounded-full bg-sun px-5 py-2.5 font-semibold text-ink-900 focus:top-3">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Services />
        <Quote />
        <Upgrade />
        <Process />
        <Gallery />
        <Shop />
        <Visit />
        <FinalCta />
      </main>
      <footer className="bg-ink-950 text-ink-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
          <div>
            <Brand light />
            <p className="mt-5 max-w-xs leading-relaxed">Console and controller repairs, parts and pre-owned games in Muizenberg, Cape Town.</p>
          </div>
          <div>
            <p className="eyebrow mb-4 text-ink-500">Find us</p>
            <p className="leading-relaxed text-ink-200">{BUSINESS.address[0]}<br />{BUSINESS.address[1]}<br />{BUSINESS.landmark}</p>
          </div>
          <div>
            <p className="eyebrow mb-4 text-ink-500">Explore</p>
            <ul className="grid gap-2.5 text-ink-200">
              {[["#repairs", "Repairs"], ["#quote", "Get a quote"], ["#shop", "Parts & shop"], ["#visit", "Hours & directions"]].map(([h, l]) => (
                <li key={h}><a href={h} className="transition-colors hover:text-sun">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-ink">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-6 pb-24 font-mono text-[13px] md:px-8 md:pb-6" style={{ fontFeatureSettings: '"zero" 1' }}>
            <span>© {new Date().getFullYear()} {BUSINESS.name}</span>
            <span>Photos: Unsplash · Website by JM dev</span>
          </div>
        </div>
      </footer>
      <a href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-wa transition-transform duration-500 [transition-timing-function:var(--pop)] hover:scale-110">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <Toaster position="bottom-left" richColors closeButton />
    </>
  );
}
