import { useEffect, useState } from "react";
import { BUSINESS, DAYS, HOURS } from "@/data";
import { cn } from "@/lib/utils";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" />
    </svg>
  );
}

/** Logo: real logo when it loads, brand mark otherwise. */
export function Brand({ light = false }: { light?: boolean }) {
  const [ok, setOk] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <a href="#top" className="flex items-center gap-3" aria-label={`${BUSINESS.name} home`}>
      {!failed && (
        <img
          src={BUSINESS.logo}
          alt=""
          width={40}
          height={40}
          className={cn("h-10 w-10 rounded-lg object-cover", !ok && "hidden")}
          onLoad={() => setOk(true)}
          onError={() => setFailed(true)}
        />
      )}
      {!ok && (
        <span className="relative grid h-10 w-10 place-items-center rounded-lg bg-primary font-display text-lg font-bold text-white">
          G
          <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-[3px] bg-accent" />
        </span>
      )}
      <span className={cn("font-display text-lg font-bold leading-none tracking-wide", light ? "text-white" : "text-foreground")}>
        Gadget<span className="text-accent">pro</span> Technology
      </span>
    </a>
  );
}

export function useSAClock() {
  const get = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Johannesburg" }));
  const [now, setNow] = useState(get);
  useEffect(() => {
    const t = setInterval(() => setNow(get()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export const fmtHour = (h: number) => `${h > 12 ? h - 12 : h} ${h >= 12 ? "pm" : "am"}`;

export function openStatus(now: Date) {
  const d = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;
  const [o, c] = HOURS[d];
  if (h >= o && h < c) return { open: true, text: `Open now · closes ${fmtHour(c)}` };
  if (h < o) return { open: false, text: `Closed · opens ${fmtHour(o)} today` };
  return { open: false, text: `Closed · opens ${fmtHour(HOURS[(d + 1) % 7][0])} ${DAYS[(d + 1) % 7]}` };
}

export function SectionHead({ eyebrow, title, children, dark = false }: { eyebrow: string; title: string; children?: React.ReactNode; dark?: boolean }) {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-[1fr_minmax(0,28rem)] md:items-end">
      <div>
        <p className={cn("eyebrow", dark ? "text-accent" : "text-primary")}>{eyebrow}</p>
        <h2 className={cn("mt-3 text-3xl font-bold md:text-[2.6rem] md:leading-[1.05]", dark && "text-white")}>{title}</h2>
      </div>
      {children && <p className={cn("text-base leading-relaxed", dark ? "text-slate-300" : "text-muted-foreground")}>{children}</p>}
    </div>
  );
}
