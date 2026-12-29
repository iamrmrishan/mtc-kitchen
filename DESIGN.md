---
name: Skyrim Travels
description: A Sri Lankan private bus, painted — enamel bands, chrome trim and sign-painter lettering for a Madapatha travel agency.
colors:
  bus-red: "#d6201f"
  sign-yellow: "#ffc812"
  peacock-teal: "#0a7c72"
  coach-ink: "#111111"
  enamel-white: "#ffffff"
  chrome: "#c9ced3"
  on-red-2: "#fff3f0"
  on-yellow-2: "#4a3a00"
  on-teal-2: "#e6faf7"
  on-ink-2: "#c9ced3"
typography:
  display:
    fontFamily: "Bungee, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Bungee, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Bungee, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.625
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 75"
  script:
    fontFamily: "Noto Sans Sinhala, Noto Sans Tamil, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
rounded:
  plate: "10px"
  card: "16px"
  panel: "22px"
  pill: "9999px"
spacing:
  gutter: "16px"
  gutter-md: "32px"
  section: "64px"
  section-md: "96px"
  container: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.coach-ink}"
    textColor: "{colors.sign-yellow}"
    typography: "{typography.title}"
    rounded: "{rounded.plate}"
    height: "56px"
    padding: "0 28px"
  button-plate:
    backgroundColor: "{colors.enamel-white}"
    textColor: "{colors.coach-ink}"
    rounded: "{rounded.plate}"
    height: "48px"
    padding: "0 20px"
  button-plate-hover:
    backgroundColor: "{colors.sign-yellow}"
    textColor: "{colors.coach-ink}"
  button-whatsapp:
    backgroundColor: "{colors.peacock-teal}"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.plate}"
    height: "48px"
    padding: "0 20px"
  field:
    backgroundColor: "{colors.enamel-white}"
    textColor: "{colors.coach-ink}"
    rounded: "{rounded.plate}"
    height: "48px"
    padding: "0 14px"
  toggle-chip:
    backgroundColor: "transparent"
    textColor: "{colors.coach-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "0 16px"
  toggle-chip-selected:
    backgroundColor: "{colors.coach-ink}"
    textColor: "{colors.sign-yellow}"
  nav-link:
    textColor: "{colors.sign-yellow}"
    typography: "{typography.label}"
    padding: "8px 12px"
  nav-link-hover:
    backgroundColor: "{colors.sign-yellow}"
    textColor: "{colors.coach-ink}"
  route-board:
    backgroundColor: "{colors.coach-ink}"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.panel}"
    padding: "32px 40px 36px"
---

# Design System: Skyrim Travels

## Overview

**Creative North Star: "The Route Board"**

The site is a Sri Lankan private bus, painted. Every surface is a whole band of enamel coach paint (bus red, sign yellow, peacock teal, coach ink) running edge to edge, and polished chrome trim separates one band from the next. Lettering is sign-painter work: Bungee capitals with a hard drop shadow in a second paint, the way a destination board or a side panel is lettered by hand. The destination board itself is the signature: a black board with a thick yellow frame that names Colombo in Sinhala and Tamil, then the visitor's own route in yellow sign lettering.

Density is loud but plain. Bands are tall, headings are huge, copy is short and set in Archivo at comfortable sizes on the band's own paint. Content lives directly on the paint; it is framed only where a real bus frames things: the destination board, coach windows (photos and the map, in chrome frames with rounded tops), and the white plates that carry buttons, fields and the logo.

**Key Characteristics:**
- Full-bleed paint bands, each owning its text and focus colors.
- Segmented chrome stripes (14px, ink-edged, alternating white and chrome blocks) as the divider between bands.
- Bungee sign lettering, uppercase, with a hard offset shadow in red, ink or yellow.
- Condensed Archivo caps (75% width, 800 weight) for every label, nav item and plate caption.
- White plates with a 2.5px ink edge for anything you press or type into.
- Coach windows: chrome-framed, round-topped, ink-sealed photo and map frames.
- Trilingual Colombo line in Noto Sans Sinhala and Tamil on the board.

## Colors

Four saturated enamel paints plus white and chrome, used as whole bands rather than accents.

### Primary
- **Bus Red** (bus-red): the hero band, the reviews band, and the bus-body panel that carries the service windows; the default sign shadow color under yellow, ink or script lettering; the field focus ring and text caret.

### Secondary
- **Sign Yellow** (sign-yellow): the quote and Find Us bands, the route board's frame and its origin and destination lettering, nav links and headings on ink, the primary button's lettering, the page-wide focus ring on dark bands, and text selection.

### Tertiary
- **Peacock Teal** (peacock-teal): the promises band beside the quote form, the contact band beside the map, and every WhatsApp action (top-bar pill, floating button, WhatsApp plates).

### Neutral
- **Coach Ink** (coach-ink): the top bar, services band and footer; the route board; every plate edge; body text on yellow and white; the primary button's fill.
- **Enamel White** (enamel-white): text on red, teal and ink; the fill of plates, fields and the logo plate.
- **Chrome** (chrome): the alternate block of the chrome stripe and the midpoint of the coach-window frame gradient.
- **Band seconds** (on-red-2, on-yellow-2, on-teal-2, on-ink-2): secondary text tinted from the band it sits on, each at 4.5:1 or better.

### Named Rules
**The Whole Band Rule.** A paint is a band, not a highlight. A section takes one paint edge to edge; accents within it come from the other paints only as lettering, shadow, frame or plate.

**The Band Owns Its Ink Rule.** Each band sets its own text color and focus ring (yellow on red, teal and ink; ink on yellow). Secondary text uses that band's on-*-2 tint, never a generic grey.

## Typography

**Display Font:** Bungee (sans-serif fallback)
**Body Font:** Archivo, variable width axis (sans-serif fallback)
**Script Fonts:** Noto Sans Sinhala and Noto Sans Tamil, 700, 24px rising to 36px from md, white with a red painted shadow, for the trilingual Colombo line

**Character:** Bungee is street-sign lettering, chunky and all caps; Archivo carries the copy plainly and, squeezed to 75% width, becomes the plate-caption voice.

### Hierarchy
- **Display** (Bungee 400, clamp(2.75rem, 7vw, 5.5rem), 0.95): the hero's "Where to next?" and the footer sign-off (to 6rem). The route board's destination scales with its container instead (container-query sizing up to ~4rem+).
- **Headline** (Bungee 400, clamp(2.5rem, 6vw, 5rem), 0.95): section headings on each band.
- **Title** (Bungee 400, 1.875–3rem): panel headings, service names (clamp(1.9rem, 4.4vw, 3.75rem)), dialog titles, the primary button.
- **Body lead** (Archivo 500, 18–20px, 1.625): the intro sentence under a heading, capped at 44–60ch.
- **Body** (Archivo 400–600, 16px, 1.5): copy and field values (fields are 600).
- **Label** (Archivo 800, 13px, 75% width, 0.06em, uppercase): field labels, nav links (15px), footer column heads, the board's route line, text links under panels.

### Named Rules
**The Painted Shadow Rule.** Sign lettering carries a hard offset shadow of 0.055–0.06em in a second paint: red under yellow lettering, ink lettering on yellow, and the white script line on the board; ink under white lettering on red or teal. Shadows never blur.

**The Condensed Caption Rule.** Anything that labels rather than tells is condensed Archivo caps. Bungee is never used below title size except inside plates (button, toggle numerals).

## Layout

Bands run full-bleed; content inside sits in a 1440px container with 16px gutters (32px from md). Section bands breathe at 64px top and bottom, 96px from md. The hero is a red band holding the route board, then a chrome stripe, then a two-column split at lg: the yellow quote band (flexible) beside a teal promises band (min 340px, 30%), the teal column sticky under the 64px top bar. Find Us repeats the same split: a yellow band holding the heading and the map window beside a teal contact band. Below lg everything stacks in reading order.

Horizontal rhythm inside bands uses grid gaps of 8–24px; lists on ink use 2px white/20 rules between rows. Review embeds scroll horizontally with snap; customer screenshots sit in a 3/4/6-column grid of 9:16 frames.

## Elevation & Depth

Depth comes from paint order, not from lifting surfaces. Lettering gets hard painted shadows (see Typography); boxes get soft, short, downward drop shadows that read as a plate standing slightly proud of the paint. Pressing a plate sinks it 2px and shrinks its shadow.

### Shadow Vocabulary
- **Plate** (`0 6px 14px -8px rgb(0 0 0 / 0.45)`): white and teal plates (secondary buttons).
- **Primary plate** (`0 10px 22px -10px rgb(0 0 0 / 0.55)`): the ink primary button; pressed `0 4px 10px -6px rgb(0 0 0 / 0.5)`.
- **Board** (`0 24px 50px -24px rgb(0 0 0 / 0.7)`): the route board on red.
- **Embed frame** (`0 18px 34px -20px rgb(0 0 0 / 0.7)`): review embed cards.
- **Floating** (`0 14px 28px -12px …`): the floating WhatsApp button.
- **Dialog** (`0 30px 60px -20px rgb(0 0 0 / 0.6)`): modals over a 70% ink scrim.
- **Field focus** (`0 0 0 4px var(--red)`): fields replace the outline with a red ring.

### Named Rules
**The Hard Type, Soft Box Rule.** Hard offset shadows belong to lettering only. A box never gets a hard offset shadow; its depth is a soft drop shadow or none.

## Shapes

Gently rounded, thick-edged forms, like enamel plates and a coach's rounded window frames. Plates (buttons, fields, the airport picker) are 10px with a 2.5px ink edge. The route board is 22px with a 6px yellow edge. Coach windows have a round top and a tight bottom: a chrome gradient frame (5–8px) with a 44–64px top radius and 14–18px bottom, holding a glass pane sealed by a 4px ink edge, with a diagonal glint over photos. The services bus-body panel is red with 28px corners. Embeds and the dialog are 16px with a 3px ink edge; screenshot frames 12px. Round icon discs, toggles and the service quote pill are full pills with a 2–2.5px edge.

## Components

### Buttons
Painted plates: solid fill, 2.5px ink edge, extra-bold.
- **Shape:** 10px corners.
- **Primary:** ink plate, yellow Bungee lettering, uppercase; 56px tall at lg (the quote submit). One per band.
- **Plate (default):** white with ink text; hover repaints it sign yellow.
- **WhatsApp:** teal with white text; hover lightens the teal.
- **Ghost:** no edge, 10% black wash on hover.
- **Press / Disabled:** active sinks 2px; disabled drops to 45% opacity.

### Chips (trip-type toggle)
- **Style:** pill, 2.5px ink edge, condensed label caps, transparent on yellow.
- **State:** selected fills ink with yellow lettering; unselected washes white on hover.

### Inputs / Fields
- **Style:** white plate, 2.5px ink edge, 10px corners, 48px tall, 600-weight ink text, labels in condensed caps above.
- **Focus:** a 4px red ring replaces the outline. **Error:** edge turns red. **Disabled:** 50% opacity.
- Native selects carry an inline ink chevron. The airport picker is a 56px field-plate button showing the IATA code in Bungee beside the city.

### Navigation
Sticky 64px ink top bar: logo on a white plate, nav links in yellow condensed caps (15px) that fill yellow with ink text on hover, a teal WhatsApp pill on the right. Below lg a round yellow-edged menu button opens an ink drawer with large yellow Bungee links.

### Route Board (signature)
Ink board, 6px sign-yellow frame, 22px corners. When the trip starts in Colombo, a white Sinhala and Tamil line with a red painted shadow leads; then the origin and the destination in yellow Bungee with a red painted shadow, joined by a white arrow, sized by container query. The origin follows the form's From. Choosing a destination in the form repaints it: the new name wipes up from below with a short blur over 700ms on an expo ease-out; under reduced motion it changes in place. A condensed-caps route line (CMB → code · city) sits beneath in on-ink-2.

### Coach Window (signature)
Photos and the map sit in coach windows: a chrome gradient frame (160deg, white through chrome to a darker steel) with a rounded top (44px, 64px from md on services; 56px on the map) and a tight bottom corner, a 4px ink seal around the glass, and a diagonal glass glint over photos. On services three windows sit in a red bus-body panel (28px corners) with a chrome-stripe belt line beneath them.

### Service Row
Rows on ink divided by 2px white/20 rules: service name in white Bungee that turns yellow on row hover, a sentence in on-ink-2, and from md a "Get a quote" pill in condensed caps (2px white/40 edge) that fills yellow with ink text on hover while its up arrow lifts.

### Chrome Stripe (signature)
A 14px divider between bands: alternating 40px white and chrome blocks under a vertical sheen, 2px ink edges top and bottom. Used between stacked bands and as the belt line under the service windows.

## Do's and Don'ts

### Do:
- **Do** give each section one full-bleed paint band and set its text and focus colors from that band.
- **Do** separate bands with the chrome stripe.
- **Do** letter headings in uppercase Bungee with a hard 0.055–0.06em shadow in a second paint.
- **Do** put labels, nav and captions in condensed Archivo caps (800, 75% width, 0.06em).
- **Do** make every pressable or typeable thing a plate: 10px corners, 2.5px ink edge, soft drop shadow.
- **Do** keep exactly one ink primary button with yellow lettering per band.
- **Do** frame only what a bus frames: the destination board, coach windows (photos, map), plates.

### Don't:
- **Don't** float content in white cards on the paint; third-party embeds and screenshots are the framed exception.
- **Don't** use paint as a small accent on a neutral page; paint comes in bands.
- **Don't** give boxes a hard offset shadow; hard shadows are for lettering.
- **Don't** blur a sign shadow or set Bungee in lowercase.
- **Don't** use generic grey for secondary text; use the band's on-*-2 tint.
