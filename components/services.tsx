import { FlightScene, HolidayScene, VisaScene } from "@/components/window-scenes";
import { ArrowUp } from "lucide-react";

const services = [
  { name: "Air tickets", blurb: "Flights on any route. We compare the fares and issue your tickets." },
  { name: "Visa assistance", blurb: "Help with the forms, documents and appointments your visa needs." },
  { name: "Holiday packages", blurb: "Flights, stays and transfers planned together around your trip." },
  { name: "Hotel bookings", blurb: "Rooms that suit your plans and your budget, booked for you." },
  { name: "Travel insurance", blurb: "Cover for medical costs, delays and lost bags while you're away." },
];

// What the passenger sees through each window: flights, visas, holidays.
const windows = [
  { key: "flight", Scene: FlightScene },
  { key: "visa", Scene: VisaScene },
  { key: "holiday", Scene: HolidayScene },
];

/** On black: the services as painted sign rows, each a stop on the route. */
export function Services() {
  return (
    <section aria-labelledby="services-title" className="band-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 id="services-title" className="sign sign-shadow text-[clamp(2.5rem,6vw,5rem)] text-mist">
            Every stop, one desk
          </h2>
          <p className="max-w-[44ch] text-lg text-on-ink-2">
            From the ticket to the visa to the room at the other end: tell us what you need and we
            handle the rest.
          </p>
        </div>

        {/* The bus body: a navy panel with a chrome belt line and a row of
            windows, each pane in a chrome frame and a black rubber seal. */}
        <div className="mt-12 rounded-[28px] bg-navy px-3 pt-4 pb-0 md:px-6 md:pt-6">
          <div className="grid grid-cols-3 gap-3 md:gap-6">
            {windows.map((w) => (
              <div
                key={w.key}
                className="rounded-t-[44px] rounded-b-[14px] bg-[linear-gradient(160deg,#ffffff,var(--chrome)_45%,#8fa9b9)] p-[5px] md:rounded-t-[64px] md:p-2"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[39px] rounded-b-[9px] border-4 border-ink sm:aspect-[4/3] md:rounded-t-[56px]">
                  <w.Scene />
                  {/* Glare across the glass */}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.28),rgb(255_255_255/0)_34%)]"
                  />
                </div>
              </div>
            ))}
          </div>
          <div aria-hidden className="chrome-stripe mt-4 -mx-3 md:mt-6 md:-mx-6" />
          <div aria-hidden className="h-4 rounded-b-[28px] md:h-6" />
        </div>

        <ul className="mt-14 border-t-2 border-white/20">
          {services.map((s) => (
            <li key={s.name} className="border-b-2 border-white/20">
              <a
                href="#quote"
                className="group grid items-center gap-x-8 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)_auto] md:py-8"
              >
                <span className="sign text-[clamp(1.9rem,4.4vw,3.75rem)] text-white transition-colors duration-200 group-hover:text-mist">
                  {s.name}
                </span>
                <span className="text-lg text-on-ink-2">{s.blurb}</span>
                <span className="plate-label hidden items-center gap-2 rounded-full border-2 border-white/40 px-4 py-2.5 text-sm transition-[background-color,color,border-color] duration-200 group-hover:border-mist group-hover:bg-mist group-hover:text-ink md:inline-flex">
                  Get a quote
                  <ArrowUp className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
