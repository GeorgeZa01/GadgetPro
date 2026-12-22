import { useEffect, useRef, useState, type ReactNode } from "react";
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
        <img src={BUSINESS.logo} alt="" width={40} height={40}
          className={cn("h-10 w-10 rounded-xl object-cover", !ok && "hidden")}
          onLoad={() => setOk(true)} onError={() => setFailed(true)} />
      )}
      {!ok && (
        <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-blue font-display text-lg font-bold text-white shadow-blue">
          G<span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-[4px] bg-sun" />
        </span>
      )}
      <span className="grid leading-none">
        <span className={cn("whitespace-nowrap font-display text-lg font-bold tracking-wide", light ? "text-white" : "text-foreground")}>
          Gadget<span className="text-sun">pro</span>
        </span>
        <span className={cn("eyebrow mt-1 text-[.62rem]", light ? "text-ink-300" : "text-muted-foreground")}>Technology</span>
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

export const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** One observer for every [data-reveal] block on the page; adds .in once it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (prefersReduced() || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/** Pulls an element a little toward the cursor. Fine pointers only. */
export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || prefersReduced()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);
  return ref;
}

type BtnProps = { href: string; children: ReactNode; variant?: "wa" | "blue" | "sun" | "ghost" | "ghost-paper"; size?: "md" | "lg"; external?: boolean; className?: string };
const BTN = {
  wa: "bg-wa text-white shadow-wa hover:brightness-110",
  blue: "bg-blue text-white shadow-blue hover:brightness-110",
  sun: "bg-sun text-ink-900 hover:brightness-105",
  ghost: "border border-ink text-white hover:bg-white/[.06]",
  "ghost-paper": "border border-[hsl(var(--ink-900)/.16)] text-foreground hover:bg-[hsl(var(--ink-900)/.04)]",
};
/** Pill CTA: one line, magnetic, arrow nudges on hover. */
export function Btn({ href, children, variant = "blue", size = "lg", external, className }: BtnProps) {
  const ref = useMagnetic<HTMLAnchorElement>();
  return (
    <a ref={ref} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={cn("magnetic arrow-nudge inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[filter,background-color]",
        size === "lg" ? "h-[3.25rem] px-7 text-base" : "h-11 px-5 text-[15px]", BTN[variant], className)}>
      {children}
    </a>
  );
}

/** Counts up from 0 once visible. Keeps decimals of the target. */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const dec = (String(to).split(".")[1] || "").length;
  const [v, setV] = useState(prefersReduced() ? to : 0);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / 1500);
        setV(to * (1 - Math.pow(1 - t, 3)));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref} className={cn("tnum", className)}>{v.toFixed(dec)}</span>;
}

export function SectionHead({ eyebrow, title, children, dark = false, className }: { eyebrow: string; title: ReactNode; children?: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div data-reveal className={cn("reveal mb-12 grid gap-5 md:mb-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] md:items-end md:gap-16", className)}>
      <div>
        <p className={cn("eyebrow flex items-center gap-3", dark ? "text-sun" : "text-blue")}>
          <span className={cn("h-px w-8", dark ? "bg-sun" : "bg-blue")} />{eyebrow}
        </p>
        <h2 className={cn("mt-4 text-[clamp(2.1rem,4.6vw,3.5rem)] font-bold leading-[1.02]", dark && "text-white")}>{title}</h2>
      </div>
      {children && <p className={cn("max-w-[52ch] text-[1.08rem] leading-relaxed", dark ? "text-ink-300" : "text-muted-foreground")}>{children}</p>}
    </div>
  );
}
