import { useEffect, useMemo, useState } from "react";
import { Cable, Disc3, Gamepad2, Minus, Plus, Search, ShoppingBag, Tv, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CATEGORY_LABEL, PRODUCTS, rand, waLink, type Category, type Product } from "@/data";
import { SectionHead, WhatsAppIcon } from "./common";
import { cn } from "@/lib/utils";

const ICON: Record<Category, typeof Gamepad2> = { controller: Gamepad2, console: Tv, cable: Cable, game: Disc3 };
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<string, Product>;
type Basket = Record<string, number>;

function loadBasket(): Basket {
  try {
    const raw = JSON.parse(localStorage.getItem("gp-basket") || "{}");
    return Object.fromEntries(Object.entries(raw).filter(([k, v]) => byId[k] && typeof v === "number" && v > 0)) as Basket;
  } catch { return {}; }
}

function ProductArt({ p }: { p: Product }) {
  const [ok, setOk] = useState(false);
  const [failed, setFailed] = useState(false);
  const Icon = ICON[p.cat];
  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden", ok ? "bg-white" : "bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/.14),transparent_60%)] bg-secondary")}>
      {!ok && <Icon className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-primary/50" strokeWidth={1.5} />}
      {p.img && !failed && (
        <img src={p.img} alt={p.name} loading="lazy" onLoad={() => setOk(true)} onError={() => setFailed(true)}
          className={cn("absolute inset-0 h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105", !ok && "opacity-0")} />
      )}
      {p.tag && (
        <Badge className={cn("absolute left-3 top-3 border-0",
          p.tag === "Used" ? "bg-slate-700 text-white hover:bg-slate-700" : "bg-accent text-accent-foreground hover:bg-accent")}>
          {p.tag}
        </Badge>
      )}
    </div>
  );
}

export function Shop() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [q, setQ] = useState("");
  const [basket, setBasket] = useState<Basket>(loadBasket);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => { try { localStorage.setItem("gp-basket", JSON.stringify(basket)); } catch { /* storage unavailable */ } }, [basket]);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => (filter === "all" || p.cat === filter) && (!term || p.name.toLowerCase().includes(term)));
  }, [filter, q]);

  const ids = Object.keys(basket);
  const total = ids.reduce((t, id) => t + basket[id] * byId[id].price, 0);
  const count = ids.reduce((t, id) => t + (byId[id].unit ? 1 : basket[id]), 0);

  const add = (p: Product) => {
    setBasket((b) => ({ ...b, [p.id]: (b[p.id] || 0) + (p.unit ? 10 : 1) }));
    toast.success("Added to basket", { description: p.name, action: { label: "View", onClick: () => setOpen(true) } });
  };
  const setQty = (id: string, n: number) =>
    setBasket((b) => { const c = { ...b }; if (n <= 0) delete c[id]; else c[id] = n; return c; });

  const orderText = () =>
    `Hi Gadgetpro${name.trim() ? `, it's ${name.trim()}` : ""}. I'd like to order:\n` +
    ids.map((id) => { const p = byId[id], n = basket[id]; return `• ${p.name} — ${p.unit ? `${n} m` : `${n} × ${rand(p.price)}`} = ${rand(n * p.price)}`; }).join("\n") +
    `\nTotal: ${rand(total)}\nPlease confirm stock and when I can collect.`;

  const filters: (Category | "all")[] = ["all", "controller", "console", "cable", "game"];

  return (
    <section id="shop" className="on-paper bg-paper py-[clamp(72px,10vw,128px)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="Parts & shop" title="Parts, cables & pre-owned games">
          In-store prices. Add items to your basket and send one order on WhatsApp, then collect in Muizenberg.
        </SectionHead>

        <div className="mb-7 flex flex-wrap items-center gap-2" role="toolbar" aria-label="Filter products">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
              className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-[15px] font-medium transition-colors duration-300",
                filter === f ? "border-ink-900 bg-ink-900 text-white" : "border-[hsl(var(--ink-900)/.14)] bg-card text-foreground hover:border-blue/60")}>
              {f === "all" ? "All" : CATEGORY_LABEL[f]}
              <span className="ml-1.5 tnum opacity-60">{f === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === f).length}</span>
            </button>
          ))}
          <label className="relative w-full sm:ml-auto sm:w-64">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search e.g. HDMI, PS4, FIFA" className="h-11 rounded-full border-[1.5px] bg-card pl-9 text-base focus-visible:ring-4 focus-visible:ring-blue/20" />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" aria-live="polite">
          {list.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
              No matching items. WhatsApp us and we'll check if we can get it.
            </div>
          )}
          {list.map((p) => {
            const inB = basket[p.id];
            return (
              <article key={p.id} className="lift group flex flex-col overflow-hidden rounded-[18px] bg-card shadow-paper">
                <ProductArt p={p} />
                <div className="flex flex-1 flex-col gap-2 border-t p-4">
                  <span className="eyebrow text-[.7rem] text-muted-foreground">{CATEGORY_LABEL[p.cat]}</span>
                  <h3 className="font-sans text-[15px] font-medium leading-snug">{p.name}</h3>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    <span className="tnum font-display text-xl font-bold">{rand(p.price)}{p.unit && <span className="font-sans text-xs font-normal text-muted-foreground">/m</span>}</span>
                    <Button size="sm" variant={inB ? "secondary" : "default"} className="h-9 rounded-full px-4" onClick={() => (inB ? setOpen(true) : add(p))}>
                      {inB ? "In basket" : <><Plus className="h-3.5 w-3.5" /> Add</>}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-[15px] text-muted-foreground">Stock moves fast. We'll confirm availability on WhatsApp before you travel.</p>
      </div>

      {count > 0 && (
        <button onClick={() => setOpen(true)}
          className="fixed bottom-5 right-[88px] z-30 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-sun px-5 py-3.5 font-semibold text-ink-900 shadow-[0_14px_30px_-12px_hsl(var(--sun)/.8)] transition-transform hover:-translate-y-0.5">
          <ShoppingBag className="h-4 w-4" /> Basket
          <span className="tnum grid h-6 min-w-6 place-items-center rounded-full bg-foreground px-1.5 text-xs text-accent">{count}</span>
        </button>
      )}

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="on-paper flex w-full flex-col gap-0 p-0 sm:max-w-md">
          <SheetHeader className="border-b p-6 text-left">
            <SheetTitle className="font-display text-2xl">Your basket</SheetTitle>
            <SheetDescription>Send your order on WhatsApp and collect in Muizenberg.</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6">
            {ids.length === 0 ? (
              <p className="py-10 text-muted-foreground">Your basket is empty.</p>
            ) : ids.map((id) => {
              const p = byId[id], n = basket[id], step = p.unit ? 5 : 1;
              return (
                <div key={id} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-3 border-b py-4">
                  <p className="text-[15px] font-medium leading-snug">{p.name}</p>
                  <p className="tnum text-right font-display text-lg font-bold">{rand(n * p.price)}</p>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" aria-label="Decrease" onClick={() => setQty(id, n - step)}><Minus className="h-3.5 w-3.5" /></Button>
                    <output className="tnum min-w-10 text-center text-sm">{n}{p.unit ? " m" : ""}</output>
                    <Button variant="outline" size="icon" className="h-8 w-8" aria-label="Increase" onClick={() => setQty(id, n + step)}><Plus className="h-3.5 w-3.5" /></Button>
                  </div>
                  <button className="flex items-center gap-1 justify-self-end text-sm text-muted-foreground hover:text-destructive" onClick={() => setQty(id, 0)}>
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              );
            })}
          </div>
          <div className="grid gap-3 border-t bg-secondary/40 p-6">
            <div className="flex justify-between font-display text-xl font-bold"><span>Total</span><span className="tnum">{rand(total)}</span></div>
            <label className="sr-only" htmlFor="b-name">Your name</label>
            <Input id="b-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" className="bg-card" />
            <Button asChild={ids.length > 0} disabled={ids.length === 0} size="lg" className="h-12 rounded-full bg-wa text-base text-white shadow-wa hover:bg-wa hover:brightness-110">
              {ids.length > 0
                ? <a href={waLink(orderText())} target="_blank" rel="noopener"><WhatsAppIcon className="h-4 w-4" /> Send order on WhatsApp</a>
                : <span>Send order on WhatsApp</span>}
            </Button>
            <p className="text-sm text-muted-foreground">We'll confirm stock and a collection time. Nothing is paid online.</p>
          </div>
        </SheetContent>
      </Sheet>
    </section>
  );
}
