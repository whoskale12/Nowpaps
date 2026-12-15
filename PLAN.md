# PLAN.md — NOWPAPS, a PALACE Skateboards replica

The architecture of the build: what the folder looks like, what has to be
built, where every design token came from, and what assets still have to
be supplied.

| | |
|---|---|
| **Project** | `~/Documents/palace-web/` |
| **Reference** | `https://palaceskateboards.com/` (captured 2026-11-28) |
| **Design canvas** | `~/Documents/palace-skateboards-replica.figcraft` (FigCraft 0.18.1) |
| **Spec** | `PRD.md` — 30 numbered gaps, 8 phases |
| **Stack** | plain HTML + CSS + vanilla JS. No framework, no build step, no dependencies |
| **Status** | Phases 0 to 8 done, then the build was rebranded to NOWPAPS. Version control is on: the repository is at https://github.com/whoskale12/Nowpaps, branch main, pushed |
| **Rebrand** | The site is NOWPAPS. The geometry still comes from the reference site, which is still PALACE. `migrationplan.md` and `RULES.md` record the migration |

---

## 1. Folder structure

### Now

```
palace-web/
├── index.html              home: hero carousel, lookbook index, footer
├── shop.html               web shop: category rail and product grid
├── shops.html              store grid + grid/list toggle
├── advice.html             article grid + Load More + grid/list toggle
├── cart.html               the cart, with a real empty state and real lines
├── PRD.md                  the fidelity spec
├── PLAN.md                 this file
├── README.md               how to run it, and what still differs from the live site
├── reference/              live vs replica screenshots, the visual check
├── anti-slop/              the delivery gate report for each phase
└── assets/
    ├── css/
    │   ├── tokens.css      the design system: colour, type, spacing, radius, motion
    │   ├── base.css        @font-face, reset, element defaults, the capsize utility
    │   ├── layout.css      the page shell: header pill, footer, menu overlay
    │   ├── components.css  reusable pieces: CTA, form controls, cards, toggle
    │   └── pages.css       per page layout: hero, shops grid, advice grid, cart, web shop
    ├── fonts/
    │   ├── NeueHelveticaW01-Regular.woff2  + .ttf
    │   ├── NeueHelveticaW01-Bold.woff2     + .ttf
    │   ├── HelveticaNeueLTStd-Condensed.woff2 + .ttf
    │   └── README.md       what to drop in, and the capsize metric warning
    ├── images/
    │   ├── hero/          the five slides, a desktop crop and a mobile crop each
    │   ├── shop/          the 18 store photographs and the warehouse, one of them served
    │   ├── advice/        the 33 article covers
    │   ├── lookbook/      the 9 lookbook covers, one folder per edition
    │   ├── product/       the 90 storefront shots
    │   ├── logo/          the wordmark, the flat mark, the animated footer mark and the favicon
    │   ├── */originals/   the photographs the slots had before the rebrand
    │   └── README.md      the manifest: every file, its size, its folder
    └── js/
        ├── carousel.js     the hero: slides, the rolling index, the mobile title
        ├── menu.js         the mobile overlay: open, close, focus trap
        ├── forms.js        the mailing list, the view toggle, Load More
        └── cart.js         the basket: localStorage, the badge, the lines
```

`app.js` was split into the four files above. The split happened when the
cart module arrived and the file actually needed to grow, which is what the
plan said would decide it.

---

## 2. Pages and components

### 2.1 The page inventory

| Page | File | Stage | What it must become |
|---|---|---|---|
| Home | `index.html` | done | Five slides, per-slide accents, overlay gradient, 9-item rolling index |
| Web shop | `shop.html` | done | The live storefront: a category rail and a product grid |
| Shops | `shops.html` | done | One box for the Nowpaps warehouse, the single offline store, in the shape of the home hero |
| Advice | `advice.html` | done | Landscape cards, responsive heading, 40+ articles |
| Cart | `cart.html` | done | Real lines, a real total, a real empty state |

### 2.2 The component inventory

Every component, where it lives in CSS, and how it behaves at each width.

#### Header pill — `layout.css`

| Element | Desktop (>= 768px) | Mobile (<= 767px) |
|---|---|---|
| Container | fixed, top 0, centred, `padding-top: 20px`, `z-index: 220` | same |
| Pill | black, 60px tall, fully rounded, `overflow: hidden` | same |
| Logo | 88 x 20px wordmark, `padding: 0 10px 0 20px` | same |
| Nav | 4 links: Web Shop, Shops, Advice, Cart | hidden |
| MENU button | hidden | shown, opens the overlay |

Hover turns a link `#9A9A9A` over 150ms. Focus shows a 2px outline at 2px
offset. The live site lays the nav out with `padding: 0 10px` on every link
and `20px` on the last one.

**State:** the pill measures 398.3 x 60px at 1440px and every nav item sits
at the live site's x. The MENU button stacks three labels in one grid cell,
two of them hidden, so the word crossfades between Menu and Close without
the pill changing width.

#### Hero — `pages.css`

| Element | Desktop | Mobile |
|---|---|---|
| Stage | `100dvh`, media inset 10px, radius 16px, `overflow: hidden` | `100dvh`, no inset, no radius |
| Slide | absolute, `opacity` crossfade 250ms | same |
| Overlay gradient | horizontal, `--overlay-color` at 50% / 25% / 0 / 0 / 40% | vertical, bottom 240px, 40% / 30% / 0 |
| Lookbook index | 9 titles, left 18px, vertically centred | hidden |
| CTA | right 18px, vertically centred | in the bottom bar |
| Title | hidden | bottom bar, 24px, max 2 lines |

**State:** five slides in the live order, each carrying its own
`--color-button-bg`, `--color-button-text` and `--overlay-color`. The script
copies the active slide's three values onto the hero, so the button, the
index and the scrim all follow. The ken-burns is gone.

#### Lookbook index — `pages.css`

A column of the five slide titles, repeated around a centre so the active
one is legible and the rest fade with distance. The live site runs nine
entries with a **non-uniform** spacing curve: the gaps grow towards the
centre (11.53, 16.10, 21.42, 27.50px) and the opacity ramp is
`0 / 0.037 / 0.171 / 0.4705 / 1` mirrored.

**State:** one list of nine entries, positioned from the live site's own
offset table. The nine entries land on the live site's y to the pixel, and
the opacity ramp is the live site's ramp.

#### CTA — `components.css`

`padding: 15px`, uppercase 16px bold, fill and text colour from the active
slide, a 50% white wash on hover over 500ms.

**State:** bound to `--color-button-bg` and `--color-button-text`, which the
hero carries per slide. All five pairings pass AA.

#### Footer — `layout.css`

| Element | Desktop | Mobile |
|---|---|---|
| Padding | `80px 0 20px` | same |
| Columns | 6 at `lg`, 3 at `md`, 2 at `sm` and below | 2 |
| Column gap | 20px | 20px |
| Heading | 10px bold uppercase, 20px below | same |
| Link list | 16px bold uppercase, 10px apart, hover `#7D7D7D` | same |
| Sixth cell | the animated 3D triferg, right aligned, 160 x 118 | 128 x 94 |

**State:** the column steps and the live hover colour are in place.

#### Mailing list form — `components.css`

A 41.5px `#E4E4E4` field, a custom checkbox with a drawn tick, a 12px
consent label in `#3B3B3B`, and a `GET UPDATES` button that stays
`#9A9A9A` until the form is valid.

**State:** the box is the live site's own: a 24px square with `appearance:
none`, turning black under the pointer or when it is ticked, with the
`20 6 9 17 4 12` tick drawn beside it. It toggles with Space.

#### Grid cards — `components.css` + `pages.css`

| Element | Desktop | Mobile |
|---|---|---|
| Shops grid | 2 columns, `repeat(2, 1fr)`, gap 10px, padding 10px | 1 column |
| Shop card | 705 x 504px, ratio 7:5 | 370 x 264px |
| Advice grid | 3 columns, gap 10px, padding 10px | 1 column |
| Advice card | 466.7 x 316.5px, the cover's own ratio | 370 x 251px |
| Card name | 24px bold uppercase white, 20px from the left and the bottom | same |

**State:** the tracks are fractional, the advice covers keep their own
proportions so the page is a masonry, and every card is a link to a real
page on the live site.

#### Grid / List toggle — `components.css`

The live site renders it as a button pill, 93.5 x 41.4px, with the active
option in black and the inactive one muted.

**State:** restyled to the live button, with the live's own
`0 5px 10px rgba(0,0,0,.1)` shadow. The behaviour is unchanged.

#### Menu overlay — `layout.css`

A frosted panel over the page, opened by MENU, closed by CLOSE, a click
outside, or Escape. Focus is trapped while it is open and returns to the
MENU button on close.

**State:** the live menu structure, with the categories on the live's
25.16px pitch.

#### Storefront — `pages.css`

| Element | Desktop | Mobile |
|---|---|---|
| The rail | 18 categories, sticky, white, 24px padding at `md` | scrolls sideways |
| The grid | twelve tracks, the product spans two of them from `lg` | spans six, so two to a row |
| The card | 225 x 225, square crop | same |
| The name | over the photograph, under the pointer | under the photograph |
| The price | 12px, over the photograph | under the name |
| ADD TO CART | over the photograph, under the pointer | always visible |

#### Basket — `pages.css` + `cart.js`

A 320px wide field list, one row per line with a 96px thumbnail, a total
underneath, and a REMOVE control on every row. The empty state is the live
site's, with the same muted line and the same Continue Shopping button.

---

## 3. Design token map

Every token below is traceable to a source. The three sources are:

- **LIVE** — the Tailwind v4 `@theme` block in the live `app-*.css`, or a
  computed style read from the running page
- **FIGCRAFT** — a node in `palace-skateboards-replica.figcraft`, read with
  `figcraft-cli run` and `node.get`
- **REPLICA** — the current build

### 3.1 Colour

| Token | Value | LIVE | FIGCRAFT | Note |
|---|---|---|---|---|
| `--color-white` | `#ffffff` | `@theme` | frame fill | |
| `--color-black` | `#000000` | `@theme` | header pill fill | |
| `--color-grey-050` | `#f5f5f5` | `@theme` | | the live card placeholder |
| `--color-grey-100` | `#e4e4e4` | `@theme` | email field fill | |
| `--color-grey-250` | `#c4c4c4` | `@theme` | | the "Advice" heading |
| `--color-grey-400` | `#9a9a9a` | `@theme` | "Get updates" text | |
| `--color-grey-500` | `#7d7d7d` | `@theme` | | the live footer hover |
| `--color-grey-600` | `#656565` | `@theme` | copyright text | |
| `--color-grey-750` | `#3b3b3b` | `@theme` | email and consent text | |
| `--color-grey-900` | `#1b1b1b` | `@theme` | | |
| `--color-grey-950` | `#101010` | `@theme` | | the web shop background |
| `--color-brown` | `#854d3e` | `@theme` | lookbook title fill | the brand colour |
| `--color-orange` | `#ffb400` | `@theme` | | |
| `--color-manor-place` | `#b5ff00` | `@theme` | | |
| `--color-text-grey` | `#d1d5db` | `@theme` | | |
| `--color-brand-hover` | `#6f3f33` | | | the CTA hover fill |
| `--color-link-hover` | `#7d7d7d` | | | the live footer hover, PRD #13 |
| `--color-button-bg` | `#854d3e` | per slide | | the CTA fill |
| `--color-button-text` | `#ffffff` | per slide | | the CTA text |
| `--overlay-color` | `228 228 228` | per slide | | RGB triplet |

**The five slide accents**, read off the live site on 2026-11-29. Each one
lives inline on its slide, exactly as the live site sets it:

| Slide | `--color-button-bg` | `--color-button-text` | `--overlay-color` | Button |
|---|---|---|---|---|
| BEIJING SHOP | `#FEEE5A` | `#000000` | `0 0 0` | VIEW SHOP |
| HOLIDAY 2026 RANGE | `#854D3E` | `#FFFFFF` | `228 228 228` | VIEW RANGE |
| HOLIDAY 2026 LOOKBOOK | `#B47C57` | `#FFFFFF` | `228 228 228` | VIEW LOOKBOOK |
| PALACE BAPE | `#FFFF66` | `#000000` | `0 0 0` | VIEW |
| LONDON SHOP | `#1517F9` | `#FFFFFF` | `228 228 228` | VIEW SHOP |

All five pairings pass AA: 17.59, 6.71, 5.96, 19.75 and 8.33 to one.

### 3.2 Typography

The live scale, from the `@theme` block. Every step but `4xl` has
line-height equal to font-size.

| Token | Size / line-height | Live class | Used for |
|---|---|---|---|
| `--text-xs` | 10 / 10 | `text-xs` | footer column headings, copyright |
| `--text-sm` | 12 / 12 | `text-sm` | consent label, Get updates, Load More |
| `--text-base` | 16 / 16 | `text-base` | nav, footer links, CTA, filter labels |
| `--text-md` | 24 / 24 | `text-md` | lookbook index, card names, mobile title |
| `--text-lg` | 32 / 32 | `text-lg` | the "Advice" heading at `sm` |
| `--text-xl` | 45 / 45 | `text-xl` | the "Advice" heading at `md` |

Families:

| Token | Value | Source |
|---|---|---|
| `--font-sans` | `"Neue Helvetica W01", "Helvetica Neue", Helvetica, Arial, sans-serif` | LIVE `@theme`, confirmed by the FigCraft font report, which found this is the only family in the canvas |
| `--font-condensed` | `"Helvetica Neue LT Std Condensed", "Neue Helvetica W01", sans-serif` | LIVE `@theme` |

Weights: 500 regular, 700 bold. The live site serves no other weight.

**The capsize metrics.** The live site trims every uppercase label with a
`capsize` utility that reads the font's own metrics:

```css
--ascent-scale:     .954;
--descent-scale:    .253;
--cap-height-scale: .714;
--line-gap-scale:   0;
--line-height-scale: 1.207;
```

These live in the live `.font-sans` utility. They are transcribed into
`tokens.css` and the utility itself into `base.css`. The FigCraft canvas
does not use it (`leadingTrim` is unset on every text node there), so this
is a live-CSS-only detail.

**The trim is now on.** The utility works out its own offset, because the
live formula divides the font size back out again and what is left is a
ratio: at 45px it takes 12.9px off the line box, which is why the `ADVICE`
heading measures 48.1px tall rather than 61px, the same as the live.

**The live site uses only Neue Helvetica W01 on these five pages.** The
condensed face was checked on the advice, shop and shops pages and appears
nowhere, so `--font-condensed` stays unused. PRD #28 stays open.

**`text-rendering: geometricprecision`.** The live site lays its type out
with fractional advances instead of rounding every glyph to a whole pixel.
It is the reason its `CART` measures 33.78px where the default rendering
gives 35px, and it carries through every label in the build. It is set on
the body in `base.css`.

### 3.3 Spacing, radius, layout

| Token | Value | Source | Note |
|---|---|---|---|
| `--space-1` | 4px | the live 4px base unit | |
| `--space-2` | 8px | | |
| `--space-2-5` | 10px | the live `p-2.5` / `gap-2.5` slot | the grid gap |
| `--space-3` | 12px | | |
| `--space-4` | 16px | | |
| `--space-5` | 20px | | the page gutter |
| `--space-6` | 24px | | |
| `--space-10` | 40px | | the footer row gap |
| `--space-20` | 80px | | the footer top padding |
| `--gutter` | 20px | the live `px-5` | |
| `--grid-gap` | 10px | the live `gap-2.5` | |
| `--radius-pill` | 9999px | the live `rounded-full` | the header pill |
| `--radius-overlay` | 30px | | the menu panel |
| `--radius-hero` | 16px | LIVE | the live `rounded-2xl`, PRD #14 |
| `--header-height` | 60px | LIVE + FIGCRAFT | |
| `--header-padding` | 20px | LIVE | |
| `--header-spacer` | 80px | LIVE | the offset before the advice heading |

### 3.4 Breakpoints

The live site's own media queries, read off its stylesheet:
`sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.

The replica writes them as `(width <= 767px)` for mobile overrides and
`(width >= 768px)` for the desktop ones, which is the same semantics as the
`max-width: 767px` the old stylesheet used, in the modern range syntax the
live site itself uses.

### 3.5 Motion

| Motion | Duration | Easing | Source |
|---|---|---|---|
| Hero slide crossfade | 250ms | `cubic-bezier(.4,0,.2,1)` | LIVE |
| Slide dwell | 6000ms fixed | | REPLICA, the live varies 3 to 17s |
| Lookbook index roll | with the crossfade | LIVE easing | LIVE |
| Link hover | 150ms | `cubic-bezier(.4,0,.2,1)` | LIVE |
| CTA white wash | 500ms | ease | LIVE |
| Menu overlay | 250ms dissolve | LIVE | |
| Grid reveal | 600ms, from a 15px blur | LIVE | |
| Product caption | 250ms fade over the photograph | LIVE | |

The ken-burns and the card hover zoom are gone, PRD #21.

---

## 4. What you have to supply

Nothing. Everything the build needs is in the folder.

### 4.1 Fonts — `assets/fonts/`

| File | Weight | Status |
|---|---|---|
| `NeueHelveticaW01-Regular.woff2` | 500 | in place, pulled from the live site's own stylesheet |
| `NeueHelveticaW01-Bold.woff2` | 700 | in place, pulled from the live site's own stylesheet |
| `HelveticaNeueLTStd-Condensed.woff2` | 500 | in place, pulled from the live site's own stylesheet |

The `.ttf` files are still there as a fallback. The woff2 comes first in
each `src` list because it is what the live site renders with.

**One warning, in `assets/fonts/README.md`:** the capsize trim uses the
font's own metrics. Swap the font and those five numbers have to be
recomputed, or every uppercase heading on the site will sit at the wrong
height.

### 4.2 Images — `assets/images/`

| What | Have | Need | PRD |
|---|---|---|---|
| Hero slides | 5 desktop crops + 5 mobile crops | nothing | #9 |
| Store photographs | 18 | nothing | #22 |
| Article covers | 42 | nothing | #23 |
| Product shots | 90 | nothing | #4 |
| Wordmark | 88 x 20px | the live wordmark | #20 |
| Triferg mark | 160 x 118px, animated GIF | the live triferg, not the triangle | #27 |

The full manifest with every file, its size and where it came from is in
`assets/images/README.md`.

**What is deliberately not here:** responsive `srcset` variants. The live
site negotiates format and size through DatoCMS and Shopify. This build has
no image pipeline, so it serves one file per slot.

---

## 5. Phase plan (aligned with PRD §10)

| Phase | Scope | Status |
|---|---|---|
| 0 | `git init`, commit the current state | **done**, first commit 2026-12-07. The repository is at https://github.com/whoskale12/Nowpaps and `main` is pushed |
| 1 | Token layer: rewrite `:root` with PRD §5.1, add `.capsize`, rewrite breakpoints as `min-width`. Update every consumer of renamed greys. No layout change. | **done** |
| 2 | Header pill (PRD §7.1): add CART, swap logo to live SVG at 88×20px, fix mobile MENU pill so it does not resize. | **done** |
| 3 | Hero (PRD §7.2, §7.3, §7.4, §7.5, §8.1): five slides, per-slide accents, overlay gradient, 9-item lookbook list with offset table, live CTA labels, 16px radius. | **done** |
| 4 | Footer (PRD §7.6, §7.7, §7.8, §8.6): six columns, hover colour `#7D7D7D`, custom checkbox, sixth cell triferg mark. | **done** |
| 5 | List pages (PRD §8.2, §8.3): fractional grids, advice aspect-ratio, responsive heading, header spacer, cards as links, blur-in reveal, toggle restyle. | **done** |
| 6 | Storefront & cart (PRD §8.4, §8.5): filter rail, product grid, localStorage cart, header badge, empty state. | **done** |
| 7 | Removal pass: delete ken-burns keyframe, card hover zoom, stale menu copy, password-page styles. No dead selectors. | **done** |
| 8 | Verify (PRD §13): screenshot compare 1440×1000 & 390×844, 16-item click-through, contrast check, reduced motion test. | **done** |

### Acceptance criteria per phase

| Phase | Done when |
|---|---|
| 0 | `git log --oneline` shows at least one commit; working tree clean |
| 1 | Every token in PRD §5.1 exists in `:root`; `.capsize` is in the stylesheet; no `max-width: 767px` remains; the page still renders |
| 2 | The pill matches the live measurements (398.3 × 60 at 1440px); CART is present and goes to `cart.html`; the logo is 88 × 20 |
| 3 | 5 slides; the accent colour changes with the slide; the lookbook list has 9 items with the measured opacities and offsets; the CTA reads "VIEW SHOP" on a shop slide; the 16px radius is there |
| 4 | 6 columns at `lg`, 3 at `md`, 2 at `sm` and below; the consent checkbox is custom and keyboard operable; the GET UPDATES button is disabled until consent is ticked |
| 5 | The advice cards are 467 × 317px at 1440px; the shops cards are 705 × 504px; every card is a link; the grid and list views both work |
| 6 | ADD TO CART adds a line, the cart badge updates, `/cart` shows the lines and the total, and removing a line works; the empty state is real |
| 7 | No selector in the stylesheet matches nothing; `grep -n "ken-burns\|password" assets/css/*.css` returns nothing |
| 8 | PRD §13 is complete and its report is attached |

### Phase 1, what actually changed

- `assets/img/` became `assets/images/`, and all 29 references moved with it.
- `assets/css/style.css`, 623 lines and one monolith, became five files:
  `tokens.css`, `base.css`, `layout.css`, `components.css`, `pages.css`.
- The dead `.page` class was deleted. It was the only selector in the old
  stylesheet that matched nothing.
- Every raw pixel value was replaced with a token, so there is now one
  place to change a value.
- The `capsize` utility and the type scale were added to `base.css`,
  ready for Phase 3 to switch on.
- A favicon link was added to all four pages, which removed the only
  console error in the build.

**Proof that nothing moved:** the shops, advice and web shop pages render
**byte-identical** screenshots before and after the refactor, and the home
page does too, at both 1440×1000 and 390×844.

### Phase 2, what actually changed

**Header.** The pill now measures **398.3 × 60px at a 1440px viewport**,
the same as the live site, and every nav item sits at the same x as the
live one:

| | Live | Replica |
|---|---|---|
| Pill | x 520.8, 398.3 × 60 | x 520.9, 398.3 × 60 |
| Wordmark | x 540.8, 88 × 20 | x 540.8, 88 × 20 |
| Web Shop | x 638.8, 87 | x 638.8, 87 |
| Shops | x 725.8, 62.7 | x 725.8, 62.7 |
| Advice | x 788.6, 66.8 | x 788.6, 66.8 |
| Cart | x 855.4, 63.8 | x 855.4, 63.8 |

Two things had to change to get there: the wordmark went from 82.7 × 18.8
to the live 88 × 20, and a leftover 12.6px right margin on the logo had to
go while the last nav item gained the live's wider right padding.

**Navigation.** The CART item was added to all five pages, and
`cart.html` was created with the live empty state: a muted line reading
"Your cart is currently empty." above a Continue Shopping button, centred
below an 80px header spacer.

**Menu overlay.** The stale "Re-opens on Friday November 27th" statement is
gone. The panel now matches the live structure: a scrolling upper section
with the CLOSE button and the 19 shop categories at 24px, a lower row with
the page links and a white CART button, and the card strip along the
bottom. The header pill slides up and out of the way while the menu is
open, exactly as the live site does.

**Dead links.** The footer's seven Boring Stuff links pointed at
`/boring/...` paths that do not exist in a static build. They now point
at the live site.

**One bug caught and fixed.** The wordmark SVG was switched to
`fill="currentColor"` to match the live markup, which made it invisible:
an SVG loaded through `<img>` is an isolated document, so `currentColor`
resolves against the SVG's own colour and not the link's. The root
element now carries an explicit `color="#ffffff"`.

> **Note:** Footer responsive columns, hover colour, and triferg mark sizing
> (previously listed here as "Fase 2") are moved to **Phase 4** to match
> PRD sequencing. They remain implemented and verified.

### Phases 3 to 8, what actually changed

Fase 3 was taken as one piece: the hero, the two grids, the checkbox, the
storefront and the cart. The delivery gate report for it is in
`anti-slop/audit-002-2026-11-29.md`.

**The hero.** Five slides in the live order, each carrying its own accent
inline, exactly as the live site sets it. The script copies the active
slide's three custom properties onto the hero, so the button, the index
and the scrim all follow the slide. The scrim is the live's own gradient,
horizontal on a desktop screen and along the bottom on a phone.

**The lookbook index.** Nine entries on the live's own offset table. The
nine land on the live site's y to the pixel: 411.44, 422.98, 439.07, 460.5,
488, 515.5, 536.93, 553.02 and 564.56.

**The trim.** `capsize` is on every uppercase label. The utility now works
out its own offset, because the live formula divides the font size back
out again and what is left is a ratio.

**The type.** The live's woff2 files replaced the ttf as the first source,
and `text-rendering: geometricprecision` went on the body. Together those
took the header pill from 399px wide to the live's 398.3, and every nav
item onto the live's number: 87, 62.72, 66.81 and 63.78.

**The grids.** 42 article covers, each keeping its own proportions so the
page is a masonry, fading in from the live's 15px blur, with a working Grid
and List switch. The shops grid is gone: the brand has one offline store,
so that page is a single box in the shape of the home hero.

**The checkbox.** The live's own: a 24px square with `appearance: none`,
turning black under the pointer or when it is ticked, with the
`20 6 9 17 4 12` tick drawn beside it. It toggles with Space.

**The storefront.** The live's 18 category rail and a grid of 90 products
on twelve tracks, the product spanning two of them from `lg` up. The name
and the price sit over the photograph under the pointer, and the size
matches the live's 225 x 225 crop.

**The basket.** `ADD TO CART` adds a line, the count next to `CART` goes
up, the cart page lists the lines with a total, and `REMOVE` takes one
out. The empty state is the live site's. The cart page says plainly that
there is no checkout and no payment.

**The removal pass.** The ken-burns, the card hover zoom, the stale menu
copy and the password page are all gone. Every selector left in the
stylesheet matches something.

**Two bugs found along the way.** The hero stopped advancing whenever the
pointer rested over it, which is most of the time; the live hero advances
with the pointer on it, and now so does this one. And the body carried the
same `data-menu-open` attribute as the MENU button, which made a query
for the button find the body first.

---

## 6. Open decisions

All five are answered. The answers are recorded here because they are
decisions, not accidents.

| Question | Answer |
|---|---|
| **The Beijing slide.** A local loop, a still frame, or four slides? | A still. The live site shows the Beijing slide as a photograph and the BAPE slide as a video, so the replica holds the DatoCMS photograph for Beijing and the Mux poster frame for BAPE. |
| **The cart.** A working `localStorage` cart, or a static product grid? | A working `localStorage` cart. Option A, as PRD §8.4 recommended. After the rebrand the key is `nowpaps-cart`. |
| **The header logo.** Static, or with the slow 3D orbit? | Static at 88 × 20px, option D-3a. The rotation is the only looping motion the live site allows, and it is not worth a WebGL layer in a static build. PRD #20 stays open. |
| **The footer mark.** A traced SVG triferg, the existing triangle, or an animated GIF? | An animated GIF of the 3D triferg, option D-4c, in the live's slot and position. PRD #27 stays open for a live canvas. |
| **The article and store imagery.** Pulled from the live, or local placeholders? | Pulled from the live. 160 files. After the rebrand they are labelled placeholders, because no Nowpaps photography was reachable, and the originals are archived. |
| **The brand.** Which name does the site carry? | NOWPAPS. The wordmark is drawn as real paths in Neue Helvetica W01 Bold so the header pill keeps its exact size, and every link points at the Nowpaps accounts. The link map is in `migrationplan.md`. |
