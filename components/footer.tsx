import Image from "next/image";
import { FacebookIcon, WhatsAppIcon } from "@/components/brand-icons";
import { LicenceBadge } from "@/components/licence-badge";
import { localPhone, nav, site } from "@/lib/site";

/** The back of the bus, on white so the logo sits clean: the sign-off every Sri Lankan bus carries. */
export function Footer() {
  return (
    <footer id="contact">
      <div aria-hidden className="chrome-stripe" />
      <div className="band-white">
        <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-24 md:px-8 md:pt-20">
          <p className="sign sign-shadow text-[clamp(2.75rem,9vw,6rem)] text-navy">
            Thank you,
            <br />
            come again
          </p>

          <div className="mt-14 grid gap-10 border-t-2 border-ink/15 pt-10 md:grid-cols-[1.3fr_1fr_1fr_auto]">
            <div>
              <span className="inline-block">
                <Image
                  src="/logo.png"
                  alt={`${site.name} (Pvt) Ltd`}
                  width={2120}
                  height={761}
                  className="h-12 w-auto"
                />
              </span>
              <p className="mt-5 max-w-[42ch] text-on-white-2">
                A travel agency in Madapatha, Sri Lanka. A real person finds your fare, prepares
                your visa papers and stays with you on WhatsApp until you land.
              </p>
              <LicenceBadge className="mt-5" />
            </div>

            <div>
              <h2 className="plate-label text-sm text-azure">Contact</h2>
              <ul className="mt-4 grid gap-2">
                {site.phones.map((p) => (
                  <li key={p}>
                    <a href={`tel:${p}`} className="font-bold hover:text-azure">
                      {localPhone(p)}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`} className="font-bold break-all hover:text-azure">
                    {site.email}
                  </a>
                </li>
                <li className="text-on-white-2">
                  <address className="not-italic">{site.address.join(" ")}</address>
                </li>
              </ul>
            </div>

            <nav aria-label="Footer">
              <h2 className="plate-label text-sm text-azure">On this page</h2>
              <ul className="mt-4 grid gap-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="font-bold hover:text-azure">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="plate-label text-sm text-azure">Follow us</h2>
              <div className="mt-4 flex gap-3">
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Skyrim Travels on Facebook"
                  className="grid size-12 place-items-center rounded-full bg-azure text-white transition-colors hover:bg-navy"
                >
                  <FacebookIcon className="size-6" />
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Skyrim Travels on WhatsApp"
                  className="grid size-12 place-items-center rounded-full bg-azure text-white transition-colors hover:bg-navy"
                >
                  <WhatsAppIcon className="size-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-1 text-sm text-on-white-2 md:flex-row md:justify-between">
            <p>
              © {new Date().getFullYear()} {site.legalName}. All rights reserved.
            </p>
            <p>Design, development &amp; hosting by iamrmrishan (GitHub).</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
