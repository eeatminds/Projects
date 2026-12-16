# Rankyaan brand kit

![Website header](../website/preview-header-transparent.png)

## The mark
Two rising bars form a ranking chart, the launchpad. The third and tallest bar is
a rocket ("yaan", as in Chandrayaan) with a "1" cut into it. Read together:
**growth + launch + #1**, which is the tagline *Your launchpad to #1*.

**v2 refinements:**
- The bars and the wordmark share one baseline.
- The rocket rises above the cap height.
- The flame has a hot core, and the rocket a soft highlight.
- The tagline is larger.
- New dark versions for the transparent and black website header.

## Files (`logo/`)
| File | Use |
|---|---|
| `rankyaan-logo-dark.svg` | **Website header and footer** (white "Rank", orange "yaan"). Works transparent over the hero and on Night or black |
| `rankyaan-logo.svg` | On white or light sections, documents |
| `rankyaan-logo-tagline.svg`, `rankyaan-logo-tagline-dark.svg` | Proposals, email signature, slides |
| `rankyaan-logo-mono-navy.svg`, `rankyaan-logo-mono-white.svg` | One-colour printing, embossing, on orange |
| `rankyaan-mark.svg`, `rankyaan-mark-dark.svg` | Mark only, at large sizes |
| `rankyaan-icon.svg`, `rankyaan-icon-navy.svg` | Social avatars, Google Business Profile logo |
| `favicon.svg` | Browser tab |

Every SVG has a PNG beside it with a transparent background. The SVGs are self-contained, with the lettering converted to outlines.

## Rules
- Keep clear space around the logo equal to the width of one bar.
- Minimum size: 32 px tall for the full logo, 16 px for the favicon.
- Don't recolour, stretch, rotate or add effects.
- Over photos, add a dark overlay first.
- Don't use ISRO's name, logo or imagery alongside the brand.

## Colours, type and website
- **Master page:** `../website/rankyaan-master.html`, with the header, every section and the footer.
- **Colour guide:** `../website/COLOR-GUIDE.md`, with the palette, section rhythm, buttons, contrast table and a brief you can paste.
- **Tokens:** `brand-tokens.css`, the same `:root` block as the master page.
- **Fonts:** Sora for headings, Inter for body text (both on Google Fonts).

`rankyaan-brand-sheet.png` shows the v1 logo and is kept for reference.
`source/v2.js` regenerates every logo file, and `source/mkmaster.js` regenerates the master page.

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
