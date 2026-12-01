# RULES.md — NOWPAPS migration rules

Binding rules for the PALACE → NOWPAPS rebrand. Short, imperative, each with
the reason it exists. When a rule and a convenience disagree, the rule wins.

---

## 0. Scope

- **R0.1** The repo folder stays `~/Documents/palace-web/`. Do not rename it.
  Reason: 160+ asset paths, `migrationplan.md`, and the reference set all point at
  this path.
- **R0.2** Static HTML + CSS + vanilla JS only. No React, no Tailwind, no bundler,
  no package manager, no dependency.
  Reason: the build has no build step, and adding one breaks the whole premise.
- **R0.3** The PALACE reference material (`reference/`, `PRD.md` measurement
  sections) stays. It is the geometry source. Rebranding changes content, not
  measurements.

---

## 1. CSS is off limits

- **R1.1** Do not edit any file in `assets/css/`.
  Reason: the layout is already verified against the reference. A rebrand is a
  content swap, not a redesign.
- **R1.2** Do not rename, remove, or add custom properties in `tokens.css`.
- **R1.3** Do not change grid tracks, breakpoints, spacing, radius, or motion
  durations.
- **R1.4** If a look genuinely needs a CSS change, stop. Log it under
  "Open Questions" in `migrationplan.md` and wait for an answer.

---

## 2. Text

- **R2.1** Replace every brand token: `PALACE`, `Palace`, `palaceskateboards`
  → `NOWPAPS`, `Nowpaps`, `nowpaps`.
- **R2.2** Keep the casing of the slot. Uppercase labels stay uppercase
  (`NOWPAPS`), running text stays `Nowpaps`.
- **R2.3** Do not invent product names, prices, or drop dates. Use real Nowpaps
  data where it exists, otherwise keep the slot and flag it in
  `migrationplan.md`. An empty slot beats a fake one.
- **R2.4** No em dash (`—`) in copy you write. Use a comma, colon, or parentheses.
- **R2.5** The copyright line reads `© Nowpaps Limited 2026`.

---

## 3. Assets

- **R3.1** Never fabricate an image, and never claim a photo exists when it does not.
- **R3.2** If a real Nowpaps photo is not in the folder, use the labelled
  placeholder `[NOWPAPS — <slot>]` and add the slot to the open items table.
- **R3.3** One file per slot, same aspect ratio as the slot it replaces. No new
  responsive variants.
- **R3.4** Copy originals to `assets/images/product/originals/` before renaming
  or replacing anything.
- **R3.5** Naming: `<type>-nowpaps-<subject>[-<variant>].jpg`, lowercase,
  hyphenated. Types: `hero`, `shop`, `advice`, `product`, `logo`.
- **R3.6** Do not delete a file the HTML still references. Update the reference
  first, then move the file.

---

## 4. Links

- **R4.1** No dead links. Every `href` resolves to a page that exists in the
  build, or to a real Nowpaps URL.
- **R4.2** Nowpaps link map:

  | Label | Target |
  |---|---|
  | Store / Instagram | `https://www.instagram.com/nowpaps.store/` |
  | Studio | `https://www.instagram.com/nowpaps.studios/` |
  | Warehouse | `https://www.instagram.com/nowpaps.warehouse/` |

- **R4.3** After the pass, `palaceskateboards.com` must not appear in any `href`.
- **R4.4** A category link with no real destination is removed, not left pointing
  at `#`.

---

## 5. Edits

- **R5.1** Edit the source files directly. No script that rewrites `.html` or
  `.css` by string replacement.
- **R5.2** Work one page per batch: `index.html`, then `shop.html`, then
  `shops.html`, then `advice.html`, then `cart.html`.
- **R5.3** Report every change as `file: before → after`, one line each.
- **R5.4** Update `migrationplan.md` status columns in the same batch as the code.

---

## 6. Verify before done

- **R6.1** Run `python3 -m http.server 8000` and open all five pages.
- **R6.2** `grep -ril palace . --exclude-dir=reference --exclude-dir=anti-slop`
  returns nothing outside `PRD.md`, `PLAN.md`, `README.md`, and this file.
- **R6.3** Console clean on every page; layout intact at 390, 768, and 1440 px.
- **R6.4** The migration table in `migrationplan.md` shows every goal either done
  or explicitly deferred with a reason.

---

## 7. Never

- Rename the repo folder.
- Edit anything in `assets/css/`.
- Add a dependency or a build step.
- Invent a product, price, store, or photo.
- Delete `reference/` or `anti-slop/`.
- Rewrite `PRD.md` wholesale. Patch the affected sections and keep the history.
- Ship with a FAIL in the verification list.
