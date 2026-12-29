# Rankyaan website colour and design guide

Paste this guide, or the short brief at the bottom, whenever you build a page or ask
someone (or an AI tool) to build one. Every page uses the same tokens, header and
footer as `rankyaan-master.html`.

---

## 1. The palette

| Token | Hex | Name | Use it for |
|---|---|---|---|
| `--ry-night` | `#070C1C` | Night | Scrolled header, footer, dark hero and dark sections |
| `--ry-navy` | `#0B1F4B` | Deep Orbit | Headings on light backgrounds, "Rank" in the logo, navy sections |
| `--ry-navy-700` | `#13306E` | Orbit 700 | Hover on navy buttons |
| `--ry-orange` | `#FF5A1F` | Launch Orange | Primary buttons, highlights, icons, "yaan" in the logo |
| `--ry-orange-hi` | `#FF7A3D` | Launch Hover | Primary button hover |
| `--ry-burn` | `#C2410C` | Burn Orange | **Small** orange text on white (labels, "Learn more") |
| `--ry-amber` | `#FFB020` | Ignition | Star ratings, "#1" badges, focus outline on dark |
| `--ry-blue` | `#1E4FD8` | Signal Blue | Text links inside paragraphs |
| `--ry-text` | `#475569` | Slate | Body text on white or Cloud |
| `--ry-muted` | `#64748B` | Muted | Captions, on **white only** |
| `--ry-mist` | `#A7B1C8` | Mist | Body text on Night or Navy |
| `--ry-line` | `#E2E8F0` | Line | Borders and dividers |
| `--ry-cloud` | `#F5F7FB` | Cloud | Alternate light sections |
| `--ry-white` | `#FFFFFF` | White | Default page background, headings on dark |

**Gradients**

- `--ry-grad-launch`: orange `#FF7A3D` → `#FF5A1F` → `#E8400C`. Use it for the CTA band, highlighted headline words and case-study numbers.
- `--ry-grad-night`: Night with a soft orange glow top-right and a blue glow bottom-left. Use it for the hero and the stats section.

**Proportion (the 60 / 30 / 10 rule)**

- 60% white and Cloud
- 30% Night and Navy
- 10% orange

Orange is the spark. If a section has more than one orange element plus a button, it's too much.

---

## 2. Section rhythm

Alternate backgrounds so each section reads as its own block:

```
Hero (Night, transparent header on top)
→ White → Night (stats) → Cloud → White → Navy (testimonial) → White → Orange CTA band → Footer (Night)
```

- Never put two dark sections next to each other.
- Never put two Cloud sections next to each other.
- Every page ends with the orange CTA band and then the Night footer.

---

## 3. Header behaviour (all pages)

| State | Background | Logo | Links |
|---|---|---|---|
| At the top, over the hero | Transparent, with a soft Night gradient fading down (`rgba(7,12,28,.55)` → 0) | Dark-background logo: white "Rank", orange "yaan" | White at 86% |
| After scrolling 40px | Night at 96% with a blur and a shadow; height shrinks from 76px to 66px | Same logo, no swap needed | White at 86%; the current page gets an orange underline |

- **Every page starts with a dark hero**, so the transparent header always sits on dark. A page that starts on white needs the class `is-solid` on the header from the start.
- **Header button:** primary orange, "Free growth audit".
- **On mobile:** a menu button replaces the links, and the menu opens on Night.

**Hero photos:** if a hero uses a photo instead of the Night gradient, add a dark overlay of at least `rgba(7,12,28,.55)`. White text over a bright photo fails contrast.

---

## 4. Buttons

| Button | Background | Text | Where |
|---|---|---|---|
| Primary | Launch Orange `#FF5A1F` | Night `#070C1C` | Main action on any page: audit, call, contact |
| Navy | Deep Orbit `#0B1F4B` | White | Secondary action on light sections |
| Ghost (dark) | Transparent with a white border at 28% | White | Second button in the hero or dark sections |
| Ghost (light) | Transparent with a navy border | Navy | Second button on light sections |
| CTA band | Night | White | The single button inside the orange band |

- **Use one primary button per screen.** Two orange buttons side by side compete for attention.
- **Primary buttons use dark text.** Night on orange scores 6.2:1, but white on orange only 3.1:1, which fails. If you must have white text on orange, use Burn `#C2410C` as the background.
- **Button copy is a verb plus an outcome:** "Get a free growth audit", not "Submit".

---

## 5. Text colour rules (all tested)

| Text | On | Ratio | Pass? |
|---|---|---|---|
| Navy headings | White | 16.0:1 | ✅ |
| Slate body | White | 7.6:1 | ✅ |
| Slate body | Cloud | 7.1:1 | ✅ |
| Muted captions | White | 4.8:1 | ✅ |
| Muted captions | Cloud | 4.4:1 | ❌ Use Slate on Cloud |
| White | Night | 19.5:1 | ✅ |
| Mist body | Night | 9.1:1 | ✅ |
| Mist body | Navy | 7.4:1 | ✅ |
| Orange text | Night | 6.2:1 | ✅ |
| Orange text | Navy | 5.1:1 | ✅ |
| Orange text | White | 3.1:1 | ⚠ Large headings only (24px+ bold). Use Burn for small text |
| Burn text | White | 5.2:1 | ✅ |
| Blue links | White | 6.6:1 | ✅ |
| Night | Orange | 6.2:1 | ✅ |
| Amber | Night | 10.7:1 | ✅ |

The standard is WCAG AA: 4.5:1 for normal text, 3:1 for large bold text.

---

## 6. Type

- **Headings:** Sora, weights 800 and 700. Letter-spacing −0.02em.
- **Body:** Inter, weight 400, 17px, line-height 1.65.
- **Section labels ("eyebrows"):** Sora 700, 13px, uppercase, wide spacing, with a short line before them. Burn on light sections, Orange on dark ones.
- **One highlighted phrase per headline at most**, using the launch gradient (class `hl`). For example: "We make businesses **#1 in their industry**".

Load both fonts from Google Fonts. The link is in the master page.

---

## 7. Cards, icons and shapes

- **Cards:** white, 1px Line border, 24px radius, soft shadow. On hover they lift 4px and the border turns faint orange.
- **Icons:** line icons with an orange stroke (2px) on a 52px tile with a 10% orange tint. The same style is used for every service.
- **Corner radius:** 12px on buttons, 16px on inputs, 24px on cards and bands. Don't mix in square corners.
- **Spacing:** sections get 64–112px of vertical padding, and grids have 24px gaps.

---

## 8. Logo on the site

| Place | File |
|---|---|
| Header and footer (always on dark) | `rankyaan-logo-dark.svg`, 44px tall in the header, 40px in the footer |
| On a white page section | `rankyaan-logo.svg` |
| Favicon | `favicon.svg` |
| Social profiles, Google Business Profile | `rankyaan-icon.svg` (PNG version for uploads) |

Keep clear space around the logo equal to the width of one bar. Never recolour,
stretch or put the logo on a busy photo without the dark overlay.

---

## 9. Short brief to paste into any page request

> **Design system: Rankyaan.** Use the exact CSS tokens and components from
> `rankyaan-master.html`: the same header (transparent over a dark hero, Night
> `#070C1C` after 40px of scroll) and the same footer. Palette:
> - Night `#070C1C` and Deep Orbit navy `#0B1F4B` for dark areas
> - Launch Orange `#FF5A1F` for the single primary button (dark text) and accents
> - Burn `#C2410C` for small orange text on white
> - Amber `#FFB020` for stars and badges
> - Slate `#475569` body text, Mist `#A7B1C8` for text on dark
> - White and Cloud `#F5F7FB` for light sections
>
> Fonts: Sora 800/700 for headings, Inter 400 for body. Follow the 60/30/10 rule
> (light / dark / orange). Alternate section backgrounds, and never put two dark
> sections together. Start with a dark hero and end with the orange CTA band, then
> the Night footer. One primary orange button per screen. Every text colour must
> pass WCAG AA contrast.
