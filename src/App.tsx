import { Toaster } from "sonner";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Gallery, Process, Services, Upgrade } from "@/components/site/Services";
import { Quote } from "@/components/site/Quote";
import { Shop } from "@/components/site/Shop";
import { FinalCta, Visit } from "@/components/site/Visit";
import { Brand, WhatsAppIcon } from "@/components/site/common";
import { BUSINESS, waLink } from "@/data";

const PLATFORMS = ["PlayStation 5", "PlayStation 4", "PlayStation 3", "Xbox One", "Xbox 360", "Laptops"];

export default function App() {
  return (
    <>
      <a href="#main" className="absolute -top-20 left-3 z-50 rounded-md bg-accent px-4 py-2 font-semibold text-accent-foreground focus:top-3">Skip to content</a>
      <Header />
      <main id="main">
        <span id="top" />
        <Hero />
        <div className="border-b bg-card">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-5 py-5">
            <span className="eyebrow text-primary">We repair</span>
            {PLATFORMS.map((p) => <span key={p} className="font-display text-base font-semibold tracking-wide text-muted-foreground">{p}</span>)}
          </div>
        </div>
        <Services />
        <Quote />
        <Upgrade />
        <Process />
        <Gallery />
        <Shop />
        <Visit />
        <FinalCta />
      </main>
      <footer className="bg-navy text-slate-400">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">Console and controller repairs, parts and pre-owned games in Muizenberg, Cape Town.</p>
          </div>
          <div className="text-sm">
            <p className="eyebrow mb-3 text-slate-500">Find us</p>
            <p className="leading-relaxed text-slate-300">{BUSINESS.address[0]}<br />{BUSINESS.address[1]}<br />{BUSINESS.landmark}</p>
          </div>
          <div className="text-sm">
            <p className="eyebrow mb-3 text-slate-500">Explore</p>
            <ul className="grid gap-2 text-slate-300">
              <li><a href="#repairs" className="hover:text-white">Repairs</a></li>
              <li><a href="#quote" className="hover:text-white">Get a quote</a></li>
              <li><a href="#shop" className="hover:text-white">Parts &amp; shop</a></li>
              <li><a href="#visit" className="hover:text-white">Hours &amp; directions</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 pb-24 text-xs md:pb-5">
            <span>© {new Date().getFullYear()} {BUSINESS.name}</span>
            <span>Photos: Unsplash · Website by JM dev</span>
          </div>
        </div>
      </footer>
      <a href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-[0_10px_30px_-8px_hsl(var(--wa)/.7)] transition-transform hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <Toaster position="bottom-left" richColors closeButton />
    </>
  );
}
