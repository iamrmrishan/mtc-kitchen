import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/brand-icons";
import { buildMonth, formatLkr, visaFees } from "@/lib/visa-fees";
import { CurrentMonth } from "@/components/current-month";
import { site } from "@/lib/site";

/** On enamel white: the visa handling fees, painted like a bus fare chart. */
export function VisaFees() {
  return (
    <section aria-labelledby="visa-fees-title" className="band-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <h2 id="visa-fees-title" className="sign sign-shadow text-[clamp(2.5rem,6vw,5rem)]">
            Visa fees, up front
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">
            What we charge to handle your visit or tourist visa application, from the forms and
            documents to the appointment.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button asChild variant="whatsapp" size="lg">
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Ask about your visa
              </a>
            </Button>
          </div>
        </div>

        {/* The fare chart: a navy header panel over ruled white rows. */}
        <div className="overflow-hidden rounded-[22px] border-[5px] border-ink">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Visit and tourist visa handling fees in Sri Lankan rupees, as of <CurrentMonth serverMonth={buildMonth} />
            </caption>
            <thead className="band-navy">
              <tr>
                <th scope="col" className="plate-label px-4 py-4 text-sm md:px-6 md:text-base">
                  Visit &amp; tourist visa
                </th>
                <th scope="col" className="plate-label px-4 py-4 text-right text-sm md:px-6 md:text-base">
                  Handling fee
                </th>
              </tr>
            </thead>
            <tbody>
              {visaFees.map((v) => (
                <tr key={v.country} className="border-t-[3px] border-ink first:border-t-0 even:bg-[#eef6fa]">
                  <th scope="row" className="sign px-4 py-4 text-[clamp(1.25rem,2.4vw,2rem)] md:px-6 md:py-5">
                    {v.country}
                  </th>
                  <td className="px-4 py-4 text-right whitespace-nowrap md:px-6 md:py-5">
                    <span className="plate-label mr-1.5 align-middle text-sm">LKR</span>
                    <span className="sign text-[clamp(1.5rem,3vw,2.5rem)] tabular-nums">
                      {formatLkr(v.fee)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t-[3px] border-ink bg-mist px-4 py-3 text-sm font-semibold md:px-6">
            Fees as of <CurrentMonth serverMonth={buildMonth} />. Ask us for other countries and visa types.
          </p>
        </div>
      </div>
    </section>
  );
}
