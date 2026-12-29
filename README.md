# Skyrim Travels

Marketing site and flight-quote form for Skyrim Travels (Pvt) Ltd, Madapatha, Sri Lanka.

Next.js 16 (App Router, Turbopack) · React 19.3 · Tailwind CSS 4 · Radix UI.
It builds to a **static site** (plain HTML, CSS, JS and images) for FTP hosting.
There is no Node server: the quote form posts straight to Formbold from the browser.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint 10 flat config (next lint was removed in Next 16)
npm run typecheck
```

## Build and upload

```bash
npm run build      # writes the whole site to out/
npm run preview    # optional: serve out/ locally to check it
```

Upload the **contents** of `out/` (not the folder itself) to the web root on the
server, usually `public_html/` or `www/`, with any FTP client (e.g. FileZilla).
Include the hidden `.htaccess` file. On each new release, upload everything again
and replace the old files. Files in `_next/` have new names on every build, so
old ones can be deleted.

`out/.htaccess` is for Apache hosts (most cPanel/FTP hosting): it shows the 404
page, compresses text and sets cache headers. Other servers ignore it.

## Images

The static host has no image server, so `npm run build` (and `npm run dev`) first
runs `scripts/build-images.mjs`, which writes web sizes into `public/` from the
originals in `assets/`:

| Original | Generated (git-ignored) |
| --- | --- |
| `assets/logo.png` | `public/logo.png`, 640 px wide |
| `assets/reviews/review-N.jpg` | `public/reviews/thumb/N.jpg` (360 px) and `public/reviews/N.jpg` (720 px) |

To add a WhatsApp screenshot, put it in `assets/reviews/` as `review-N.jpg` and
add `N` to `messageIds` in `lib/reviews.ts`.

## Where things are

| What | Where |
| --- | --- |
| Contact details, licence, nav, Formbold endpoint | `lib/site.ts` |
| Visa handling fees | `lib/visa-fees.ts` |
| Facebook review embeds, message screenshots | `lib/reviews.ts` |
| Quote form (posts JSON to Formbold) | `components/quote/` |
| Animated bus-window scenes | `components/window-scenes.tsx` |
| Colours, bands and animations | `app/globals.css` |
| Static export settings | `next.config.ts` |

The airport picker loads `public/airports-iata.json` (7,850 IATA airports,
~120 KB gzipped) the first time it opens. It is generated from the full
`assets/airports.json` (9 MB) with `npm run airports`.
