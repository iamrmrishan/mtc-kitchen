"use client";

import * as React from "react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Always one tap away on a phone: an azure plate in the corner. It steps aside
 * while the quote form is on screen, so it never covers a field; the top bar
 * and the azure panel offer WhatsApp there.
 */
export function WhatsAppButton() {
  const [hidden, setHidden] = React.useState(true);

  React.useEffect(() => {
    const form = document.getElementById("quote");
    if (!form) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      style={{ "--focus": "var(--ink)" } as React.CSSProperties}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-14 items-center gap-2.5 rounded-full border-[2.5px] border-ink bg-azure px-5 font-extrabold text-white shadow-[0_14px_28px_-12px_rgb(0_0_0/0.65)] transition-[transform,opacity] duration-300 ease-out hover:-translate-y-0.5",
        hidden && "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
