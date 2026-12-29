"use client";

import * as React from "react";
import { ArrowDown, MoveRight } from "lucide-react";
import type { Airport } from "@/components/quote/airport-picker";

// Cities shown while the visitor hasn't chosen one. The agency books any
// route; these are examples, not a list of offers.
const EXAMPLES = ["Dubai", "London", "Tokyo", "Doha", "Melbourne", "Toronto", "Seoul", "Rome"];
const HOLD_MS = 2600;

function useCycle(active: boolean) {
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % EXAMPLES.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [active]);
  return EXAMPLES[i];
}

/**
 * The bus's destination board. It reads COLOMBO → somewhere until the
 * visitor picks a destination in the quote form, then paints their route.
 */
export function RouteBoard({ from, to }: { from: Airport | null; to: Airport | null }) {
  const [hovered, setHovered] = React.useState(false);
  const example = useCycle(!to && !hovered);
  const destination = (to?.city ?? example).toUpperCase();
  const origin = from?.city ?? "Colombo";

  // Phones stack origin over destination; wide boards set the route on one
  // line. Either way the lettering is sized so the longest name still fits.
  const narrowFit = `min(6rem, calc(100cqi / ${Math.max(destination.length, 5) * 0.86}))`;
  const wideFit = `min(6rem, calc(100cqi / ${(origin.length + destination.length + 1.6) * 0.84}))`;
  const sizes = { "--narrow": narrowFit, "--wide": wideFit } as React.CSSProperties;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="@container relative overflow-hidden rounded-[22px] border-[6px] border-mist bg-ink px-5 pt-5 pb-6 text-white shadow-[0_24px_50px_-24px_rgb(0_0_0/0.7)] md:px-10 md:pt-8 md:pb-9"
    >
      <div style={sizes} className="flex flex-col @3xl:flex-row @3xl:items-center @3xl:gap-[0.3em] @3xl:text-[length:var(--wide)]">
        <p className="flex items-center gap-3 @3xl:contents">
          <span className="sign text-[clamp(2rem,7cqi,4rem)] sign-shadow whitespace-nowrap text-mist @3xl:text-[length:var(--wide)]">
            {origin}
          </span>
          <MoveRight
            aria-hidden
            className="size-[clamp(2rem,6cqi,3.75rem)] shrink-0 text-white @3xl:size-[0.8em]"
            strokeWidth={2.5}
          />
        </p>

        {/* aria-live only once the route is the visitor's own, not the examples. */}
        <p aria-live={to ? "polite" : "off"} className="mt-1 @3xl:mt-0">
          <span className="sr-only">{to ? "Your destination: " : "For example: "}</span>
          <span
            key={destination}
            className="panel-in sign sign-shadow block text-[length:var(--narrow)] whitespace-nowrap text-mist @3xl:text-[length:var(--wide)]"
          >
            {destination}
          </span>
        </p>
      </div>

      <p className="plate-label mt-4 flex items-center gap-2 text-[13px] text-on-ink-2 md:mt-6 md:text-sm">
        {to ? (
          <>
            {from ? `${from.code} → ${to.code}` : `CMB → ${to.code}`} · {to.name}
          </>
        ) : (
          <>
            <ArrowDown aria-hidden className="size-4 text-mist" />
            Choose your destination below and we&apos;ll paint your route
          </>
        )}
      </p>
    </div>
  );
}
