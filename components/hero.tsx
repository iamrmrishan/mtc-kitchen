"use client";

import * as React from "react";
import { BadgePercent, FileCheck2, MessageCircleHeart, Phone } from "lucide-react";
import { RouteBoard } from "@/components/route-board";
import { QuoteForm } from "@/components/quote/quote-form";
import type { Airport } from "@/components/quote/airport-picker";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/brand-icons";
import { LicenceBadge } from "@/components/licence-badge";
import { localPhone, site } from "@/lib/site";

const promises = [
  { icon: BadgePercent, text: "We compare the fares and find the best one for you." },
  { icon: FileCheck2, text: "We prepare the visa papers and book the appointments." },
  { icon: MessageCircleHeart, text: "We stay with you on WhatsApp until you land." },
];

/**
 * The first screen: the route board on navy, a chrome stripe, then the quote
 * form on mist blue beside the people who will answer it, on azure.
 */
export function Hero() {
  const [route, setRoute] = React.useState<{ from: Airport | null; to: Airport | null }>({
    from: null,
    to: null,
  });

  return (
    <>
      <section aria-label="Your route" className="band-navy">
        <div className="mx-auto max-w-[1440px] px-3 pt-4 pb-5 md:px-8 md:pt-8 md:pb-10">
          <RouteBoard from={route.from} to={route.to} />
        </div>
      </section>
      <div aria-hidden className="chrome-stripe" />

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(340px,30%)]">
        <section id="quote" aria-labelledby="quote-title" className="band-mist">
          <div className="ml-auto max-w-[1000px] px-4 py-12 md:px-8 md:py-16 lg:pr-14">
            <h1 id="quote-title" className="sign sign-shadow text-[clamp(2.75rem,7vw,5.5rem)]">
              Where to next?
            </h1>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed font-medium md:text-xl">
              Tell us where and when. A real person at Skyrim Travels finds the best fare, sorts
              out the visa, and comes back to you by email or phone.
            </p>
            <div className="mt-10">
              <QuoteForm onRouteChange={(from, to) => setRoute({ from, to })} />
            </div>
          </div>
        </section>

        <aside aria-labelledby="people-title" className="band-azure">
          <div className="mr-auto max-w-[480px] px-4 py-12 md:px-8 md:py-16 lg:sticky lg:top-16">
            <h2 id="people-title" className="sign sign-shadow-ink text-[clamp(2rem,3.2vw,3rem)]">
              A person, not a booking engine
            </h2>
            <LicenceBadge className="mt-6" />
            <ul className="mt-8 grid gap-6">
              {promises.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-mist text-ink">
                    <Icon className="size-6" strokeWidth={2.25} />
                  </span>
                  <p className="pt-1 text-lg leading-snug font-semibold">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-3">
              <Button asChild variant="plate" size="lg">
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="text-azure" />
                  Chat on WhatsApp
                </a>
              </Button>
              <a
                href={`tel:${site.phones[1]}`}
                className="plate-label inline-flex items-center justify-center gap-2 py-2 text-base text-white underline decoration-mist hover:text-mist"
              >
                <Phone className="size-4" />
                Or call {localPhone(site.phones[1])}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
