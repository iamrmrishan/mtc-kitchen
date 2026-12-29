import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/brand-icons";
import { LicenceBadge } from "@/components/licence-badge";
import { localPhone, site } from "@/lib/site";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.921324117589!2d79.92177707490994!3d6.7794297932175285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae24fd8abe4bce5%3A0xaa5aa9f205f36e5c!2sSkyrim%20Travels%20(Pvt)%20Ltd!5e0!3m2!1sen!2slk!4v1687053811299!5m2!1sen!2slk";

/**
 * Two painted bands, split like the quote section: the map seen through a
 * bus window on mist blue, and the office details lettered on azure.
 */
export function FindUs() {
  return (
    <section aria-labelledby="findus-title" className="grid lg:grid-cols-[minmax(0,1fr)_minmax(340px,30%)]">
      <div className="band-mist">
        <div className="ml-auto max-w-[1000px] px-4 py-16 md:px-8 md:py-24 lg:pr-14">
          <h2 id="findus-title" className="sign sign-shadow text-[clamp(2.5rem,6vw,5rem)]">
            Next stop: Madapatha
          </h2>
          <div className="mt-10 rounded-t-[56px] rounded-b-[18px] bg-[linear-gradient(160deg,#ffffff,var(--chrome)_45%,#8fa9b9)] p-2">
            <div className="relative min-h-80 overflow-hidden rounded-t-[48px] rounded-b-[12px] border-4 border-ink bg-[#d7e6ee] lg:min-h-[440px]">
              <iframe
                title={`Map showing ${site.name} in Madapatha`}
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="band-azure">
        <div className="mr-auto flex h-full max-w-[480px] flex-col px-4 py-16 md:px-8 md:py-24">
          <p className="sign sign-shadow-ink text-[clamp(2rem,3.2vw,3rem)]">{site.name}</p>
          <LicenceBadge className="mt-5 self-start" />
          <ul className="mt-8 grid gap-6 text-lg">
            <li className="flex gap-4">
              <MapPin aria-hidden className="mt-1 size-6 shrink-0 text-mist" />
              <address className="not-italic">
                {site.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            <li className="flex gap-4">
              <Phone aria-hidden className="mt-1 size-6 shrink-0 text-mist" />
              <span>
                {site.phones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="block font-bold hover:underline">
                    {localPhone(p)}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-4">
              <Mail aria-hidden className="mt-1 size-6 shrink-0 text-mist" />
              <a href={`mailto:${site.email}`} className="font-bold break-all hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
          <div className="mt-10 grid gap-3 lg:mt-auto lg:pt-10">
            <Button asChild variant="plate" size="lg">
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="text-azure" />
                Message us on WhatsApp
              </a>
            </Button>
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="plate-label inline-flex items-center justify-center gap-2 py-2 text-base underline decoration-mist hover:text-mist"
            >
              Directions in Google Maps
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
