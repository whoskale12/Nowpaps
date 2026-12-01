# Fonts

Drop your replacement font files in this folder. Nothing else has to change.

## What the build expects

Two families, declared in `../css/base.css`:

| Family | Weights | Used for |
|---|---|---|
| `Neue Helvetica W01` | 500 regular, 700 bold | every interface element: nav, footer, buttons, form, headings |
| `Helvetica Neue LT Std Condensed` | 500 regular | the condensed editorial face. Checked on the live site's advice, shop and shops pages on 2026-11-29: it appears nowhere on them, so this one is unused for now |

## File names to match

Keep these exact names and the swap is a file drop, with no CSS edit:

```
NeueHelveticaW01-Regular.woff2        weight 500
NeueHelveticaW01-Bold.woff2           weight 700
HelveticaNeueLTStd-Condensed.woff2    weight 500
```

The `.ttf` files are still in the folder as a fallback, and each `@font-face`
lists the woff2 first.

## Why the woff2 comes first

The woff2 files are the ones the live site serves, pulled from its own
stylesheet. They are not the same as the ttf in the width they give a word:
`CART` measures 35px in the ttf and 33.78px in the woff2, and that
difference carries through every label in the build. The ttf is the older
pair, kept only so the build still renders if a browser cannot take woff2.

## If your files use different names

Change the two `font-family` values in `base.css` and the two `--font-*` variables in `../css/tokens.css`. Nothing else in the project names a font.

## One thing to know before you swap

The live site applies a `capsize` utility to nearly every uppercase label. It trims the dead space an uppercase line inherits from the font's descenders and lowercase side bearings, and it does so using **this font's own metrics**:

```css
--ascent-scale:     .954;
--descent-scale:    .253;
--cap-height-scale: .714;
--line-gap-scale:   0;
--line-height-scale: 1.207;
```

Those numbers belong to Neue Helvetica W01. **If you swap in a different font, the caps will sit at a different height and the trim will be wrong.** Either:

- keep the metrics close enough that the difference is invisible, or
- recompute them for your font (the ascent, descent and cap height of the typeface divided by its em size) and update the five variables in `tokens.css`.

The `capsize` utility itself lives in `../css/base.css` and is now applied to
every uppercase label in the build. The `ADVICE` heading is the one to watch:
it measures 48.1px tall on the live site, and it measures 48.1px here.
