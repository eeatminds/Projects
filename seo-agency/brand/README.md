# Rankyaan brand kit

![Brand sheet](rankyaan-brand-sheet.png)

## The mark
Two rising bars form a ranking chart, the launchpad. The third and tallest bar is
a rocket ("yaan", as in Chandrayaan) with a "1" cut into it. Read together:
**rankings + launch + #1**, which is the tagline *Your launchpad to #1*.

## Files (`logo/`)
| File | Use |
|---|---|
| `rankyaan-logo.svg` / `.png` | Main logo, no tagline. Website header, Google Business Profile cover |
| `rankyaan-logo-tagline.svg` / `.png` | With tagline. Proposals, homepage hero, email signature |
| `rankyaan-logo-dark.svg`, `rankyaan-logo-tagline-dark.svg` | On navy or dark photos. Footer, slides |
| `rankyaan-logo-stacked.svg` / `.png` | Square spaces: social posts, banners, merch |
| `rankyaan-mark.svg` / `.png` | Mark only, at large sizes |
| `rankyaan-icon.svg` / `.png` | Favicon, Google Business Profile logo, social avatars |
| `rankyaan-icon-white.svg` / `.png` | Alternative avatar on orange |

SVGs are self-contained: lettering is converted to outlines, so no fonts are needed.
Use SVG on the website and PNG elsewhere.

## Rules
- Keep clear space around the logo equal to the width of one bar.
- Minimum width: 120 px for the full logo, 16 px for the icon.
- Don't recolour, stretch, rotate or add effects.
- Don't use ISRO's name, logo or imagery alongside the brand.

## Colours and type
See `brand-tokens.css`. Headings in **Sora** (Google Fonts), body text in **Inter**.

`source/build.js` regenerates every file.

## Alternative concepts (`concepts/`)
Four further directions, each with its own palette, shown in a website hero mock-up
(`concept-A.png` to `concept-D.png`). Each has a light logo, dark logo, tagline
versions and an app icon as SVG.

| Concept | Idea | Palette | Font |
|---|---|---|---|
| A. Launch R | The stem of the R is a rocket | Electric Indigo `#0B0A24` `#5B3BFF` `#22D3EE` | Plus Jakarta Sans |
| B. Search Rocket | A rocket bursting out of a search lens, "1" on its side | Saffron Night `#081633` `#FFC300` `#FF6A00` | Sora |
| C. Orbit One | The rocket is the numeral 1, circled by an orbit | Emerald Lime `#03201D` `#C5F24A` `#10B981` | Outfit |
| D. Chart Rocket Pro | The chart rocket with a sunrise gradient | Midnight Sunrise `#0A0E1F` `#FFB23F` `#FF2E63` | Space Grotesk |

Button text colours in the mock-ups pass WCAG AA (5.3:1 or better).
The ranking figures in the mock-ups are illustrative only.
