# Images

Every image the build uses, and what it is for. Drop a file with the same
name over the top and nothing else changes.

The library is organised by catalog, one folder per kind, with the lookbook
editions in a folder of their own:

| Folder | Files | What it holds |
|---|---|---|
| `hero/` | 10 | the five slides, a desktop crop and a mobile crop each |
| `shop/` | 19 | the store photographs, the warehouse among them |
| `advice/` | 33 | the article covers |
| `lookbook/` | 9 | the lookbook covers, one folder per edition |
| `product/` | 90 | the storefront shots |
| `logo/` | 4 | the wordmark, the flat mark, the animated footer mark and the animated favicon |
| `*/originals/` | 163 | the photographs the slots had before the migration, plus the three that arrived as real photographs |

**Every served file is a labelled placeholder, except five.** No Nowpaps
photography was reachable: Instagram's public profile endpoint answers 404
and no Nowpaps domain resolves, so each slot holds a block in the live card
grey with the slot's name on it, at the same pixel size and the same aspect
ratio as the photograph it replaces. The originals are kept in
`*/originals/`.

Five slots now hold real photographs: the warehouse on the shops page, and
the holiday range and lookbook slides on the home page. Each one keeps its
slot name and aspect ratio, and its untouched source sits in `*/originals/`.

Dropping a real photograph over a placeholder is a file rename: same folder,
same name, same aspect ratio.


## hero

The home page stage. Each slide needs a desktop crop and a mobile crop, because the live site swaps between them below 768px.

| File | Size |
|---|---|

| `hero-nowpaps-bape-desktop.jpg` | 788x576 |
| `hero-nowpaps-bape-mobile.jpg` | 1182x1920 |
| `hero-nowpaps-beijing-desktop.jpg` | 1600x992 |
| `hero-nowpaps-beijing-mobile.jpg` | 1200x1800 |
| `hero-nowpaps-london-desktop.jpg` | 1600x1067 |
| `hero-nowpaps-london-mobile.jpg` | 1200x1800 |
| `hero-nowpaps-lookbook-desktop.jpg` | 1600x992, three models in plaid, the whole frame cropped to the slot's ratio |
| `hero-nowpaps-lookbook-mobile.jpg` | 1200x1500, same photograph, the whole frame |
| `hero-nowpaps-range-desktop.jpg` | 1600x992, two models in black jackets and caps, the whole frame cropped to the slot's ratio |
| `hero-nowpaps-range-mobile.jpg` | 1200x1500, same photograph, the whole frame |

## shop

The 18 stores the reference site lists, at the card ratio of 7:5, plus the
warehouse. The page serves one: the brand has a single offline store, the
Nowpaps warehouse in Cibitung, and the shops page is a single box for it.
That one is a real photograph of the Cibitung storefront, cropped from the
portrait original to the slot's 1440 x 960. The other eighteen are
placeholders kept for the day the brand opens more doors.

| File | Size |
|---|---|

| `shop-nowpaps-apgujeong.jpg` | 1440x960 |
| `shop-nowpaps-basically-a-kiosk-parco-shibuya.jpg` | 1440x960 |
| `shop-nowpaps-beijing.jpg` | 1440x960 |
| `shop-nowpaps-dsm-ginza.jpg` | 1440x1019 |
| `shop-nowpaps-dsm-la.jpg` | 1440x863 |
| `shop-nowpaps-dsm-london.jpg` | 1440x960 |
| `shop-nowpaps-fukuoka.jpg` | 1440x960 |
| `shop-nowpaps-hong-kong.jpg` | 1440x960 |
| `shop-nowpaps-hongdae.jpg` | 1440x960 |
| `shop-nowpaps-jamsil.jpg` | 1440x961 |
| `shop-nowpaps-london.jpg` | 1440x960 |
| `shop-nowpaps-los-angeles.jpg` | 1440x960 |
| `shop-nowpaps-manor-place.jpg` | 1440x960 |
| `shop-nowpaps-new-york.jpg` | 1440x961 |
| `shop-nowpaps-osaka.jpg` | 1440x960 |
| `shop-nowpaps-shanghai.jpg` | 1440x960 |
| `shop-nowpaps-singapore.jpg` | 1440x960 |
| `shop-nowpaps-tokyo.jpg` | 1440x960 |
| `shop-nowpaps-warehouse.jpg` | 1440x960, the Cibitung storefront, cropped from the portrait original |

## advice

The article covers. The card keeps the cover's own proportions, so the page is a masonry and the covers are a mix of square, landscape and portrait.

| File | Size |
|---|---|

| `advice-nowpaps-aesthetics.jpg` | 1200x892 |
| `advice-nowpaps-bape.jpg` | 1200x1200 |
| `advice-nowpaps-barbour-ii.jpg` | 1200x1200 |
| `advice-nowpaps-beams.jpg` | 1200x900 |
| `advice-nowpaps-beijing.jpg` | 1200x814 |
| `advice-nowpaps-beta-blockers.jpg` | 1200x903 |
| `advice-nowpaps-brompton.jpg` | 1200x1200 |
| `advice-nowpaps-c-p-company-iii.jpg` | 1200x675 |
| `advice-nowpaps-carhartt-wip.jpg` | 1200x903 |
| `advice-nowpaps-fred-perry.jpg` | 1200x1493 |
| `advice-nowpaps-gap.jpg` | 1200x1501 |
| `advice-nowpaps-hong-kong.jpg` | 1200x1494 |
| `advice-nowpaps-jamsil.jpg` | 1200x1498 |
| `advice-nowpaps-jungle-dream-t-shirt.jpg` | 1200x1600 |
| `advice-nowpaps-kappa-for-alpine.jpg` | 1200x872 |
| `advice-nowpaps-living-proof.jpg` | 1200x1200 |
| `advice-nowpaps-maharishi.jpg` | 1200x1200 |
| `advice-nowpaps-need-for-speed-unbound-nowpaps-edition.jpg` | 1200x840 |
| `advice-nowpaps-new-balance-ii.jpg` | 1200x902 |
| `advice-nowpaps-new-balance.jpg` | 1200x1200 |
| `advice-nowpaps-nike-air-max-dn8.jpg` | 1200x675 |
| `advice-nowpaps-nike-england.jpg` | 1200x1200 |
| `advice-nowpaps-nike-manor-place.jpg` | 1200x1600 |
| `advice-nowpaps-osaka.jpg` | 1200x674 |
| `advice-nowpaps-porter.jpg` | 1200x1500 |
| `advice-nowpaps-product-descriptions-the-selected-archive-book.jpg` | 1200x840 |
| `advice-nowpaps-seoul.jpg` | 1200x1059 |
| `advice-nowpaps-ugg-ii.jpg` | 1200x1200 |
| `advice-nowpaps-umbro.jpg` | 1200x906 |
| `advice-nowpaps-vans-low-2.jpg` | 1200x908 |
| `advice-nowpaps-vans-low.jpg` | 1200x1501 |
| `advice-nowpaps-wedgwood.jpg` | 1200x1501 |
| `advice-nowpaps-wwe.jpg` | 1200x1200 |

## product

The storefront shots. Cropped to a square by `object-fit: cover`, at the live card size of 225px across a desktop screen.

| File | Size |
|---|---|

| `product-nowpaps-10-oz-hooded-canvas-jacket-black.jpg` | 400x400 |
| `product-nowpaps-10-oz-hooded-canvas-jacket-brown.jpg` | 400x400 |
| `product-nowpaps-10-oz-hooded-canvas-jacket-navy-blue.jpg` | 400x400 |
| `product-nowpaps-arch-hooded-bomber-jacket-black.jpg` | 400x400 |
| `product-nowpaps-arch-hooded-bomber-jacket-maroonish.jpg` | 400x400 |
| `product-nowpaps-arch-hooded-bomber-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-avirex-jacket-black.jpg` | 400x400 |
| `product-nowpaps-betty-boop-varsity-jacket-brown.jpg` | 400x400 |
| `product-nowpaps-betty-boop-varsity-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-big-ripstop-jacket-army-olive.jpg` | 400x400 |
| `product-nowpaps-big-ripstop-jacket-black.jpg` | 400x400 |
| `product-nowpaps-big-ripstop-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-big-ripstop-puffa-jacket-black-watch.jpg` | 400x400 |
| `product-nowpaps-big-ripstop-puffa-jacket-black.jpg` | 400x400 |
| `product-nowpaps-big-ripstop-puffa-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-big-ripstop-puffa-jacket-olive.jpg` | 400x400 |
| `product-nowpaps-biko-biro-denim-jacket-white.jpg` | 400x400 |
| `product-nowpaps-dascar-jacket-black.jpg` | 400x400 |
| `product-nowpaps-dascar-jacket-realtree-edge-blue.jpg` | 400x400 |
| `product-nowpaps-dascar-jacket-realtree-edge-cherry.jpg` | 400x400 |
| `product-nowpaps-down-leather-puffa-jacket-dark-brown.jpg` | 400x400 |
| `product-nowpaps-easy-funnel-knit-black.jpg` | 400x400 |
| `product-nowpaps-easy-funnel-knit-navy.jpg` | 400x400 |
| `product-nowpaps-easy-funnel-knit-soft-white.jpg` | 400x400 |
| `product-nowpaps-flakey-crew-knit-black.jpg` | 400x400 |
| `product-nowpaps-flakey-crew-knit-off-white.jpg` | 400x400 |
| `product-nowpaps-hairy-tiger-knit-blue.jpg` | 400x400 |
| `product-nowpaps-hairy-tiger-knit-grey.jpg` | 400x400 |
| `product-nowpaps-hairy-tiger-knit-orange.jpg` | 400x400 |
| `product-nowpaps-highway-to-heaven-jacket-black.jpg` | 400x400 |
| `product-nowpaps-highway-to-heaven-jacket-pink.jpg` | 400x400 |
| `product-nowpaps-nike-manor-place-jacket-black.jpg` | 400x400 |
| `product-nowpaps-nike-manor-place-jacket-teal.jpg` | 400x400 |
| `product-nowpaps-nike-manor-place-tracksuit-jacket-black.jpg` | 400x400 |
| `product-nowpaps-nike-manor-place-tracksuit-jacket-teal.jpg` | 400x400 |
| `product-nowpaps-on-ya-bike-cycling-jacket-blue.jpg` | 400x400 |
| `product-nowpaps-on-ya-bike-cycling-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-palio-knit-black.jpg` | 400x400 |
| `product-nowpaps-palio-knit-blue.jpg` | 400x400 |
| `product-nowpaps-palio-knit-pink.jpg` | 400x400 |
| `product-nowpaps-paltro-stripe-knit-navy.jpg` | 400x400 |
| `product-nowpaps-paltro-stripe-knit-off-white.jpg` | 400x400 |
| `product-nowpaps-paltro-stripe-knit-racey-green.jpg` | 400x400 |
| `product-nowpaps-paltro-track-jacket-black.jpg` | 400x400 |
| `product-nowpaps-paltro-track-jacket-chocco-brown.jpg` | 400x400 |
| `product-nowpaps-paltro-track-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-pertex-balaclava-puffa-black-navy.jpg` | 400x400 |
| `product-nowpaps-pertex-balaclava-puffa-black-yellow.jpg` | 400x400 |
| `product-nowpaps-pertex-balaclava-puffa-black.jpg` | 400x400 |
| `product-nowpaps-pertex-balaclava-puffa-brown.jpg` | 400x400 |
| `product-nowpaps-pertex-balaclava-puffa-ice-grey.jpg` | 400x400 |
| `product-nowpaps-pertex-balaclava-puffa-rhythm-red.jpg` | 400x400 |
| `product-nowpaps-pertex-squared-jacket-army-green.jpg` | 400x400 |
| `product-nowpaps-pertex-squared-jacket-black.jpg` | 400x400 |
| `product-nowpaps-pertex-squared-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-pigment-college-bomber-black.jpg` | 400x400 |
| `product-nowpaps-pigment-college-bomber-navy.jpg` | 400x400 |
| `product-nowpaps-pigment-college-bomber-the-deep-green.jpg` | 400x400 |
| `product-nowpaps-polartec-200-hooded-jacket-black.jpg` | 400x400 |
| `product-nowpaps-polartec-200-hooded-jacket-fuzzy-pink.jpg` | 400x400 |
| `product-nowpaps-polartec-200-hooded-jacket-ray-blue.jpg` | 400x400 |
| `product-nowpaps-polartec-force-jacket-black.jpg` | 400x400 |
| `product-nowpaps-polartec-force-jacket-digi-camo.jpg` | 400x400 |
| `product-nowpaps-polartec-force-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-polartec-legacy-jacket-black.jpg` | 400x400 |
| `product-nowpaps-polartec-legacy-jacket-racey-green.jpg` | 400x400 |
| `product-nowpaps-recon-jacket-black.jpg` | 400x400 |
| `product-nowpaps-recon-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-recon-jacket-realtree-xtreme.jpg` | 400x400 |
| `product-nowpaps-reversible-flakey-fleece-jacket-black.jpg` | 400x400 |
| `product-nowpaps-reversible-flakey-fleece-jacket-dark-green.jpg` | 400x400 |
| `product-nowpaps-reversible-flakey-fleece-jacket-lunar-rock.jpg` | 400x400 |
| `product-nowpaps-sheepskin-flying-jacket-brown.jpg` | 400x400 |
| `product-nowpaps-skull-crest-harrington-black.jpg` | 400x400 |
| `product-nowpaps-skull-crest-harrington-navy.jpg` | 400x400 |
| `product-nowpaps-south2-west8-cowichan-knit-black.jpg` | 400x400 |
| `product-nowpaps-south2-west8-river-trek-jacket-olive-camo.jpg` | 400x400 |
| `product-nowpaps-south2-west8-track-jacket-black.jpg` | 400x400 |
| `product-nowpaps-south2-west8-track-jacket-olive.jpg` | 400x400 |
| `product-nowpaps-stacked-coach-jacket-black.jpg` | 400x400 |
| `product-nowpaps-stacked-coach-jacket-grey.jpg` | 400x400 |
| `product-nowpaps-stacked-coach-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-stitch-denim-jacket-mid-indigo.jpg` | 400x400 |
| `product-nowpaps-too-hairy-flag-knit-scotland.jpg` | 400x400 |
| `product-nowpaps-too-hairy-flag-knit-turkiye.jpg` | 400x400 |
| `product-nowpaps-transport-jacket-chocco-brown.jpg` | 400x400 |
| `product-nowpaps-transport-jacket-navy.jpg` | 400x400 |
| `product-nowpaps-windstopper-by-gore-tex-labs-cargo-parka-black-stonewash-denim.jpg` | 400x400 |
| `product-nowpaps-windstopper-by-gore-tex-labs-cargo-parka-light-stonewash-denim.jpg` | 400x400 |
| `product-nowpaps-windstopper-by-gore-tex-labs-cargo-parka-ripstop-patch.jpg` | 400x400 |

## lookbook

One folder per edition.

| File | Size |
|---|---|

| `autumn-2024/advice-nowpaps-autumn-2024.jpg` | 1200x1200 |
| `autumn-2025/advice-nowpaps-autumn-2025.jpg` | 1200x1776 |
| `autumn-2026/advice-nowpaps-autumn-2026.jpg` | 1200x1500 |
| `c-p-company/advice-nowpaps-c-p-company-ii.jpg` | 1200x1501 |
| `holiday-2025/advice-nowpaps-holiday-2025.jpg` | 1200x1499 |
| `holiday-2026/advice-nowpaps-holiday-2026.jpg` | 1200x1500 |
| `spring-2023/advice-nowpaps-spring-2023.jpg` | 1200x1500 |
| `spring-2025/advice-nowpaps-spring-2025.jpg` | 1200x1200 |
| `summer-2026/advice-nowpaps-summer-2026.jpg` | 1200x1500 |

## logo

| File | What it is |
|---|---|
| `logo-nowpaps-wordmark.svg` | the header wordmark, NOWPAPS in Neue Helvetica W01 Bold, drawn as real paths so the file carries no font of its own |
| `logo-nowpaps-triangle.svg` | the flat mark. Nothing serves it since the animated emblem took the footer slot and the favicon slot |
| `3dnp.gif` | the mark in the footer: the 3D triferg, 316 x 233, 30 frames at 100ms, looping. The background is transparent, so it sits on the white footer without a box |
| `3dnp-icon.gif` | the favicon: the same 3D triferg, squared to 64 x 64 on a transparent ground, 30 frames at 100ms, looping |
| `originals/3dnp.gif` | the emblem as it was delivered, 640 x 360 on a near-black background. The served files are this one with the background keyed out, cropped to the mark and re-quantised to 255 colours |

## What is NOT in this folder

The live site negotiates image format and size through DatoCMS and Shopify.
This build has no image pipeline, so it serves one fixed file per slot, with
no responsive variants.
