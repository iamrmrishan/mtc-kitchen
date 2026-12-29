import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * The Civil Aviation licence, shown as a white plate with the number in big
 * sign lettering, so a first-time visitor can see the agency is licensed.
 */
export function LicenceBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-white px-4 py-3 text-ink shadow-[0_10px_24px_-12px_rgb(0_0_0/0.55)] md:px-5 md:py-4",
        className,
      )}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-azure text-white md:size-14">
        <ShieldCheck aria-hidden className="size-7 md:size-8" strokeWidth={2.25} />
      </span>
      <p className="grid">
        <span className="plate-label text-xs text-on-white-2 md:text-sm">
          Civil Aviation License No.
        </span>
        <span className="sign sign-shadow mt-1 text-[clamp(2rem,4vw,3rem)] text-navy [--sign-shadow:#b5d3e4]">
          {site.civilAviationLicense}
        </span>
      </p>
    </div>
  );
}
