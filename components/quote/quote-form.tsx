"use client";

import * as React from "react";
import { ArrowLeftRight, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/fields";
import { AirportPicker, type Airport } from "@/components/quote/airport-picker";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type TripType = "roundtrip" | "oneway";

const tripTypes: { value: TripType; label: string }[] = [
  { value: "roundtrip", label: "Round trip" },
  { value: "oneway", label: "One way" },
];

const classes = [
  { value: "economy", label: "Economy" },
  { value: "premium-economy", label: "Premium Economy" },
  { value: "business", label: "Business" },
  { value: "first", label: "First Class" },
];

/** "2026-12-16" -> "Dec 16, 2026", the format the agency already receives. */
function formatDay(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function todayIso() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

const airportText = (a: Airport | null) => (a ? `${a.code} - ${a.name}, ${a.city}` : "");

/** Two painted plates; the chosen one is inked. */
function TripTypeToggle({ value, onChange }: { value: TripType; onChange: (v: TripType) => void }) {
  return (
    <div role="radiogroup" aria-label="Trip type" className="inline-flex gap-2">
      {tripTypes.map((t) => {
        const on = t.value === value;
        return (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(t.value)}
            className={cn(
              "plate-label h-10 rounded-full border-[2.5px] border-ink px-4 text-sm transition-colors",
              on ? "bg-ink text-mist" : "bg-transparent text-ink hover:bg-white",
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function Stepper({
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  const id = React.useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      className="flex h-12 items-center justify-between gap-2 rounded-[10px] border-[2.5px] border-ink bg-white pr-1.5 pl-3.5"
    >
      <span id={id} className="leading-tight">
        <span className="block font-extrabold">{label}</span>
        <span className="block text-xs font-semibold text-on-mist-2">{hint}</span>
      </span>
      <span className="flex items-center gap-1">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="grid size-8 place-items-center rounded-full border-2 border-ink transition-colors hover:bg-mist disabled:opacity-30"
        >
          <Minus className="size-4" strokeWidth={3} />
        </button>
        <output aria-live="polite" className="sign w-6 text-center text-xl">
          {value}
        </output>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="grid size-8 place-items-center rounded-full border-2 border-ink transition-colors hover:bg-mist disabled:opacity-30"
        >
          <Plus className="size-4" strokeWidth={3} />
        </button>
      </span>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  const id = React.useId();
  return (
    <div role="group" aria-labelledby={id} className="grid gap-3">
      <h3 id={id} className="sign text-xl md:text-2xl">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function QuoteForm({
  onRouteChange,
}: {
  onRouteChange?: (from: Airport | null, to: Airport | null) => void;
}) {
  const [tripType, setTripType] = React.useState<TripType>("roundtrip");
  const [from, setFrom] = React.useState<Airport | null>(null);
  const [to, setTo] = React.useState<Airport | null>(null);
  const [departure, setDeparture] = React.useState("");
  const [returnDate, setReturnDate] = React.useState("");
  const [adults, setAdults] = React.useState(1);
  const [children, setChildren] = React.useState(0);
  const [travelClass, setTravelClass] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);

  const today = todayIso();

  function setRoute(nextFrom: Airport | null, nextTo: Airport | null) {
    setFrom(nextFrom);
    setTo(nextTo);
    onRouteChange?.(nextFrom, nextTo);
  }

  function reset() {
    formRef.current?.reset();
    setTripType("roundtrip");
    setRoute(null, null);
    setDeparture("");
    setReturnDate("");
    setAdults(1);
    setChildren(0);
    setTravelClass("");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    // Same fields, names and formats the agency's Formbold inbox already gets.
    const payload = {
      tripType,
      fromAirport: airportText(from),
      toAirport: airportText(to),
      departureDate: formatDay(departure),
      returnDate: tripType === "roundtrip" ? formatDay(returnDate) : "",
      adults,
      children,
      travelClass,
      passengerName: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      mobile: String(fd.get("mobile") ?? ""),
      additionalDetails: String(fd.get("details") ?? ""),
    };

    setSubmitting(true);
    try {
      const res = await fetch(site.quoteEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`quote: ${res.status}`);
      toast.success("Quote request sent", {
        description: "We'll get back to you by email or phone shortly.",
      });
      reset();
    } catch {
      toast.error("We couldn't send your request", {
        description: `Please try again, or call us on ${site.phones[1]}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="grid gap-8">
      <Group title="Your trip">
        <TripTypeToggle value={tripType} onChange={setTripType} />
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor="from">From</Label>
            <AirportPicker
              id="from"
              label="Departure airport"
              value={from}
              onChange={(a) => setRoute(a, to)}
            />
          </div>
          <button
            type="button"
            aria-label="Swap departure and destination"
            disabled={!from && !to}
            onClick={() => setRoute(to, from)}
            className="mb-1.5 grid size-10 place-items-center rounded-full border-[2.5px] border-ink transition-[transform,background-color] hover:rotate-180 hover:bg-white disabled:opacity-30 disabled:hover:rotate-0"
          >
            <ArrowLeftRight className="size-4" strokeWidth={2.5} />
          </button>
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor="to">To</Label>
            <AirportPicker
              id="to"
              label="Destination airport"
              value={to}
              onChange={(a) => setRoute(from, a)}
            />
          </div>
        </div>
        <div className={cn("grid gap-3", tripType === "roundtrip" && "grid-cols-2")}>
          <div className="grid gap-1.5">
            <Label htmlFor="departure">Departure</Label>
            <Input
              id="departure"
              type="date"
              min={today}
              value={departure}
              suppressHydrationWarning
              onChange={(e) => {
                setDeparture(e.target.value);
                if (returnDate && e.target.value > returnDate) setReturnDate("");
              }}
            />
          </div>
          {tripType === "roundtrip" && (
            <div className="grid gap-1.5">
              <Label htmlFor="return">Return</Label>
              <Input
                id="return"
                type="date"
                min={departure || today}
                value={returnDate}
                suppressHydrationWarning
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          )}
        </div>
      </Group>

      <Group title="Who's going">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <Stepper label="Adults" hint="12+ years" value={adults} min={1} max={9} onChange={setAdults} />
          <Stepper
            label="Children"
            hint="2–11 years"
            value={children}
            min={0}
            max={9}
            onChange={setChildren}
          />
          <div className="grid gap-1.5 sm:col-span-2 xl:col-span-1">
            <Label htmlFor="class" className="sr-only">
              Class
            </Label>
            <NativeSelect
              id="class"
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value)}
              aria-label="Class"
            >
              <option value="">Any class</option>
              {classes.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </NativeSelect>
          </div>
        </div>
      </Group>

      <Group title="How we reach you">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="grid gap-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" autoComplete="name" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="mobile">Mobile</Label>
            <Input
              id="mobile"
              name="mobile"
              type="tel"
              autoComplete="tel"
              placeholder="07X XXX XXXX"
              required
            />
          </div>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="details">
            Anything else? <span className="font-semibold normal-case">(optional)</span>
          </Label>
          <Textarea
            id="details"
            name="details"
            rows={2}
            placeholder="Flexible dates, baggage, meals, a visa you need…"
          />
        </div>
      </Group>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button type="submit" variant="primary" size="lg" disabled={submitting} className="text-xl">
          {submitting ? "Sending…" : "Request a quote"}
        </Button>
        <p className="font-semibold text-on-mist-2">We reply by email or phone.</p>
      </div>
    </form>
  );
}
