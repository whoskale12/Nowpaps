# Migration Plan — PALACE → NOWPAPS

Project: `~/Documents/palace-web/`
Target: static HTML + CSS + vanilla JS (no framework, no build step)
Date: 2026-11-29
Rules: `RULES.md`

> This file is the record of the migration, so it names both brands on
> purpose. It is exempt from R6.2's grep in the same way `RULES.md` is.

---

## 1. Goals

| # | Goal | Done | Status |
|---|---|---|---|
| G1 | Replace all brand text from "PALACE" / "Palace" → "NOWPAPS" / "Nowpaps" | ✅ | Done, 2026-11-29. `grep -ril palace .` returns only the five documents below |
| G2 | Replace all `palaceskateboards.com/*` links with Nowpaps URLs (`nowpaps.store` / `@nowpaps.*` IG) | ✅ | Done. 238 links repointed, see the link map in section 6 |
| G3 | Update product/advice covers & hero assets to Nowpaps photography | ⚠️ | Deferred. No Nowpaps photography is reachable, so every slot holds a labelled placeholder and the originals are archived. See section 7 |
| G4 | Keep all CSS layout, grid, tokens, and typography unchanged | ✅ | Done. `assets/css/` was not touched |
| G5 | Organise assets by edition/catalog (lookbook, product, hero, advice) | ✅ | Done. `hero/ shop/ advice/ lookbook/<edition>/ product/ logo/` |
| G6 | Update `PRD.md`, `PLAN.md`, `assets/images/README.md` to reflect Nowpaps identity | ✅ | Done |
| G7 | Verify build renders identically at 390/768/1440px without console errors | ✅ | Done, see section 5 |

## 2. Current State (scan 2026-11-29, after the migration)

### Migrated

| Item | Location |
|---|---|
| Wordmark | `assets/images/logo/logo-nowpaps-wordmark.svg`, NOWPAPS in Neue Helvetica W01 Bold, drawn as real paths |
| Footer mark | `assets/images/logo/3dnp.gif`, the animated 3D triferg with the background keyed out. `assets/images/logo/originals/3dnp.gif` keeps the file as it was delivered |
| Page titles | `index.html`, `shop.html`, `shops.html`, `advice.html`, `cart.html` |
| Hero slides | five slides, each with its own accent, scrim and button label |
| Store photographs | `assets/images/shop/`, 18 slots |
| Article covers | `assets/images/advice/` (33) and `assets/images/lookbook/<edition>/` (9) |
| Product shots | `assets/images/product/`, 90 slots |
| Every link | the Nowpaps link map, section 6 |
| The basket | `localStorage` key `nowpaps-cart` |

### Still the source brand's photography

| Area | Where |
|---|---|
| Every served photograph | 160 labelled placeholders, one per slot |
| The originals | `assets/images/<type>/originals/`, 160 files |

## 3. Asset Inventory (edition / catalog)

### Lookbook editions

| Edition | Cover | Folder |
|---|---|---|
| Spring 2023 Lookbook | `advice-nowpaps-spring-2023.jpg` | `lookbook/spring-2023/` |
| Spring 2025 Lookbook | `advice-nowpaps-spring-2025.jpg` | `lookbook/spring-2025/` |
| Summer 2026 Lookbook | `advice-nowpaps-summer-2026.jpg` | `lookbook/summer-2026/` |
| Autumn 2026 Lookbook | `advice-nowpaps-autumn-2026.jpg` | `lookbook/autumn-2026/` |
| Holiday 2026 Lookbook | `advice-nowpaps-holiday-2026.jpg` | `lookbook/holiday-2026/` |
| Holiday 2025 Lookbook | `advice-nowpaps-holiday-2025.jpg` | `lookbook/holiday-2025/` |
| Autumn 2025 Lookbook | `advice-nowpaps-autumn-2025.jpg` | `lookbook/autumn-2025/` |
| Autumn 2024 Lookbook | `advice-nowpaps-autumn-2024.jpg` | `lookbook/autumn-2024/` |
| Nowpaps C.P. Company Lookbook | `advice-nowpaps-c-p-company-ii.jpg` | `lookbook/c-p-company/` |
| Nowpaps Edition 2026 | — | `lookbook/nowpaps-edition-2026/`, to be created |

### Product edition

| Category | Files |
|---|---|
| Storefront | `product/product-nowpaps-*.jpg`, 90 slots |
| Edit 2026 | to be added |

## 4. Migration Steps

| # | Step | Status |
|---|---|---|
| 0 | Download Nowpaps assets from @nowpaps.store / @nowpaps.warehouse | **Deferred.** Instagram's public profile endpoint answers 404 and no Nowpaps domain resolves, so there was nothing to download. R3.2's placeholder applies to all 160 slots |
| 1 | Rename the remaining files to the R3.5 naming | **Done.** `<type>-nowpaps-<subject>[-<variant>].jpg`, and the originals copied to `<type>/originals/` first, R3.4 |
| 2 | Create the edition folders | **Done.** `lookbook/<edition>/` for the nine editions that exist, plus the type folders `hero/ shop/ advice/ product/ logo/` |
| 3 | Update `assets/images/README.md` | **Done.** The manifest per edition |
| 4 | Update `index.html` | **Done.** The five slides carry `data-link`, the button labels are VIEW SHOP / VIEW RANGE / VIEW LOOKBOOK / VIEW, the links go to the map |
| 5 | Update `shop.html` | **Done.** 90 products, all pointing at the store, with the old handle kept as `?ref=` |
| 6 | Update `shops.html` | **Done.** One box for the Nowpaps warehouse, the only offline store the brand has, with its Cibitung address and a `VISIT STORE` button that opens Google Maps |
| 7 | Update `advice.html` | **Done.** 42 articles, all pointing at the studio, with the old slug kept as `?ref=` |
| 8 | Update `cart.html` | **Done.** The empty state, the basket, the links |
| 9 | Update `PRD.md` | **Done.** The affected sections, the history kept, R7 |
| 10 | Update `PLAN.md` | **Done.** The phase plan and the open decisions |
| 11 | Verify | **Done.** Section 5 |

## 5. Verification Checklist

| Item | Method | Pass |
|---|---|---|
| No "PALACE" text remains in the build | `grep -ril palace . --exclude-dir=reference --exclude-dir=anti-slop` | ✅ the five documents only |
| No `palaceskateboards.com` link remains | `grep -c palaceskateboards *.html` | ✅ 0 on all five pages |
| CSS unchanged | `assets/css/` not edited | ✅ no edit since the migration started |
| Every image path resolves | a script over every `src`, `href` and `data-cart-image` | ✅ 0 missing on all five pages |
| Fonts still load | the `@font-face` rules in `base.css` | ✅ unchanged, the live site's own woff2 |
| Pages render at 390/768/1440px | Playwright at each width | ✅ no overflow, no console errors |
| Console clean | every page | ✅ 0 errors, 0 failed requests, 0 404s |
| The header pill still measures the same | a measurement against the live site | ✅ 398.3 x 60 at x 520.8, the nav items on the same x |

## 6. The Nowpaps link map

Every link that used to point at the source brand now points at one of the
three Nowpaps accounts, chosen by what the link is about.

| What the link is about | Target |
|---|---|
| The shop, the stores, the products, the categories | `https://www.instagram.com/nowpaps.store/` |
| The advice, the lookbooks, the ranges, the editorial | `https://www.instagram.com/nowpaps.studios/` |
| Delivery, returns, terms, privacy, cookies | `https://www.instagram.com/nowpaps.warehouse/` |
| The Manor Place links | `https://manorplace.com`, unchanged. It is a real place with its own site |

**The `?ref=` parameter.** A product card and an article card used to point
at one product and one article. Nowpaps has no equivalent pages, so they all
point at the store or the studio, and the old identifier is kept as a
`?ref=` query so the card still says which item it was:
`https://www.instagram.com/nowpaps.store/?ref=o89802yci3ib`.

**The categories.** The 19 categories have no Nowpaps equivalent page. They
point at the store, which is the closest real destination, rather than at
`#`. If the owner would rather they were removed, that is one block in
`forms.js` and two lists in the HTML.

## 7. Remaining Work (Open)

| Item | Priority | Notes |
|---|---|---|
| Real Nowpaps photography for 160 slots | P0 | every served file is a labelled placeholder. Dropping a real photograph in is a file rename: same folder, same name, same aspect ratio |
| The Nowpaps Edition 2026 collection | P2 | `lookbook/nowpaps-edition-2026/` is not created yet. There is no photograph for it, and R3.1 says do not fabricate one |
| The footer mark | P2 | the footer now plays the 3D triferg GIF. PRD finding #27 stays open for a live three.js canvas, which can honour `prefers-reduced-motion` |
| Version control | P0 | **Done**, 2026-12-07. The repository is at https://github.com/whoskale12/Nowpaps, branch `main`, everything pushed |

### Open Questions for Owner

1. **The 19 categories.** They all point at the store now. Keep them, or remove them and let the rail go? Removing them is the stricter reading of R4.4.
2. **The `?ref=` parameter.** It keeps the old identifier on every product and article card. Drop it, and the cards all point at one plain URL?
3. **The placeholder label.** R3.2 writes the label as `[NOWPAPS — <slot>]`, with an em dash, and R2.4 bans em dashes in copy. The label follows R3.2 because it is the exact format the rule prescribes, but the two rules disagree and only the owner can settle that.
4. **One dead reference in the CSS.** `assets/css/layout.css` still points the menu card's thumbnail at `../images/hero-range-desktop.jpg`, which the migration moved. R1.1 forbids editing the CSS, so the thumbnail's background is set inline in the HTML instead, and the stale URL is never fetched. There is no 404 and the console is clean, but the rule in the stylesheet points at a file that no longer exists. One line in `layout.css` fixes it, if R1.1 is relaxed for a reference update.

## 8. Deliverables

| File | Status |
|---|---|
| `migrationplan.md` | ✅ this file |
| `RULES.md` | ✅ the rules this pass ran under |
| `assets/images/README.md` | ✅ the manifest per edition |
| `assets/images/` | ✅ 160 placeholders served, 160 originals archived |
| `PRD.md` | ✅ the affected sections patched, the history kept |
| `PLAN.md` | ✅ the phase plan and the open decisions updated |
| `README.md` | ✅ the front door, now branded |
| `assets/css/` | ✅ untouched |
