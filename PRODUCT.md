# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Sri Lankans travelling abroad, mostly booking through a person rather than a website: families sending or visiting children overseas, parents travelling to see them, workers and students applying for visas (UK through VFS, Japan and others). Many arrive on a phone, often from Facebook or WhatsApp, and want to know they will be looked after.

## Product Purpose

The website of Skyrim Travels (Pvt) Ltd, a travel agency in Madapatha, Sri Lanka. It exists to turn a visit into a conversation: a flight quote request (emailed to the agency through Formbold), a WhatsApp chat, or a phone call. Success is a submitted quote or a started chat.

## Positioning

A real, local agency where named people handle your trip end to end: they find the best fare for you, handle the visa paperwork, and follow up on WhatsApp until you land. Customers name the staff who helped them in their reviews.

## Operating Context

- Contact happens on WhatsApp (+94 76 850 6008), by phone (+94 77 267 0638, +94 76 850 6008) and email (info@skyrimtravels.lk).
- Quote requests post JSON to Formbold; the agency replies by email or phone.
- The office is at No 133/8, Batakettara, Madapatha, Sri Lanka 10306 (Google Maps: https://maps.app.goo.gl/jjnfJnM1PrczJjsR7).

## Capabilities and Constraints

- Services: air tickets, visa assistance, holiday packages, hotel bookings, travel insurance.
- The quote form collects trip type, from/to airports (IATA), dates, adults/children, class, name, email, mobile and notes. Its payload keys and date format ("Jan 10, 2027") must not change.
- Single-page Next.js 16 site, Tailwind CSS 4.

## Brand Commitments

- The SKYRIM TRAVELS (PVT) LTD logo (`public/logo.png`) is kept. Colours, typography and everything else are open.

## Evidence on Hand

- 23 Facebook review posts (embeds in `lib/reviews.ts`).
- 55 screenshots of WhatsApp messages from customers, many about UK visas (`public/review-*.jpg`).
- Stock travel photography: `public/hero.jpg` (jetty, overwater villas), `hero2.jpg` (wing at sunrise), `hero3.jpg` (passport and bag), `hero5.jpg` (passport, hat, toy plane).
- Civil Aviation License No. A-1916 (confirmed by the agency, December 2026).
- Visit & tourist visa handling fees, confirmed December 2026 (`lib/visa-fees.ts`): UK, USA, Schengen and Australia LKR 25,000; Canada and New Zealand LKR 35,000.
- No ratings, customer counts, years in business, IATA accreditation or flight prices are confirmed. Do not invent them.

## Product Principles

1. A person, not a booking engine: every path ends at a human reply.
2. Proof comes from customers' own words, shown as they are.
3. Make contact effortless on a phone: WhatsApp and call are always one tap away.
4. Ask only what the agency needs to quote.
