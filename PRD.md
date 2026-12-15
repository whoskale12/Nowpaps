# PRD: NOWPAPS, a PALACE Skateboards replica, fidelity pass

| | |
|---|---|
| **Status** | Phases 0 to 8 implemented, then the build was rebranded to NOWPAPS. Version control is on: the repository is at https://github.com/whoskale12/Nowpaps, branch main, pushed |
| **Rebrand** | The site is NOWPAPS. The measurements in this document still come from the reference site, which is still PALACE, and the links point at the Nowpaps accounts. `migrationplan.md` records the migration |
| **Date** | 2026-11-28, revised 2026-11-29 |
| **Target** | `~/Documents/palace-web/` (static HTML + CSS + vanilla JS, no framework, no build step, no dependencies). The site is branded NOWPAPS; the reference it is built from is still PALACE |
| **Reference site** | `https://palaceskateboards.com/` (captured 2026-11-28 and re-measured 2026-11-29) |
| **Reference images** | `reference/live-*.png` (target), `reference/replica-*.png` (where we are now) |
| **Design source of truth** | The live site itself, plus `~/Documents/palace-skateboards-replica.figcraft` |
| **Target fidelity** | Pixel-faithful to the live site as captured on 2026-11-28 |

---

## 1. Objective

Bring the existing replica up to a 1:1 match with the live site's current design, then extend it with the two pages that only exist live now (the storefront and the cart).

The replica currently models an **older** version of palaceskateboards.com. The live site has since been redesigned around a floating pill header, a per-slide colour system, and a five-slide hero. The current replica captures the older design faithfully. This PRD documents the delta and specifies the work to close it.

**Success condition:** side-by-side screenshots of the replica and the live site at 1440x1000 and 390x844 are visually indistinguishable, and every interactive element has real behaviour.

---

## 2. Non-goals

Do **not** do these. They are out of scope and would break the project constraints.

- Do not introduce React, Remix, Tailwind, a bundler, a package manager, or any dependency. The build stays plain HTML + CSS + vanilla JS.
- Do not port the live site's stack. See section 3 for what the live stack is and why we are not porting it.
- Do not add a backend. The cart and the mailing list are simulated in the browser, and must say so in the code comments and in the UI where a user could otherwise be misled.
- Do not use a real Shopify API, DatoCMS API, or Mux stream. Media are local files.
- Do not write a script that rewrites `.css` or `.html` by string replacement. Every change is made in the source files (antislop R-33).

---

## 3. Technology findings (live site stack)

The live site was inspected at the network and DOM level. Its stack, for the record, and the reason we do not mirror it:

| Layer | What the live site uses | Why the replica does not use it |
|---|---|---|
| Framework | **Shopify Hydrogen** on React Router 7 (Remix lineage), Vite build. Evidence: `/assets/entry.client-*.js`, `/assets/root-*.js`, `/assets/useRootLoaderData-*.js`, `/assets/RouteHistoryContext-*.js`, route chunk `/assets/(_locale)._index-*.js` | Hydrogen needs a Shopify storefront API token and a server. The replica is a static study build. |
| Styling | **Tailwind CSS v4** (`@theme` block, `@layer components`, `@layer utilities`, custom `capsize` and `clip-rounded` utilities) | Tailwind v4 needs a build step. The replica resolves the same tokens by hand into a plain `:root` block. Every value Tailwind produces is written out in section 5. |
| Content | **DatoCMS** (`www.datocms-assets.com`, 207 `datocms` hits in the SSR payload) | Content is frozen into static HTML here. |
| Video | **Mux** (`image.mux.com` poster + stream) | The Beijing slide uses a local poster image plus a short looping local video, or a still frame if a video file cannot be supplied. See section 8.4. |
| 3D logo | **three.js r186** canvas (`data-engine="three.js r186"`) for the triferg mark in the footer | Reproduced as an animated GIF of the same 3D mark. See section 8.6, decision D-4c. |
| Animation | **framer-motion** (`/assets/AnimatePresence-*.js`) plus a reduced-motion wrapper (`/assets/use-reduced-motion-*.js`) | CSS transitions and one small JS state machine. Measured durations are reproduced exactly (section 7). |
| Fonts | Self-hosted `Neue Helvetica W01` (500, 700) and `Helvetica Neue LT Std Condensed` (500) | Already vendored in `assets/fonts/`. |
| Header logo | Inline SVG wordmark driven by `useOrbitRotation.utils` + `HeaderAutoRotationProvider` | An inline SVG, static or slowly rotating. See decision D-3. |

**What this means for the work:** every visual difference between the replica and the live site is a *design* difference, not a stack difference. The fix is always "write out the value the framework would have computed", never "install the framework".

---

## 4. Design direction and dials (R-37)

The direction exists and is not in dispute: **the live site is the design direction.** Its identity is a black-and-white skate-brand system, one rotating accent colour per slide, a single condensed wordmark, and an editorial photo-led layout.

> Reading this as: `brand storefront` for `streetwear customers`, in a `monochrome editorial with per-slide accent` style, dial **ENERGY 2 / RHYTHM 1 / MOTION 2**.

- **ENERGY 2**: loud on the hero (full-bleed photography, a hard black pill floating over it), quiet everywhere else.
- **RHYTHM 1**: the live site is deliberately uniform. One header, one hero, one footer, one grid per list page. Do not introduce variation the source does not have.
- **MOTION 2**: a slide crossfade and a rolling lookbook index. Nothing loops forever except the header logo rotation, which the live site also loops.

Every visual decision below carries a one-line reason (R-31). The reasons are in sections 5 to 9.

---

## 5. Design tokens (authoritative)

Extracted from the live `app-*.css` `@theme` block and from computed styles. These replace the current `:root` block in `assets/css/style.css`.

### 5.1 Colour

```css
:root {
  /* brand + neutrals, straight from the live @theme */
  --white:        #ffffff;
  --black:        #000000;
  --grey-050:     #f5f5f5;   /* shop / advice card placeholder */
  --grey-100:     #e4e4e4;   /* input and button fill */
  --grey-250:     #c4c4c4;   /* "Advice" heading, inactive filter labels */
  --grey-400:     #9a9a9a;   /* header link hover, disabled button text */
  --grey-500:     #7d7d7d;   /* footer link hover */
  --grey-600:     #656565;   /* copyright line */
  --grey-750:     #3b3b3b;   /* input text, consent label */
  --grey-900:     #1b1b1b;
  --grey-950:     #101010;   /* the old password page background */
  --orange:       #ffb400;
  --manor-place:  #b5ff00;

  /* the one brand colour. 6.71:1 against both white and black. */
  --brown:        #854d3e;

  /* per-slide accents. Overridden per slide, see 8.3. */
  --color-button-bg:   #854d3e;
  --color-button-text: #ffffff;
  --overlay-color:     228 228 228;  /* RGB triplet, the live site uses rgb(var(--overlay-color) / a) */
}
```

### 5.2 Type

The live site defines a custom scale. It is not a Tailwind default scale.

| Token | Size | Line height | Used for |
|---|---|---|---|
| `text-xs` | 10px | 10px | footer column headings, copyright |
| `text-sm` | 12px | 12px | consent label, GET UPDATES, Load More |
| `text-base` | 16px | 16px | nav items, footer links, CTA labels, filter labels |
| `text-md` | 24px | 24px | lookbook index, card names, mobile hero title |
| `text-lg` | 32px | 32px | "Advice" heading at the `sm` breakpoint |
| `text-xl` | 45px | 45px | "Advice" heading at the `md` breakpoint |
| `text-2xl` | 60px | 60px | unused on these pages |
| `text-3xl` | 72px | 72px | unused on these pages |

Families:

```css
--sans:      "Neue Helvetica W01", "Helvetica Neue", Helvetica, Arial, sans-serif;
--condensed: "Helvetica Neue LT Std Condensed", "Neue Helvetica W01", sans-serif;
```

The live site applies `capsize` to almost every uppercase label. `capsize` is a Tailwind v4 utility that optically trims the extra space an uppercase line gets from descenders and lowercase side bearings, using two `display: table` pseudo-elements:

```css
.capsize:before {
  content: "";
  margin-bottom: calc(((var(--ascent-scale) - var(--cap-height-scale) + var(--line-gap-scale) / 2) - var(--line-height-offset)) * -1em);
  display: table;
}
.capsize:after {
  content: "";
  margin-top: calc(((var(--descent-scale) + var(--line-gap-scale) / 2) - var(--line-height-offset)) * -1em);
  display: table;
}
```

**Required:** implement this. Without it every uppercase heading in the replica sits roughly 2px lower than the live site. This is the single highest-impact, lowest-effort fidelity fix in the whole project.

### 5.3 Spacing, radius, breakpoint

```css
--spacing: 0.25rem;      /* Tailwind spacing unit */
--header-height: 60px;
--header-padding: 20px;
--header-spacer: calc(var(--header-height) + var(--header-padding));  /* 80px */
--radius-card: 16px;     /* the hero's rounded-2xl */
--radius-pill: 9999px;   /* the header pill, radius full */
```

Live breakpoints in use: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px.

**The current replica uses `max-width: 767px`. Replace it with `min-width: 768px` / `min-width: 1024px` pairs** so the mobile-first cascade reads the same way as the source (R-03, and the "mobile styled last" pattern in `antislop-layoutmobile`).

---

## 6. Motion spec

All values measured from the live site, not estimated.

| Motion | Trigger | Duration | Easing |
|---|---|---|---|
| Hero slide crossfade | auto-advance | 250ms | `cubic-bezier(.4, 0, .2, 1)` |
| Hero slide dwell | auto-advance | variable, 3s to 17s | n/a |
| Lookbook index roll | with the slide | continuous, position driven | `cubic-bezier(.4, 0, .2, 1)` |
| Header / footer link colour | hover | 150ms | `cubic-bezier(.4, 0, .2, 1)` |
| CTA white overlay | hover | 500ms | `ease` |
| Page transition | nav click | 250ms | dissolve |
| Header logo orbit | continuous | slow | linear |

**Remove from the replica:** the `ken-burns` keyframe and the card hover zoom (1.03). The live site has `transform: none` on its stills and no keyframes other than the loading spinner. These two additions were deliberate extras in the earlier build; the fidelity target removes them. The `prefers-reduced-motion` guard stays and must also stop the auto-advance.

---

## 7. Component specs

### 7.1 Header pill

```
header  position: fixed; inset: 0 0 auto 0; z-index: 220;
       padding-top: 20px; width: 100%;
       display: flex; justify-content: center; pointer-events: none;
```

- The pill child sets `pointer-events: auto`.
- Pill: `background: #000; color: #fff; height: 60px; border-radius: 9999px; overflow: hidden; display: flex; align-items: center;`
- Measured at 1440px viewport: `x = 520.8px`, `width = 398.3px`, `height = 60px`.
- **Desktop only** (below `md` the desktop pill is hidden and the mobile pill is shown).

Logo anchor:
- `padding: 0 10px 0 20px;` `margin-top: -0.5px;`
- contains a `div` with `aspect-ratio: 22/5; width: 88px;` holding the inline SVG wordmark, `fill: currentColor` so hover to `#9A9A9A` works.
- hover colour `#9A9A9A`, `focus-visible` outline 2px with offset 2px.

Desktop nav:
- `ul { display: flex; align-items: stretch; height: 100%; }`
- `a { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 0 10px; color: #fff; }`
- the **last** item gets `padding-right: 20px`.
- inner `span`: `16px / 16px`, `font-weight: 700`, `text-transform: uppercase`, `capsize`.
- hover colour `#9A9A9A`.
- The live site's items are **Web Shop, Shops, Advice, Cart**. The replica is missing Cart.

Mobile pill (below `md`):
- black pill, logo on the left, a `MENU` button on the right.
- The MENU button is `padding: 0 20px 0 10px`, `gap: 5px`, `16px / 16px` bold uppercase.
- The live button is a grid with three stacked spans, two of them `visibility: hidden` and one visible, so the word can crossfade between "Menu" and "Close" without the pill resizing. Reproduce that or keep a single label, but the pill must not jump in width.

### 7.2 Hero

Container:

```
section.hero   min-height: 100dvh; overflow: hidden;
  div.hero__media   position: absolute; inset: 10px; border-radius: 16px; overflow: hidden;
```

Mobile (`base`): media inset is `0`, no radius, height `100dvh`.
Desktop (`md`): the media block is `position: absolute; inset: 0; height: 100%; padding: 10px;` and the inner block is `border-radius: 16px`.

Slides:
- each `position: absolute; inset: 0; opacity: 0; transition: opacity 250ms cubic-bezier(.4,0,.2,1);`
- the active slide has `opacity: 1` and `z-index: 10`, the others `z-index: 5`.
- the image is `width: 100%; height: 100%; object-fit: cover;`

Overlay gradient (z-index 19, `pointer-events: none`):
- mobile: anchored to the bottom, height 240px,
  `linear-gradient(to top, rgb(var(--overlay-color) / .4) 0%, rgb(var(--overlay-color) / .3) 40%, rgb(var(--overlay-color) / 0) 100%)`
- desktop: full height,
  `linear-gradient(to right, rgb(var(--overlay-color) / .5) 0%, rgb(var(--overlay-color) / .25) 30%, rgb(var(--overlay-color) / 0) 45%, rgb(var(--overlay-color) / 0) 70%, rgb(var(--overlay-color) / .4) 100%)`

**The replica currently has no overlay gradient at all.** Without it the lookbook index and the CTA sit on raw photography, which is both a fidelity miss and a contrast failure.

### 7.3 Lookbook index (desktop only)

Container: `position: absolute; top: 50%; left: 0; z-index: 20; width: 50%; min-width: 120px; max-width: 160px; transform: translateY(-50%); touch-action: pan-x;` hidden below `md`.

List: `position: absolute; top: 50%; left: 18px; transform: translateY(-50%); margin-top: -4px;`

Each item: `position: absolute; left: 0; transform-origin: left center;` with a per-item `translateY` and `opacity`.

The live list is **9 entries**: the 5 slide titles repeated around a centre, with the active title at the centre. Measured values, with the active title at index 4:

| index | title | opacity | translateY (px) |
|---|---|---|---|
| 0 | HOLIDAY 2026 RANGE | 0 | -84.56 |
| 1 | HOLIDAY 2026 LOOKBOOK | 0.037037 | -73.02 |
| 2 | PALACE BAPE | 0.171468 | -56.93 |
| 3 | LONDON SHOP | 0.470508 | -35.50 |
| 4 | **BEIJING SHOP** (active) | 1 | -8 |
| 5 | HOLIDAY 2026 RANGE | 0.470508 | 19.50 |
| 6 | HOLIDAY 2026 LOOKBOOK | 0.171468 | 40.93 |
| 7 | PALACE BAPE | 0.037037 | 57.02 |
| 8 | LONDON SHOP | 0 | 68.56 |

Item height is 24px (the line box). The vertical gaps are **not** uniform: 11.53, 16.10, 21.42, 27.50 above the centre and the mirror below. That spacing curve is the visual signature of the index. Reproduce it as an offset table, keyed by distance from the active item, not as a fixed row pitch.

Item markup: `li > h2 > button`, `24px / 24px`, bold, uppercase, `background: transparent; border: 0; padding: 0; text-align: left; white-space: nowrap;`. Colour comes from the active slide's accent.

**The live titles carry no "PALACE" prefix.** The replica's titles read "PALACE HOLIDAY 2026 RANGE"; the live site reads "HOLIDAY 2026 RANGE". Drop the prefix.

### 7.4 CTA

Desktop: `position: absolute; right: 18px; top: 50%; transform: translateY(-50%); z-index: 20;` hidden below `md`.

The button:
```
span.cta  display: flex; align-items: center; justify-content: space-between; gap: 5px;
           padding: 15px;
           background: var(--color-button-bg); color: var(--color-button-text);
           position: relative; isolation: isolate; overflow: hidden;
span.cta > span  white-space: nowrap; 16px / 16px; font-weight: 700; uppercase; capsize;
span.cta::before  content: ""; position: absolute; inset: 0; z-index: -1;
                  background: rgba(255,255,255,.5); opacity: 0;
                  transition: opacity 500ms ease;
span.cta:hover::before { opacity: 1; }
```

Measured button size: `100.5 x 41.4px` for the text "VIEW SHOP".

Labels are per slide and **uppercase**: "VIEW SHOP" for a shop slide, "VIEW LOOKBOOK" for a lookbook slide. The replica uses "View Range", "View Lookbook", "View". Match the live labels exactly.

### 7.5 Mobile hero bar

`position: absolute; left: 0; bottom: 0; width: 100%; padding: 0 20px calc(20px + env(safe-area-inset-bottom)); z-index: 20; display: flex; align-items: center; justify-content: space-between;`

- Two visually-hidden previous / next buttons (`sr-only`, still focusable).
- The title is an `h1` with `display: grid` and three overlapping `span` children (`grid-area: 1 / 1`), so the outgoing and incoming titles crossfade in place. `24px / 24px` bold uppercase, `line-clamp: 2`, colour from the slide accent.
- The CTA sits at the right, same button spec as 7.4.

### 7.6 Footer

```
footer  position: relative; z-index: 1; padding: 80px 0 20px;
  div.footer__inner  padding: 0 20px; display: flex; flex-direction: column; gap: 40px;
                     (gap: 80px at md and up)
    div.footer__grid  display: grid; gap: 40px 20px;
                      grid-template-columns: repeat(2, 1fr);   (base)
                      repeat(2, 1fr) at sm, repeat(3, 1fr) at md, repeat(6, 1fr) at lg
    p.footer__copy
```

Column: `display: flex; flex-direction: column; gap: 20px;`
- `h2`: `10px / 10px`, bold, uppercase, `capsize`, black.
- `ul`: `display: flex; flex-direction: column; gap: 10px;`
- `a` / `button`: `display: block; color: #000; transition: color 150ms;` hover `#7D7D7D`; inner `span` is `16px / 16px` bold uppercase `capsize`.

The live site has **five link columns plus a sixth cell that holds the 3D logo**:

| Column | Heading | Entries |
|---|---|---|
| 1 | DO WATCH THAT | Instagram, TikTok, Apple Music, YouTube, WeChat |
| 2 | BORING STUFF | Delivery Information, Returns Information, Terms & Conditions, Terms of Use, Privacy Policy, Modern Slavery Statement, Cookie Preferences |
| 3 | WEB SHOPS | Australia Shop, Canada Shop, Europe Shop, Japan Shop, Korea Shop, USA Shop, WeChat Mini Program, World Shop |
| 4 | MANOR PLACE | Visit Site, Book Skatepark, Book Football, Events |
| 5 | MAILING LIST | the form, see 7.7 |
| 6 | (no heading) | the triferg mark, right aligned |

The replica's footer has the right five columns and an animated 3D triferg in the sixth cell, and uses `#7D7D7D` for hover. The first column holds two entries, Instagram and TikTok, because the brand is on those two and not on the other three.

### 7.7 Mailing list form

- The form is `max-width: 320px` (`max-w-80`), `display: flex; flex-direction: column; gap: 10px;`
- A heading `h3` at `12px / 12px` bold uppercase in `text-white`. On the live site this is a visually hidden label that sits on a white background, so it renders invisible. Keep it, but give it `aria` semantics so a screen reader announces the group.
- The email field: `background: #E4E4E4; height: 41px; padding: 0 15px; border: 0; color: #3B3B3B; font-weight: 700; uppercase;` The live field is `type="text"`, not `type="email"`. **Keep `type="email"`** for correctness, it does not change the appearance.
- The checkbox is **custom**: a small square with a `polyline` checkmark (`points="20 6 9 17 4 12"`), not the browser default. The replica currently uses a native checkbox with `accent-color: brown`, which looks wrong. Rebuild it as a styled `button[role="checkbox"]` or a visually hidden native input plus a styled box, and keep it keyboard operable.
- The label reads "AGREE TO OUR PRIVACY POLICY" at `12px / 12px` bold, colour `#3B3B3B`.
- The submit button reads "GET UPDATES", `padding: 15px`, `background: #E4E4E4`, `color: #9A9A9A` while disabled, and becomes the slide accent when enabled.

### 7.8 Copyright line

`10px / 10px`, bold, uppercase, `capsize`, colour `#656565`. Text: "© PALACE SKATEBOARDS LIMITED 2026". The replica already matches this one.

### 7.9 Menu overlay (mobile)

The live site's overlay is a frosted panel that slides over the hero. The replica's overlay already exists and is close. Two corrections:

- The statement "Web Shop / Re-opens on Friday November 27th at 11:00am GMT :)" is **stale**. The web shop is live now. Replace with the live menu structure: Web Shop, Shops, Advice, Cart, plus the Manor Place and Boring Stuff links.
- The overlay must be closable with `Escape`, must trap focus, and must return focus to the MENU button on close (R-32, R-26).

### 7.10 GRID / LIST toggle

Both list pages have it. It renders as a small button pill, `93 x 41px`, with "GRID" and "LIST" inside. The active option is black text with `pointer-events: none`; the inactive one is muted. The live site keeps it pinned near the bottom of the viewport.

The replica has a working toggle but styled differently. Restyle it to the live button spec and keep the behaviour.

---

## 8. Page specs

### 8.1 Home (`index.html`)

Five slides, in this live order. The accents were read off the running live
site on 2026-11-29:

| # | Title | Media | Accent (`--color-button-bg` / `--color-button-text`) | `--overlay-color` | Wash | Button |
|---|---|---|---|---|---|---|
| 1 | BEIJING SHOP | image | `#FEEE5A` / `#000000` | `0 0 0` | live | VIEW SHOP |
| 2 | HOLIDAY 2026 RANGE | real photograph | `#FEEE5A` / `#000000` | `0 0 0` | `--overlay-bottom: 0.8` | VIEW RANGE |
| 3 | HOLIDAY 2026 LOOKBOOK | real photograph | `#FEEE5A` / `#000000` | `0 0 0` | `--overlay-strength: 1.7`, `--overlay-bottom: 0.8` | VIEW LOOKBOOK |
| 4 | PALACE BAPE | Mux video, a different cut for a desktop screen and for a phone | `#FFFF66` / `#000000` | `0 0 0` | live | VIEW |
| 5 | LONDON SHOP | image | `#1517F9` / `#FFFFFF` | `228 228 228` | live | VIEW SHOP |

**The Beijing slide is a photograph on the live site, not a video.** The
video is the BAPE slide, and it has a separate cut for each viewport. The
replica holds the DatoCMS photograph for Beijing and the Mux poster frame
for BAPE.

The accent colours are set per slide as inline custom properties on the slide element, exactly as the live site does. This is the mechanism that makes the yellow Beijing slide and the range slide share one component. The script copies the active slide's values onto the hero, so the button, the index and the scrim all follow the slide.

Two slides now carry a real photograph instead of a placeholder, and both need a wash the live's own slides never had to ask for. `--overlay-strength` scales the side wash, which the lookbook slide raises to `1.7` because its sky is blown out white and the yellow index would vanish into it. `--overlay-bottom` sets the strength of the band along the bottom edge on narrow screens, where the title bar sits; it defaults to the live's `0.4` and the two photograph slides raise it to `0.8`.

### 8.2 Shops (`shops.html`)

The live site, for reference:

- The live site lists **18 stores**: LONDON, LOS ANGELES, OSAKA, APGUJEONG, JAMSIL, BEIJING, SINGAPORE, DSM LONDON CONCESSION, MANOR PLACE, NEW YORK, TOKYO, FUKUOKA, HONGDAE, HONG KONG, SHANGHAI, BASICALLY A KIOSK (PARCO SHIBUYA), DSM LA CONCESSION, DSM GINZA CONCESSION.
- Grid: `padding: 10px; gap: 10px;` one column on mobile, two from `md`.
- The card is an `<a>` linking to `/shops/<slug>`. The replica uses `<article>` with no destination, so the cards are dead (R-24, R-26).
- Card inner: `overflow: hidden; position: relative; width: 100%; aspect-ratio: 7 / 5;` Measured at 1440px: `705 x 504px`. At 390px viewport: `370 x 264px`.
- The card name is `24px / 24px` bold uppercase white, inset 20px from the left and 20px from the bottom.
- The live site fades the grid in from `opacity: 0; filter: blur(15px)`. Reproduce it, it is part of the look.

**The replica shows one box, not eighteen cards.** Nowpaps has one offline store, the warehouse at Cibitung, Bekasi, so the page carries one box in the shape of the home hero instead of the live's grid: the media is inset 10px and rounded like the hero's, the store's name and its address sit on the left in the hero's index style, and the `VISIT STORE` button stands on the right where the hero keeps its button. The button opens Google Maps on the address, `NOWPAPS WAREHOUSE, Blk. P77 No.6, Wanasari, Kec. Cibitung, Kabupaten Bekasi, Jawa Barat 17520`, through the Maps search URL, because a street address is not a page with a slug. The scrim is the hero's own, driven by the same `--overlay-color` custom property the slides carry, and it runs up from the bottom on mobile, where the text sits along the bottom edge, and left to right from `md`, where the text stands at the two sides. The photograph is the real Cibitung storefront, cropped from the portrait original to the slot's 1440 x 960.

The Grid/List toggle goes with the grid. One box has two views of nothing, and a toggle between them is a dead control (R-26). The remaining seventeen store photographs stay in `assets/images/shop/` as labelled placeholders, for the day the brand opens more doors.

### 8.3 Advice (`advice.html`)

- The heading is "ADVICE" in `#C4C4C4`, `24px` on mobile, `32px` at `sm`, `45px` at `md`, bold uppercase, `padding-bottom: 16px`, inside a container with `padding-top: 20px`, pushed down by an `80px` header spacer.
- The replica's heading is `45px` at every width and is padded `100px 20px 0`. Fix both.
- Grid: `padding: 10px; gap: 10px;` three columns from `md`.
- Card aspect ratio is `1200 / 814`, measured `467 x 317px` at 1440px.
  **The replica's advice cards are `467 x 583px`, portrait. That is the single largest visual error in the project.** A source image is a landscape photograph, so it is being stretched vertically. Fix it.
- The live site lists 40+ articles. The replica has 6 real cards, and the Load More button appends more as `[Article image]` placeholders. Either source the real article covers into `assets/img/`, or keep the placeholders but label them honestly (R-38). Do not invent article titles.
- "Load More" is `12px / 12px` bold uppercase, full width, centred, and is `visibility: hidden` when there is nothing more to load.

### 8.4 Web shop (`shop.html`, replacing the password screen)

**The live web shop is open and trading.** It is at `/collections/all` and shows a real product grid. The replica still shows a password screen with the message "Re-opens on Friday November 27th at 11:00am GMT". That page is now wrong and must be replaced.

Live structure:
- A horizontal filter rail: ALL, NEW, JACKETS, KNITWEAR, SHIRTING, TOPS, BOTTOMS, SHORTS, TRACKSUITS, HOODS, SWEATSHIRTS, LONGSLEEVES, T-SHIRTS, HATS, UNDERWEAR, FOOTWEAR, BAGS, ACCESSORIES, HARDWARE.
  Each is a link, `16px / 16px` bold uppercase, `white-space: nowrap`. The active one is black (`#000`), the inactive ones are `#C4C4C4` and turn black on hover. The rail scrolls horizontally.
- A product grid. Each product card has an image, the product name, the price in pounds, and either "ADD TO CART" or "SOLD OUT".
- Observed real products, for reference: DOWN LEATHER PUFFA JACKET DARK BROWN £1,498; SHEEPSKIN FLYING JACKET BROWN £1,498; PALACE AVIREX JACKET BLACK £1,295; WINDSTOPPER BY GORE-TEX LABS CARGO PARKA LIGHT STONEWASH DENIM £348; BETTY BOOP VARSITY JACKET BROWN £448.

**Constraint:** there is no backend. R-26 says an interactive element must do something real. The implementer must pick one and honour it:

- **Option A (recommended):** implement a working client-side cart backed by `localStorage`. "ADD TO CART" adds a line, the header CART badge updates, `/cart` lists the lines with a remove control and a total, and "SOLD OUT" products have no button at all. The UI states plainly that it is a demo with no payment.
- **Option B:** the product cards are non-interactive `<article>` elements with the price and a "SOLD OUT" style label, and no button is rendered. Honest, less useful.

Option B is the fallback if time is short. Option A is the target. Do not ship a button that does nothing.

**After the rebrand:** option A is what is built. The 90 products keep their names and prices, the names that carried the brand were renamed, and every card points at the Nowpaps store with the old handle kept as a `?ref=` parameter. The photographs are labelled placeholders, because no Nowpaps photography was reachable. The basket lives in `localStorage` under `nowpaps-cart`.

### 8.5 Cart (`cart.html`, new page)

The live `/cart` shows the heading "YOUR CART IS CURRENTLY EMPTY." and a "CONTINUE SHOPPING" link. That is the empty state, and it must be implemented as a real state (R-27), not as a static page. See 8.4.

### 8.6 Footer triferg mark

The live site's footer holds a three.js canvas showing a rotating triferg triangle, `max-width: 128px` (`160px` at `lg`), `aspect-ratio: 140 / 120`.

Reproducing a WebGL three.js scene is out of proportion to this project. Three acceptable routes, pick one and record the choice:

- **D-4a:** a static SVG triferg mark at the same size and position, matching the live silhouette.
- **D-4b:** the existing `logo-triangle-grey.svg`, resized to `160 x 137px` and aligned to the right edge of the sixth column.
- **D-4c:** an animated GIF of the 3D triferg, at the same size and position, playing the rotation the live canvas renders.

**D-4c is what the build ships.** The mark arrives as a 30 frame GIF of the 3D triferg rotating on its vertical axis, `640 x 360` on a near-black background. The served file is `assets/images/logo/3dnp.gif`: the near-black keyed out to transparency, cropped to the mark across every frame so the rotation stays in place, and re-quantised to 255 colours, which takes it from 2.1MB to 315KB. It plays at 100ms a frame and loops, so the footer moves the way the live footer moves.

The slot keeps the live's position and the live's `max-width: 128px`, `160px` at `lg`. The frame ratio is the asset's own `316 / 233`, not the live canvas's `140 / 120`, because a live canvas has no fixed frame and a GIF does. The rotation is baked into the file, so it cannot be switched off for `prefers-reduced-motion`; that is the one behaviour the live canvas had and this file does not.

### 8.7 Header logo orbit

The live header wordmark rotates slowly in 3D (`useOrbitRotation.utils`). The replica's wordmark is a static SVG at `82.7 x 18.8px`.

- **D-3a:** replace with the live inline SVG path at `88 x 20px` (`aspect-ratio: 22/5`, `width: 88px`), `fill: currentColor`. Static. Simple, and the wordmark shape will match exactly.
- **D-3b:** add the slow rotation on top of D-3a, respecting `prefers-reduced-motion`.

D-3a is required. D-3b is optional and is the only looping motion permitted in the build.

---

## 9. Gap analysis

Numbered findings. Priority: **P0** breaks fidelity or breaks a Hard Gate rule, **P1** visible difference, **P2** polish.

### Closed so far

| # | Closed in | What landed |
|---|---|---|
| 1 | Fase 3 | The `capsize` optical trim is on every uppercase label. The utility now works out its own offset, because the live formula divides the font size back out again and what is left is a ratio |
| 2 | Fase 3 | The advice cards keep the cover's own proportions, so the page is a masonry. A card is 466.7 x 316.5 at 1440px, the live's own number |
| 3 | Fase 3 | Every shop, advice and product card is an `<a>` to a real page on the live site |
| 4 | Fase 3 | `shop.html` is the live storefront: the 18 category rail and a grid of 90 real products |
| 5 | Fase 2, Fase 3 | The CART nav item, `cart.html` with the live empty state, and a working basket in `localStorage` |
| 6 | Fase 3 | The scrim is the live's own gradient, horizontal on a desktop screen and along the bottom on a phone, coloured per slide |
| 7 | Fase 3 | Each of the five slides carries `--color-button-bg`, `--color-button-text` and `--overlay-color` inline, and the script copies the active slide's three values onto the hero |
| 8 | Fase 3 | The consent box is the live's own: a 24px square that turns black under the pointer, with the `20 6 9 17 4 12` tick drawn beside it. It toggles with Space |
| 9 | Fase 3 | Five slides in the live order. The Beijing slide is a photograph and the BAPE slide a video on the live site, so the replica holds the DatoCMS photograph and the Mux poster frame |
| 10 | Fase 3 | One list of nine entries on the live's own offset table. The nine land on the live site's y to the pixel |
| 11 | Fase 3 | The "PALACE" prefix is gone |
| 12 | Fase 3 | The labels are the live's: VIEW SHOP, VIEW RANGE, VIEW LOOKBOOK, VIEW |
| 13 | Fase 2 | The footer link hover is now `#7D7D7D` |
| 14 | Fase 3 | The hero radius is 16px, the live's `rounded-2xl` |
| 15 | Fase 2 | The footer steps 2 / 3 / 6 columns at the base, md and lg |
| 16 | Fase 3 | The shops grid is `repeat(2, 1fr)` on fractional tracks |
| 17 | Fase 3 | The advice grid is a three column masonry on fractional tracks |
| 18 | Fase 3 | The "Advice" heading steps 24 / 32 / 45, and it is hidden below md as the live hides it |
| 19 | Fase 3 | The heading sits under the 80px header spacer with the live's 20px of padding |
| 20 | Fase 2, Fase 3 | The wordmark is the live SVG at 88 x 20px. The 3D orbit stays open as decision D-3b |
| 21 | Fase 3 | The `ken-burns` keyframe and the 1.03 card hover zoom are gone |
| 22 | Fase 3 | The shops page carries one box for the single offline store, the Nowpaps warehouse in Cibitung, in the shape of the home hero |
| 23 | Fase 3 | The advice page lists 42 articles with 42 real covers. No placeholders are left |
| 24 | Fase 3 | Both grids fade in from the live's 15px blur |
| 25 | Fase 3 | The toggle is the live's button, 93.5 x 41.4px, with the live's shadow |
| 26 | Fase 2 | The menu overlay statement is gone, replaced by the live menu structure |
| 27 | Fase 2 | The footer mark is the animated 3D triferg, 160 x 118 at lg on the file's own 316/233 ratio |
| 28 | Fase 3 | Checked: the live site uses only Neue Helvetica W01 on the advice, shop and shops pages. The condensed face appears nowhere, so `--font-condensed` stays unused and this finding is closed as "not applicable" |

Four findings were found during the build and are new:

| # | Pri | Finding | Fix | Section |
|---|---|---|---|---|
| 29 | P0 | The footer's Boring Stuff links pointed at `/boring/...` paths that do not exist in a static build, so seven links 404 | They now point at the live site | 7.6 |
| 30 | P1 | The header pill carried a 12.6px right margin on the logo left over from the old 82.7px wordmark, and the last nav item had no extra right padding | Both corrected. The pill now measures 398.3 x 60px at 1440px, the same as the live site | 7.1 |
| 31 | P0 | The replica rendered its type with rounded glyph advances, so `CART` measured 35px where the live measures 33.78px and the header pill was 399px wide against the live's 398.3px | The live sets `text-rendering: geometricprecision` on the body. Added to the reset, and the live's own woff2 files replaced the ttf as the first source. Every label now lands on the live's number | 5.2 |
| 32 | P0 | The hero stopped advancing whenever the pointer rested over it, which is most of the time | Removed. The live hero advances with the pointer on it, and now so does this one | 6 |

### Open

| # | Pri | Finding | Fix | Section |
|---|---|---|---|---|
| 20 | P1 | The live header wordmark rotates slowly in 3D; the replica holds it still | Decision D-3b, if it is ever wanted | 8.7 |
| 27 | P2 | The live footer mark is a live three.js canvas that rotates in the browser; the replica plays a baked GIF, so it cannot be switched off under `prefers-reduced-motion` | Decision D-4a, a traced SVG or a live canvas, if it is ever wanted | 8.6 |

**Five findings that are not defects but must be recorded:** the live site's `#C4C4C4` "Advice" heading (1.74:1 on white), `#9A9A9A` disabled button text (2.21:1 on `#E4E4E4`), `#7D7D7D` footer hover (4.12:1 on white), white on `#9A9A9A` on the cart button (2.81:1) and `#9A9A9A` on white for the inactive Grid/List label (2.81:1) all fail WCAG AA. See section 12.

---

## 10. Phased work plan

Work top to bottom. Each phase ends with its own verification, so a failure is easy to localise.

**Phase 0: prepare.** `git init` in `~/Documents/palace-web/`, then one commit of the current state, so every later phase is revertible. Do not skip this; there is no version control on the project today.

**Phase 1: the token layer.** Rewrite `:root` with 5.1, add `.capsize`, rewrite the breakpoints as `min-width`. Update every consumer of the renamed greys. No layout change yet.

**Phase 2: the header.** Section 7.1. Add CART, swap the logo to the live SVG at 88px, fix the mobile MENU pill so it does not resize.

**Phase 3: the hero.** Section 7.2, 7.3, 7.4, 7.5 and 8.1. Five slides, per-slide accents, the overlay gradient, the 9-item lookbook list with the offset table, the live CTA labels, 16px radius.

**Phase 4: the footer.** Section 7.6, 7.7, 7.8, 8.6. Six columns, the hover colour, the custom checkbox, the sixth cell.

**Phase 5: the list pages.** Section 8.2, 8.3. Fractional grids, the advice aspect ratio, the responsive heading, the header spacer, links instead of articles, the blur-in reveal, the toggle restyle.

**Phase 6: the storefront and the cart.** Section 8.4, 8.5. The filter rail, the product grid, the cart in `localStorage`, the empty state, the header badge.

**Phase 7: the removal pass.** Delete the ken-burns keyframe and the card hover zoom. Delete the stale menu copy. Delete the password-page styles if `shop.html` is replaced. Leave no dead CSS behind; a selector that matches nothing is a defect.

**Phase 8: verify.** Section 13.

### Acceptance criteria per phase

| Phase | Done when |
|---|---|
| 1 | Every token in 5.1 exists in `:root`; `.capsize` is in the stylesheet; no `max-width: 767px` remains; the page still renders |
| 2 | The pill matches the live measurements (398.3 x 60 at 1440px); CART is present and goes to `cart.html`; the logo is 88 x 20 |
| 3 | 5 slides; the accent colour changes with the slide; the lookbook list has 9 items with the measured opacities and offsets; the CTA reads "VIEW SHOP" on a shop slide; the 16px radius is there |
| 4 | 6 columns at `lg`, 3 at `md`, 2 at `sm` and below; the consent checkbox is custom and keyboard operable; the GET UPDATES button is disabled until consent is ticked |
| 5 | The advice cards are `467 x 317px` at 1440px; the shops cards are `705 x 504px`; every card is a link; the grid and list views both work |
| 6 | ADD TO CART adds a line, the cart badge updates, `/cart` shows the lines and the total, and removing a line works; the empty state is real |
| 7 | No selector in the stylesheet matches nothing; `grep -n "ken-burns\|password" assets/css/style.css` returns nothing |
| 8 | Section 13 is complete and its report is attached |

---

## 11. Rules that bind the implementing agent

This project runs under the `antislop` filter. Read `~/.hermes/skills/antislop/SKILL.md` (core) plus `antislop-ui`, `antislop-human`, `antislop-layoutmobile`, and `antislop-code` before editing.

The rules that bite hardest here:

- **R-02** no em dash character (`—`) in any text you write. Use a comma, a colon, or parentheses.
- **R-26** no dead controls. Every button and every link goes somewhere real or does something real.
- **R-24** no nav items pointing at pages that do not exist. If `cart.html` does not exist yet, the CART nav item must not be in the header yet.
- **R-27** the cart, the mailing list form, and the shops and advice grids each need an empty state, a loading state, and an error state.
- **R-32** everything reachable and operable by keyboard. The menu overlay closes with `Escape` and returns focus. The custom checkbox toggles with Space.
- **R-33** no script that rewrites CSS or HTML by string replacement. Edit the files.
- **R-35** run it and click through it before declaring done. The verification log in section 13 is the evidence.
- **R-03** the mobile layout is a designed state, not the desktop layout squeezed. Check 390px, 768px, and 1440px.
- **R-25** contrast is measured, never assumed. Use `~/.hermes/skills/antislop-human/contrast-check.py`.

**Comments (R-31 and `antislop-code`):** every non-obvious block in the CSS gets a one-line comment saying why the value is what it is, with the source ("live `@theme`", "measured at 1440px", "live `useOrbitRotation`"). Delete comments that only restate the code. Do not write comments like "style the button" or "add hover effect".

**Anti-slop specifically:** do not add a glassy blur to the header, a glow to the CTA, a rounded card around every section, or a fade-up on everything. The live site is flat, monochrome and quiet apart from the hero. The replica should be too. If a technique cannot be traced to a measured value in this document, it does not go in.

---

## 12. Fidelity versus accessibility, decided up front

The live site has contrast failures that a strict copy would reproduce. Decisions recorded here so they do not get relitigated mid-build. The ratios were measured with `contrast-check.py`; the whole table is in `anti-slop/audit-002-2026-11-29.md`.

| Element | Live value | Ratio on its background | Decision |
|---|---|---|---|
| "Advice" heading | `#C4C4C4` on white | 1.74:1, fails AA | **Reproduce it.** It is the single most recognisable element of the live advice page and it is the reason the page reads as a skate brand rather than a template. Recorded as a known deviation. |
| "GET UPDATES" disabled text | `#9A9A9A` on `#E4E4E4` | 2.21:1, fails AA | **Reproduce it.** It is a disabled state, so the text is not required to be readable to complete the task. |
| Footer link hover | `#7D7D7D` on white | 4.12:1, fails AA for normal text | **Reproduce it.** The links themselves are `#000` on white, 21:1. Only the transient hover state is affected. |
| Cart "Continue Shopping" button | `#9A9A9A` with white text | 2.81:1, fails AA | **Reproduce it.** This is the live site's own button treatment on the cart page. |
| Grid / List, the inactive label | `#9A9A9A` on white | 2.81:1, fails AA | **Reproduce it.** Added in Fase 3, and the same rule as the other three: the live's own value. The active label is `#000` on white, 21:1, so only the option you have not chosen is affected. |
| Header link hover | `#9A9A9A` on black | 7.46:1, passes | Keep as is. |
| CTA white on brown | `#FFFFFF` on `#854D3E` | 6.71:1, passes | Keep as is. |
| CTA black on yellow | `#000000` on `#FEEE5A` | 17.59:1, passes | Keep as is. **Do not set white text on the yellow slide.** White on yellow is 1.19:1 and is the trap in this design. |
| CTA black on the Lookbook brown | `#000000` on `#B47C57` | 5.96:1, passes | Keep as is. |
| CTA white on the London blue | `#FFFFFF` on `#1517F9` | 8.33:1, passes | Keep as is. |
| CTA black on the Bape yellow | `#000000` on `#FFFF66` | 19.75:1, passes | Keep as is. |
| Consent label | `#3B3B3B` on `#E4E4E4` | 8.81:1, passes | Keep as is. |
| Copyright | `#656565` on white | 5.83:1, passes | Keep as is. |
| Product name and price | `#000000` on `#F5F5F5` | 19.26:1, passes | Keep as is. |

**The lookbook index cannot be checked this way.** Its colour is the slide's accent, set over a photograph under a per-slide scrim, so the ratio depends on the slide and on what is behind it. That is the live's design, and it is the reason the scrim exists at all.

**If the owner ever prefers AA over fidelity**, the substitutions are: `#C4C4C4` becomes `#6B7280` (4.83:1), `#7D7D7D` becomes `#6B7280`, and `#9A9A9A` becomes `#656565` (5.83:1 on `#E4E4E4` is 4.29:1, so use `#3B3B3B` at 8.81:1). Note that finding 13 is a conscious revert to the live value, not a regression.

---

## 13. Verification protocol (R-35)

Before the work is called done, run all of this and attach the output.

**Run it:**
```bash
cd ~/Documents/palace-web
python3 -m http.server 8000
```

**Screenshot comparison** at `1440x1000` and `390x844`, for every page, against `reference/live-*.png`:
`index.html`, `shop.html`, `shops.html`, `advice.html`, `cart.html`.

**Click-through, one element at a time.** Each line must end in what actually happened, not with what was intended:

- [ ] Every header nav item navigates to a page that exists
- [ ] The CART item goes to the cart, and the badge count matches the number of lines in the cart
- [ ] The hero advances on its own, and the lookbook index and the CTA follow the slide
- [ ] The lookbook title buttons navigate to the slide's destination
- [ ] The CTA navigates to the slide's destination
- [ ] The mobile MENU button opens the overlay, `Escape` closes it, focus returns to the button
- [ ] The GRID and LIST toggles switch the shops grid and the advice grid
- [ ] ADD TO CART adds a line and the badge increments
- [ ] Removing a line in the cart decrements the badge
- [ ] The empty cart shows the empty state, not a blank page
- [ ] The mailing list submit is disabled until the checkbox is ticked, then submits and shows a result
- [ ] The custom checkbox toggles with Space and with a click
- [ ] Tab order runs header, hero, content, footer, with a visible focus ring at every stop
- [ ] No horizontal scrollbar at 320px, 390px, 768px, 1024px, 1440px
- [ ] The browser console is clean on every page

**Contrast:** run `contrast-check.py` on every text and background pairing introduced, and paste the output into the report.

**Reduced motion:** load with `prefers-reduced-motion: reduce` and confirm the hero does not auto-advance and the ken-burns is gone.

---

## 14. Deliverable format

The implementing agent finishes by writing `anti-slop/audit-002-2026-11-28.md` (the number rises, `audit-001-2026-11-12.md` already exists for a different project) containing:

1. The click-through log from section 13, element by element, with what actually happened.
2. The console output for each page.
3. The contrast checker output for each pairing.
4. A numbered findings list of anything still not matching the live site, with priorities.
5. The antislop Delivery Gate report, one line per item, every `PASS` backed by evidence from items 1 to 3.

The existing `README.md` is then updated: the token table, the motion spec, and the "Known deviations" list all change with this work, and the deviations list must record the three contrast exceptions from section 12.

---

## 15. Open questions for the owner

All five are answered. The answers are decisions, so they are recorded
here rather than left open.

1. **Article and store imagery.** Pulled from the live DatoCMS asset URLs. 160 files in all: 10 hero crops, 18 store photographs, 42 article covers and 90 product shots. No placeholders are left in the build. **After the rebrand** those 160 photographs became labelled placeholders, because no Nowpaps photography was reachable, and the originals are archived under `assets/images/<type>/originals/`. Five of them have since been replaced with real photographs: the warehouse on the shops page, and the holiday range and lookbook slides on the home page. Each keeps its slot name and aspect ratio, and its untouched source sits beside the archived originals.
2. **The Beijing video slide.** A still frame. The live site shows the Beijing slide as a photograph and the BAPE slide as a video, so the replica holds the DatoCMS photograph for Beijing and the Mux poster frame for BAPE, which is the still of each cut.
3. **The cart.** Option A, a working `localStorage` cart. `ADD TO CART` adds a line, the count next to `CART` in the header goes up, the cart page lists the lines with a total, and `REMOVE` takes one out. The empty state is the live's, and the page says plainly that there is no checkout and no payment.
4. **The header logo orbit.** D-3a, static. The live wordmark shape is used at 88 x 20px. The slow rotation stays open as D-3b: it is the only looping motion the live site allows, and it is not worth a WebGL layer in a static build.
5. **The footer mark.** D-4c, the animated 3D triferg GIF in the live's sixth cell and position. A traced SVG (D-4a) and a live three.js canvas stay open.
