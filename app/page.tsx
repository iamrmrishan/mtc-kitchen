import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { VisaFees } from "@/components/visa-fees";
import { FindUs } from "@/components/find-us";
import { Reviews } from "@/components/reviews";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <>
      <Hero />
      <div id="services">
        <Services />
      </div>
      <div aria-hidden className="chrome-stripe" />
      <div id="visa-fees">
        <VisaFees />
      </div>
      <div aria-hidden className="chrome-stripe" />
      <div id="findus">
        <FindUs />
      </div>
      <div aria-hidden className="chrome-stripe" />
      <div id="reviews">
        <Reviews />
      </div>
      <WhatsAppButton />
    </>
  );
}
