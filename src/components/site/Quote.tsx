import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BUSINESS, DEVICES, FAULTS, waLink } from "@/data";
import { SectionHead, WhatsAppIcon } from "./common";
import { cn } from "@/lib/utils";

function ChoiceGroup({ name, label, step, options, value, onChange }: {
  name: string; label: string; step: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-display text-lg font-semibold">
        <span className="mr-2 font-mono text-sm text-blue">{step}</span>{label}
      </legend>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <button key={o} type="button" role="radio" aria-checked={on} name={name} onClick={() => onChange(o)}
              className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-[15px] font-medium transition-[background-color,border-color,color,transform] duration-300 [transition-timing-function:var(--pop)]",
                on ? "scale-[1.03] border-blue bg-blue text-white shadow-blue" : "border-[hsl(var(--ink-900)/.14)] bg-card text-foreground hover:border-blue/60")}>
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Quote() {
  const [device, setDevice] = useState("");
  const [fault, setFault] = useState("");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");

  const message = useMemo(
    () =>
      `Hi Gadgetpro${name.trim() ? `, it's ${name.trim()}` : ""}.\nI'd like a repair quote.\n\nDevice: ${device || "…"}\nProblem: ${fault || "…"}${details.trim() ? `\nDetails: ${details.trim()}` : ""}\n\nI'll send a photo or video.`,
    [device, fault, details, name],
  );
  const ready = Boolean(device && fault);
  const filled = [device, fault, details.trim(), name.trim()].filter(Boolean).length;

  return (
    <section id="quote" className="on-paper bg-paper-2 py-[clamp(72px,10vw,128px)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="Repair quote" title="Tell us what's wrong in 30 seconds">
          Pick your device and the problem and we'll write the WhatsApp message for you. Add a photo or video in WhatsApp before you send.
        </SectionHead>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
          <form data-reveal className="reveal grid gap-8 rounded-[22px] bg-card p-6 shadow-paper md:p-9" onSubmit={(e) => e.preventDefault()}>
            <ChoiceGroup name="device" step="01" label="Device" options={DEVICES} value={device} onChange={setDevice} />
            <ChoiceGroup name="fault" step="02" label="What's happening?" options={FAULTS} value={fault} onChange={setFault} />
            <div className="grid gap-2">
              <Label htmlFor="q-details" className="font-display text-lg font-semibold">
                <span className="mr-2 font-mono text-sm text-blue">03</span>Anything else? <span className="font-sans text-[15px] font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Textarea id="q-details" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="e.g. Left stick drifts up, started after a drop last week" className="rounded-xl border-[1.5px] text-base focus-visible:ring-4 focus-visible:ring-blue/20" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="q-name" className="font-display text-lg font-semibold">
                <span className="mr-2 font-mono text-sm text-blue">04</span>Your name <span className="font-sans text-[15px] font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Input id="q-name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="First name" className="h-12 rounded-xl border-[1.5px] text-base focus-visible:ring-4 focus-visible:ring-blue/20" />
            </div>
          </form>

          <aside data-reveal className="reveal rounded-[22px] bg-ink-900 p-6 text-white shadow-ink lg:sticky lg:top-24 md:p-7" aria-live="polite" style={{ ["--d" as string]: ".1s" }}>
            <div className="flex items-center gap-3 border-b border-ink pb-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-wa"><WhatsAppIcon className="h-5 w-5" /></span>
              <span className="grid leading-tight"><span className="font-semibold">{BUSINESS.name}</span><span className="text-sm text-ink-300">{BUSINESS.phoneDisplay}</span></span>
              <span className="tnum ml-auto font-mono text-sm text-ink-300">{filled}/4</span>
            </div>
            <div className="mt-5 min-h-[170px] whitespace-pre-wrap rounded-2xl rounded-br-md bg-[hsl(142_45%_22%)] px-4 py-3.5 text-[15px] leading-relaxed text-emerald-50 shadow-[0_14px_30px_-20px_hsl(142_60%_10%)]">
              {message}
            </div>
            {ready ? (
              <a href={waLink(message)} target="_blank" rel="noopener"
                className="arrow-nudge mt-5 flex h-[3.25rem] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-wa text-base font-semibold text-white shadow-wa hover:brightness-110">
                Send my quote request <Send className="h-4 w-4" />
              </a>
            ) : (
              <span aria-disabled="true" className="mt-5 flex h-[3.25rem] w-full cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/10 text-base font-semibold text-ink-300">
                Send my quote request <Send className="h-4 w-4" />
              </span>
            )}
            <p className="mt-3 text-[15px] text-ink-300">
              {ready ? "WhatsApp opens with this message ready. Add a photo or video, then send." : "Choose a device and a problem to continue."}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
