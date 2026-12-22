import { useEffect, useRef, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BUSINESS, waLink } from "@/data";
import { Brand, Btn, WhatsAppIcon, openStatus, useSAClock } from "./common";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#repairs", label: "Repairs" },
  { href: "#quote", label: "Get a quote" },
  { href: "#shop", label: "Parts & shop" },
  { href: "#how", label: "How it works" },
  { href: "#visit", label: "Visit" },
];

export function StatusPill({ className }: { className?: string }) {
  const status = openStatus(useSAClock());
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-ink bg-white/[.04] px-3 py-1.5 text-[13px] font-medium text-white", className)}>
      <span className={cn("pulse-dot h-2 w-2 rounded-full", status.open ? "bg-emerald-400 text-emerald-400/50" : "bg-red-400 text-red-400/50")} />
      {status.text}
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        setScrolled(scrollY > 24);
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-500",
      scrolled ? "border-b border-ink bg-[hsl(var(--ink-950)/.82)] shadow-[0_10px_30px_-24px_hsl(var(--ink-950))] backdrop-blur-xl" : "border-b border-transparent")}>
      <div className={cn("mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[height] duration-500 md:px-8", scrolled ? "h-16" : "h-[76px]")}>
        <Brand light />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8 text-[15px] font-semibold text-ink-200">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="group relative py-2 transition-colors hover:text-white">
                  {n.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-right scale-x-0 bg-sun transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <StatusPill className="hidden xl:inline-flex" />
          <a href={`tel:+${BUSINESS.phoneIntl}`} aria-label={`Call ${BUSINESS.phoneDisplay}`}
            className="hidden h-11 w-11 place-items-center rounded-full border border-ink text-white transition-colors hover:bg-white/[.06] sm:grid">
            <Phone className="h-4 w-4" />
          </a>
          <Btn href={waLink("Hi Gadgetpro, I'd like a repair quote.")} external variant="wa" size="md">
            <WhatsAppIcon className="h-4 w-4" /><span className="hidden sm:inline">WhatsApp us now</span><span className="sm:hidden">Quote</span>
          </Btn>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="grid h-11 w-11 place-items-center rounded-full border border-ink text-white lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[310px] border-ink bg-ink-900 text-white">
              <SheetHeader><SheetTitle className="text-left font-display text-white">Menu</SheetTitle></SheetHeader>
              <StatusPill className="mt-4" />
              <ul className="mt-6 divide-y divide-white/10">
                {NAV.map((n, i) => (
                  <li key={n.href} style={{ animation: `fade-up .5s var(--ease) ${0.1 + i * 0.05}s both` }}>
                    <a href={n.href} onClick={() => setOpen(false)} className="block py-4 font-display text-xl font-semibold">{n.label}</a>
                  </li>
                ))}
              </ul>
              <a href={`tel:+${BUSINESS.phoneIntl}`} className="mt-6 flex items-center gap-2 text-ink-300"><Phone className="h-4 w-4 text-sun" /> {BUSINESS.phoneDisplay}</a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div ref={bar} className="grad-progress absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0" aria-hidden="true" />
    </header>
  );
}
