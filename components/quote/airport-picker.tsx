"use client";

import * as React from "react";
import { MapPin, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/fields";
import { cn } from "@/lib/utils";

export type Airport = { code: string; name: string; city: string; country: string };

// public/airports-iata.json rows: [code, name, city, country]
type Row = [string, string, string, string];

// Loaded once, the first time any picker opens, then shared.
let airportsPromise: Promise<Airport[]> | null = null;
function loadAirports() {
  airportsPromise ??= fetch("/airports-iata.json")
    .then((r) => {
      if (!r.ok) throw new Error(`airports: ${r.status}`);
      return r.json() as Promise<Row[]>;
    })
    .then((rows) => rows.map(([code, name, city, country]) => ({ code, name, city, country })))
    .catch((err) => {
      airportsPromise = null; // let the next open retry
      throw err;
    });
  return airportsPromise;
}

const MAX_RESULTS = 50;

function search(airports: Airport[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return airports.slice(0, MAX_RESULTS);
  const exact: Airport[] = [];
  const rest: Airport[] = [];
  for (const a of airports) {
    if (a.code.toLowerCase() === q) exact.push(a);
    else if (
      a.city.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.code.toLowerCase().startsWith(q)
    )
      rest.push(a);
    if (exact.length + rest.length >= MAX_RESULTS * 4) break;
  }
  return [...exact, ...rest].slice(0, MAX_RESULTS);
}

export function AirportPicker({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: Airport | null;
  onChange: (airport: Airport) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [airports, setAirports] = React.useState<Airport[] | null>(null);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    if (!open || airports) return;
    let live = true;
    loadAirports()
      .then((list) => live && setAirports(list))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [open, airports]);

  const results = React.useMemo(
    () => (airports ? search(airports, query) : []),
    [airports, query],
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setFailed(false);
        else setQuery("");
      }}
    >
      <DialogTrigger asChild>
        <button
          id={id}
          type="button"
          className="flex h-14 w-full min-w-0 items-center gap-2.5 rounded-[10px] border-[2.5px] border-ink bg-white px-3.5 text-left transition-shadow outline-none hover:shadow-[0_0_0_4px_rgb(17_17_17/0.12)] focus-visible:shadow-[0_0_0_4px_var(--azure)]"
        >
          <MapPin className="size-5 shrink-0" strokeWidth={2.5} />
          {value ? (
            <span className="flex min-w-0 items-baseline gap-2">
              <span className="sign text-2xl">{value.code}</span>
              <span className="truncate font-semibold">{value.city}</span>
            </span>
          ) : (
            <span className="truncate font-semibold text-[#5e7383]">Choose…</span>
          )}
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <div className="grid gap-1">
          <DialogTitle>{label}</DialogTitle>
          <DialogDescription>Search by city, airport name or code.</DialogDescription>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#555]" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Colombo, Dubai, LHR…"
            aria-label="Search airports"
            className="pl-10"
          />
        </div>

        <div className="-mx-2 h-72 overflow-y-auto" aria-live="polite">
          {failed ? (
            <p className="px-2 py-6 text-center text-[#555]">
              Couldn&apos;t load the airport list. Close this and try again.
            </p>
          ) : !airports ? (
            <p className="px-2 py-6 text-center text-[#555]">Loading airports…</p>
          ) : results.length === 0 ? (
            <p className="px-2 py-6 text-center text-[#555]">
              No airport matches “{query}”.
            </p>
          ) : (
            <ul>
              {results.map((a) => (
                <li key={a.code}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(a);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={cn(
                      "grid w-full grid-cols-[3.25rem_1fr] items-baseline gap-x-2 rounded-md px-2 py-2 text-left outline-none hover:bg-mist focus-visible:bg-mist",
                      value?.code === a.code && "bg-mist",
                    )}
                  >
                    <span className="sign text-lg">{a.code}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">
                        {a.city}
                        <span className="font-normal text-[#555]"> · {a.country}</span>
                      </span>
                      <span className="block truncate text-[11.5px] text-[#555]">
                        {a.name}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
