import { useState } from "react";
import { MapPin, Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BUSINESS, waLink } from "@/data";
import { Brand, WhatsAppIcon, openStatus, useSAClock } from "./common";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#repairs", label: "Repairs" },
  { href: "#quote", label: "Get a quote" },
  { href: "#shop", label: "Parts & shop" },
  { href: "#how", label: "How it works" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  const now = useSAClock();
  const status = openStatus(now);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-navy text-[13px] text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2">
          <span className="flex items-center gap-2 font-medium text-white">
            <span className={cn("h-2 w-2 rounded-full ring-4", status.open ? "bg-emerald-400 ring-emerald-400/20" : "bg-red-400 ring-red-400/20")} />
            {status.text}
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <MapPin className="h-3.5 w-3.5 text-accent" /> 76 Main Rd, Muizenberg · inside the Shell garage shop
          </span>
          <a href={`tel:+${BUSINESS.phoneIntl}`} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="h-3.5 w-3.5 text-accent" /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Brand />
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-7 text-[15px] font-medium text-muted-foreground">
              {NAV.map((n) => (
                <li key={n.href}><a className="transition-colors hover:text-foreground" href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="bg-wa text-white hover:bg-wa/90">
              <a href={waLink("Hi Gadgetpro, I'd like a repair quote.")} target="_blank" rel="noopener">
                <WhatsAppIcon className="h-4 w-4" />
                <span className="hidden sm:inline">WhatsApp us</span>
              </a>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <SheetHeader><SheetTitle className="text-left font-display">Menu</SheetTitle></SheetHeader>
                <ul className="mt-6 divide-y">
                  {NAV.map((n) => (
                    <li key={n.href}>
                      <a href={n.href} onClick={() => setOpen(false)} className="block py-4 text-lg font-medium">{n.label}</a>
                    </li>
                  ))}
                </ul>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
