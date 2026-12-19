# NOWPAPS — web replica

A static rebuild of [palaceskateboards.com](https://palaceskateboards.com) (homepage, web
shop, shops, advice, cart), rebranded to **NOWPAPS**, as plain HTML + CSS + vanilla JS.
No framework, no build step, no dependencies.

The reference site is still PALACE, so the copy on the pages, the measurements and the
photographs come from there. Only the brand is different: every wordmark, title and
label now reads NOWPAPS, and the links still point at the live site it was built from.

The design source of truth is the FigCraft file
`../palace-skateboards-replica.figcraft`; every measurement here comes from the live site.

## Run it

```bash
cd ~/Documents/palace-web
python3 -m http.server 8000
# → http://localhost:8000
```

In VS Code: install **Live Server** (Microsoft), right click `index.html` → *Open with Live Server*.

Opening `index.html` directly with `file://` also works, except the fonts may be blocked by the
browser's `file://` CORS rules, so a server is recommended.

## Pages

| File | Page | What it is |
|---|---|---|
| `index.html` | Homepage | Five-slide hero, rolling lookbook index, per-slide accents, footer |
| `shop.html` | Web Shop | The live storefront: a category rail and a grid of 90 products |
| `shops.html` | Shops | One box for the single offline store, the Nowpaps warehouse in Cibitung, in the shape of the home hero |
| `advice.html` | Advice | 42 article covers in a three column masonry + Load More + Grid/List toggle |
| `cart.html` | Cart | The empty state, and the basket once something is in it |

## Folder

```
palace-web/
├── index.html  shop.html  shops.html  advice.html  cart.html
├── PRD.md                 the fidelity spec: 30 numbered gaps, 8 phases
├── PLAN.md                project architecture: structure, components, token map, asset manifest
├── reference/             live vs replica screenshots, used for the visual check
├── anti-slop/             the delivery gate report for each phase
└── assets/
    ├── css/
    │   ├── tokens.css     the design system: colour, type, spacing, radius, motion
    │   ├── base.css       @font-face, reset, element defaults, the capsize utility
    │   ├── layout.css     the page shell: header pill, footer, menu overlay
    │   ├── components.css the reusable pieces: CTA, form controls, cards, toggle
    │   └── pages.css      per page layout: hero, shops grid, advice grid, web shop, cart
    ├── js/
    │   ├── carousel.js    the hero: slides, the rolling index, the mobile title
    │   ├── menu.js        the mobile overlay: open, close, focus trap
    │   ├── forms.js       the mailing list, the view toggle, Load More
    │   └── cart.js        the basket: localStorage, the badge, the lines
    ├── fonts/             Neue Helvetica W01 (Regular/Bold) + Helvetica Neue LT Std Condensed
    └── images/            160 photographs pulled from the live site, plus the two brand marks
```

## Design tokens

| Token | Value | Source |
|---|---|---|
| Brand brown | `#854D3E` | live CSS |
| Per-slide accents | `#FEEE5A` `#854D3E` `#B47C57` `#FFFF66` `#1517F9` | live, per slide |
| Scrim colours | `228 228 228` / `0 0 0` | live, per slide |
| Page dark | `#101010` | live CSS |
| Input grey | `#E4E4E4` / `#3B3B3B` | live CSS |
| Inactive text | `#9A9A9A` | live CSS |
| Footer copy | `#656565` | live CSS |
| Advice title | `#C4C4C4` | live CSS |
| Sans | Neue Helvetica W01 500 / 700 | the site's own webfont, as woff2 |
| Display | Helvetica Neue LT Std Condensed | the site's own webfont |
| Hero radius | 16px | live CSS |

Two settings matter more than they look:

- **`text-rendering: geometricprecision`** on the body. The live site lays its type out with
  fractional advances instead of rounding every glyph to a whole pixel. It is the reason its
  `CART` measures 33.78px where the default rendering gives 35px, and it carries through every
  label in the build.
- **`capsize`**, the optical trim the live site puts on every uppercase label. It takes 6.9px off
  a 24px line box, which is why the `ADVICE` heading measures 48.1px tall rather than 61px.

## Motion (measured from the live site, not estimated)

| Motion | Trigger | Duration | Easing |
|---|---|---|---|
| Hero slide crossfade | auto, every 6 s | 250 ms | `cubic-bezier(.4,0,.2,1)` |
| Lookbook index roll | with the slide | 250 ms | the index repaints on the same curve |
| Menu overlay open/close | click MENU / CLOSE, `Esc` | 250 ms | dissolve |
| Link hover | hover | 150 ms | `cubic-bezier(.4,0,.2,1)` |
| CTA hover overlay | hover | 500 ms | ease-out |
| Grid reveal | on load | 600 ms | fade up from a 15px blur |
| Product name and price | hover or focus | 250 ms | fade in over the photograph |

The carousel runs five slides in the live order: BEIJING SHOP, HOLIDAY 2026 RANGE, HOLIDAY 2026
LOOKBOOK, NOWPAPS BAPE, LONDON SHOP. Each one carries its own accent, so the button is yellow on
the Beijing slide and brown on the range slide, and the lookbook index scrolls with it on the
live's own non-uniform curve. Arrow keys move the carousel, matching the live site's hidden
prev and next buttons.

## Interactive states

* **Mailing list form** — disabled until the privacy box is ticked, rejects an invalid address,
  then shows *Sending* → *You are on the list*. There is no backend in this build, so the request
  is simulated.
* **Basket** — `ADD TO CART` on the storefront adds a line, the count next to `CART` in the header
  goes up, the cart page lists the lines with a total, and `REMOVE` takes one out. There is no
  checkout and no payment, and the cart page says so.
* **Grid / List toggle** — real view switch on the advice page. The shops page has one box, so it has no switch.
* **Load More** — the advice page shows 25 of its 42 covers and adds the rest; the storefront
  shows 30 of its 90 products and adds the rest a page at a time, which is the live site's own
  page size.
* **Every link** points at a real route on the reference site, so the nav and the lookbook index are not dead ends.

## Known deviations from the live site

1. The carousel dwell is a fixed 6 s; the live site varies between roughly 3 and 17 s.
2. The advice page is a CSS masonry of 42 covers; the live site lazy-loads more than that and
   balances its columns by its own algorithm, so the two put different articles in different
   columns.
3. The storefront shows 30 products and pages the rest in with a button; the live site fetches
   more as the page is scrolled.
4. The BAPE slide is a still frame of the live video, and the Beijing slide is a photograph. The
   live site shows the Beijing slide as a still and the BAPE slide as a video.
5. The `ADD TO CART` button is always visible on a phone. The live site's quick add only appears
   under the pointer, which no phone has.
6. The header shows a count next to `CART` when the basket is not empty. The live site shows the
   word on its own. The count is hidden while the basket is empty, so the header pill measures the
   same as the live one until something is added.
7. The footer's link lists keep the source's 21.4 px pitch, so their tap areas are 31 px rather
   than the 44 px guideline. Buttons, form fields and the checkbox do meet it.
8. The `ADVICE` heading keeps the source's `#C4C4C4`, the disabled `GET UPDATES` label keeps its
   `#9A9A9A` on `#E4E4E4`, the footer hover keeps its `#7D7D7D`, the `CONTINUE SHOPPING` button
   keeps its white on `#9A9A9A`, and the inactive label on the Grid/List toggle keeps its
   `#9A9A9A` on white. All five are below WCAG AA. They are the live site's own values and are
   recorded as deviations in PRD section 12.
9. The live site's header wordmark rotates slowly in 3D and its footer mark is a three.js
   canvas. The replica holds the wordmark still and uses a static mark.

## The basket

The basket is a demonstration. The lines are real, the total is real, the count in the header is
real, and the cart page says plainly that there is no checkout and no payment. Nothing is sent
anywhere: the lines live in `localStorage` under `nowpaps-cart`.

## The rebrand

The site was rebranded from PALACE to NOWPAPS on 2026-11-29. `migrationplan.md` is the record of
the migration and `RULES.md` is the rule set it ran under.

**What changed**

| | |
|---|---|
| The wordmark | `assets/images/logo/logo-nowpaps-wordmark.svg`: NOWPAPS in Neue Helvetica W01 Bold, converted to real paths, so the file carries no font of its own and renders the same everywhere |
| The page titles | `NOWPAPS`, `SHOPS \| NOWPAPS`, `ADVICE \| NOWPAPS`, `WEB SHOP \| NOWPAPS`, `CART \| NOWPAPS` |
| The copyright | `© Nowpaps Limited 2026` |
| The copy | The hero slide `PALACE BAPE`, the menu overlay card, and every advice and product name that carries the brand |
| The links | Every link points at one of the three Nowpaps accounts. The store and the products go to the store, the advice and the lookbooks go to the studio, delivery and the legal pages go to the warehouse |
| The file names | `<type>-nowpaps-<subject>[-<variant>].jpg`, in a folder per catalog: `hero/ shop/ advice/ lookbook/<edition>/ product/ logo/` |
| The storage key | The basket moved from `palace-cart` to `nowpaps-cart`, so a basket saved before the rebrand does not reappear |

**What did not change**

The fonts, the `@font-face` rules, the type scale, the capsize trim, the colour tokens, the
spacing tokens, the grid, every measurement, and `assets/css/`, which was not touched at all.
The header pill still measures 398.3 x 60px at x 520.8, and every nav item sits on the same x.

**The photographs are placeholders, except five.** No Nowpaps photography was reachable:
Instagram's public profile endpoint answers 404 and no Nowpaps domain resolves. So 155 of the 160
slots hold a block in the live card grey with the slot's name on it, at the same pixel size and the
same aspect ratio as the photograph it replaces. The other five are real photographs: the warehouse
on the shops page, and the holiday range and lookbook slides on the home page. The originals are
archived in `assets/images/<type>/originals/`. Dropping a real photograph in is a file rename: same
folder, same name, same aspect ratio.

**The wordmark geometry.** The reference wordmark fills an 88 x 20 box with its caps, so the
replacement has to fill the same box or the header pill changes size. NOWPAPS is seven characters
where PALACE was six, so it is set 40 units tighter and scaled to the same 88px width. That puts
the cap height at 16.70px against the reference's 19.38px, because the same box has to hold one
more letter.

**The `?ref=` on the cards.** A product card used to point at one product and an article card at
one article. Nowpaps has no equivalent pages, so they all point at the store or the studio, and
the old identifier is kept as a query parameter so the card still says which item it was.


# Nowpaps

## MCP context streaming gateway

This static site does not currently contain an agent/LLM runtime. `server.py` provides a separate,
stdlib-only Python backend gateway that negotiates MCP over **Streamable HTTP** and exposes incremental
resource content to any future agent or browser consumer via Server-Sent Events (SSE). MCP credentials
must stay in this backend environment; do not place them in client-side JavaScript.

Configure the endpoint (copy `.env.example` values into your shell/environment; Python stdlib does not
load `.env` files automatically):

```bash
export MCP_SERVER_URL="http://127.0.0.1:9000/mcp"
export MCP_API_KEY=""                 # optional Bearer token
export MCP_TIMEOUT_SECONDS=15
export HOST=127.0.0.1 PORT=8000
python3 server.py
```

Endpoints:

- `GET /api/health` — gateway configuration status.
- `GET /api/mcp/capabilities` — initialize and list supported MCP tools, resources, and prompts.
- `GET /api/context/stream?uri=demo%3A%2F%2Fcontext` — SSE events: `status`, one `context` event per
  resource content item (`index`, `done`, `text`/`blob`), then `done`; failures produce `error`.

Run a local end-to-end fixture in two terminals:

```bash
python3 scripts/mcp_test_server.py
# second terminal
MCP_SERVER_URL=http://127.0.0.1:9000/mcp python3 server.py
```

Then check `http://127.0.0.1:8000/api/mcp/capabilities` and stream with:

```bash
curl -N 'http://127.0.0.1:8000/api/context/stream?uri=demo%3A%2F%2Fcontext'
```

The fixture emits two resource content items to demonstrate incremental delivery. Run automated
protocol/streaming checks with `python3 -m unittest discover -s tests -v`. The gateway uses threaded
HTTP handling, request timeouts, up to three exponential-backoff attempts for transport failures,
and JSON-RPC 2.0 request/response envelopes. A browser `EventSource` reconnects to the gateway if its
SSE connection drops; each reconnect obtains a fresh complete resource read (MCP resource subscriptions
are advertised by servers but ongoing MCP notifications are not proxied in this initial gateway).

# Nowpaps
