"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FacebookIcon } from "@/components/brand-icons";
import { facebookPosts, messageShots } from "@/lib/reviews";
import { site } from "@/lib/site";

// The embed heights in lib/reviews.ts were tuned for 384px-wide cards.
const CARD_W = 384;

function RoundButton(props: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="grid size-12 place-items-center rounded-full border-[2.5px] border-ink bg-white text-ink transition-[transform,background-color] hover:bg-mist active:scale-95"
      {...props}
    />
  );
}

function FacebookStrip() {
  const scroller = React.useRef<HTMLDivElement>(null);
  const by = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * (CARD_W + 16) * 2, behavior: "smooth" });

  return (
    <div id="fb-reviews">
      <div className="flex items-end justify-between gap-4">
        <h3 className="flex items-center gap-3 text-xl font-extrabold md:text-2xl">
          <span className="grid size-10 place-items-center rounded-full bg-white text-ink">
            <FacebookIcon className="size-6" />
          </span>
          {facebookPosts.length} reviews on Facebook
        </h3>
        <div className="flex gap-2">
          <RoundButton aria-label="Earlier reviews" onClick={() => by(-1)}>
            <ArrowLeft className="size-5" />
          </RoundButton>
          <RoundButton aria-label="More reviews" onClick={() => by(1)}>
            <ArrowRight className="size-5" />
          </RoundButton>
        </div>
      </div>

      <div
        ref={scroller}
        tabIndex={0}
        aria-label="Facebook reviews"
        className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 items-start gap-4 overflow-x-auto px-4 pb-6 [scrollbar-color:var(--mist)_transparent] md:-mx-8 md:scroll-px-8 md:px-8"
      >
        {facebookPosts.map((post, i) => (
          <article
            key={post.url}
            className="w-[min(85vw,384px)] shrink-0 snap-start overflow-hidden rounded-2xl border-[3px] border-ink bg-white shadow-[0_18px_34px_-20px_rgb(0_0_0/0.7)]"
          >
            <iframe
              title={`Facebook review ${i + 1}`}
              src={post.url}
              height={post.height}
              loading="lazy"
              allow="encrypted-media"
              className="block w-full border-0"
            />
          </article>
        ))}
        <a
          href={site.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="sign grid min-h-60 w-64 shrink-0 snap-start place-items-center rounded-2xl border-[3px] border-dashed border-white/70 p-6 text-center text-2xl transition-colors hover:border-mist hover:text-mist"
        >
          See them all on Facebook
        </a>
      </div>
    </div>
  );
}

const PAGE = 12;

function MessageGallery() {
  const [visible, setVisible] = React.useState(PAGE);
  const [open, setOpen] = React.useState<number | null>(null);

  const step = React.useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + messageShots.length) % messageShots.length)),
    [],
  );

  return (
    <div className="mt-20">
      <h3 className="sign sign-shadow-ink text-[clamp(2rem,4.5vw,3.5rem)]">
        In their own words
      </h3>
      <p className="mt-3 max-w-[60ch] text-lg text-on-navy-2">
        {messageShots.length} WhatsApp messages from travellers we&apos;ve helped. Tap one to read
        it.
      </p>

      <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {messageShots.slice(0, visible).map((shot, i) => (
          <li key={shot.thumb}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open customer message ${i + 1}`}
              className="group relative block aspect-[9/16] w-full overflow-hidden rounded-xl border-[3px] border-ink bg-ink transition-transform duration-300 ease-out hover:-translate-y-1 hover:-rotate-1 motion-reduce:transition-none"
            >
              <Image
                src={shot.thumb}
                alt=""
                fill
                sizes="(min-width: 1024px) 220px, (min-width: 640px) 25vw, 33vw"
                className="object-cover object-top"
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {visible > PAGE && (
          <Button variant="plate" onClick={() => setVisible(PAGE)}>
            Show fewer
          </Button>
        )}
        {visible < messageShots.length && (
          <Button
            variant="plate"
            onClick={() => setVisible((v) => Math.min(v + PAGE, messageShots.length))}
          >
            Show more · {messageShots.length - visible} left
          </Button>
        )}
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          className="w-auto gap-3 p-3 sm:max-w-fit"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          {open !== null && (
            <>
              <DialogTitle className="px-1 pt-1 text-lg">
                Message {open + 1} of {messageShots.length}
              </DialogTitle>
              <div className="relative mx-auto aspect-[9/20] h-[min(70vh,720px)] overflow-hidden rounded-lg border-2 border-ink bg-ink">
                <Image
                  src={messageShots[open].full}
                  alt={`Screenshot of customer message ${open + 1}`}
                  fill
                  sizes="340px"
                  className="object-contain"
                />
              </div>
              <div className="flex justify-between gap-2">
                <Button variant="plate" size="sm" onClick={() => step(-1)}>
                  <ChevronLeft />
                  Previous
                </Button>
                <Button variant="plate" size="sm" onClick={() => step(1)}>
                  Next
                  <ChevronRight />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** On navy: what travellers say, in their own posts and messages. */
export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="band-navy">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <h2 id="reviews-title" className="sign sign-shadow-ink text-[clamp(2.5rem,6vw,5rem)]">
          What passengers say
        </h2>
        <div className="mt-10">
          <FacebookStrip />
          <MessageGallery />
        </div>
      </div>
    </section>
  );
}
