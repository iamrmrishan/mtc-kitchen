"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/brand-icons";
import { localPhone, nav, site } from "@/lib/site";

/** The white windscreen band, so the logo sits on its own ground: route stops, call and WhatsApp. */
export function TopBar() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="band-white sticky top-0 z-40 border-b-2 border-ink">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4 md:px-8">
        <Link href="/" className="shrink-0 rounded-lg py-1">
          <Image
            src="/logo.png"
            alt={`${site.name} (Pvt) Ltd`}
            width={2120}
            height={761}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="plate-label rounded-md px-3 py-2 text-[15px] text-ink transition-colors hover:bg-mist"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={`tel:${site.phones[1]}`}
            className="plate-label hidden items-center gap-2 rounded-full px-3 py-2 text-[15px] text-ink hover:text-azure md:inline-flex"
          >
            <Phone className="size-4" />
            {localPhone(site.phones[1])}
          </a>
          <Button asChild variant="whatsapp" size="sm" className="rounded-full">
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span className="hidden sm:inline">WhatsApp us</span>
              <span className="sr-only sm:hidden">WhatsApp us</span>
            </a>
          </Button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border-2 border-ink text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t-2 border-mist px-4 pb-6 lg:hidden">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-ink/15">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="sign block py-4 text-3xl text-navy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${site.phones[1]}`}
            className="plate-label mt-5 inline-flex items-center gap-2 text-base text-ink"
          >
            <Phone className="size-4" />
            Call {localPhone(site.phones[1])}
          </a>
        </nav>
      )}
    </header>
  );
}
