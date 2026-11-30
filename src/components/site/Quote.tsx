import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DEVICES, FAULTS, waLink } from "@/data";
import { SectionHead } from "./common";
import { cn } from "@/lib/utils";

function ChoiceGroup({ name, label, step, options, value, onChange }: {
  name: string; label: string; step: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[15px] font-semibold">
        <span className="mr-2 font-mono text-xs text-primary">{step}</span>{label}
      </legend>
      <div role="radiogroup" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              name={name}
              onClick={() => onChange(o)}
              className={cn(
                "rounded-lg border px-3.5 py-2 text-sm transition-colors",
                on ? "border-primary bg-primary text-white" : "bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground",
              )}
            >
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

  return (
    <section id="quote" className="scroll-mt-20 border-y bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Repair quote" title="Tell us what's wrong in 30 seconds">
          Pick your device and the problem and we'll write the WhatsApp message for you. Attach a photo or video in WhatsApp before you send.
        </SectionHead>
        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <form className="grid gap-7 rounded-2xl border bg-card p-6 shadow-sm md:p-8" onSubmit={(e) => e.preventDefault()}>
            <ChoiceGroup name="device" step="01" label="Device" options={DEVICES} value={device} onChange={setDevice} />
            <ChoiceGroup name="fault" step="02" label="What's happening?" options={FAULTS} value={fault} onChange={setFault} />
            <div className="grid gap-2">
              <Label htmlFor="q-details" className="text-[15px] font-semibold">
                <span className="mr-2 font-mono text-xs text-primary">03</span>Anything else? <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Textarea id="q-details" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="e.g. Left stick drifts up, started after a drop last week" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="q-name" className="text-[15px] font-semibold">
                <span className="mr-2 font-mono text-xs text-primary">04</span>Your name <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Input id="q-name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="First name" />
            </div>
          </form>

          <aside className="rounded-2xl bg-[#0d2a1b] p-6 text-white lg:sticky lg:top-24" aria-live="polite">
            <p className="eyebrow text-emerald-300/80">Your WhatsApp message</p>
            <div className="mt-4 min-h-[150px] whitespace-pre-wrap rounded-xl rounded-br-sm bg-[#1d5a37] px-4 py-3.5 text-[15px] leading-relaxed text-emerald-50">
              {message}
            </div>
            <Button
              asChild={ready}
              disabled={!ready}
              size="lg"
              className="mt-5 h-12 w-full bg-wa text-base text-white hover:bg-wa/90 disabled:opacity-40"
            >
              {ready ? (
                <a href={waLink(message)} target="_blank" rel="noopener"><Send className="h-4 w-4" /> Send on WhatsApp</a>
              ) : (
                <span><Send className="h-4 w-4" /> Send on WhatsApp</span>
              )}
            </Button>
            <p className="mt-3 text-sm text-emerald-200/70">
              {ready ? "WhatsApp opens with this message ready. Add a photo or video, then send." : "Choose a device and a problem to continue."}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
