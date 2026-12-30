---
name: "Gaza Market Design System"
description: "Warm, human, craft-forward marketplace design system built on earthy terracotta, deep walnut brown, and sunlit cream surfaces."
---

## Overview

Gaza Market is an online marketplace connecting global buyers directly with artisans in Gaza. The visual language is modern, clean, warm, and deeply human—balancing the trustworthiness and clarity of an established craft marketplace with the tactile warmth of handmade pottery, embroidery, olive wood, and woven goods.

The interface uses generous cream whitespace, soft rounded containers, and gentle ambient shadows rather than harsh borders. All layout spacing and directional alignments are structured with CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`) so the entire experience can flip seamlessly from English LTR to Arabic RTL.

## Colors

The palette centers on sun-baked terracotta (`#B45309`) as the primary action color, grounded by deep walnut brown (`#78350F`) for structural anchors and footer warmth, resting on a soft sunlit cream canvas (`#FFF7ED`).

- **Primary (`#B45309`):** Terracotta amber for primary buttons, active links, ratings accents, and key calls to action.
- **Dark Brown (`#78350F`):** Deep earthy brown for high-trust anchors, secondary headings, and footer surfaces.
- **Surface (`#FFF7ED`):** Warm cream page background paired with pure white (`#FFFFFF`) elevated product and artisan cards.

```yaml
colors:
  primary: "#B45309"
  on-primary: "#FFFFFF"
  primary-container: "#FFDBCA"
  on-primary-container: "#331200"
  dark-brown: "#78350F"
  on-dark-brown: "#FFFFFF"
  secondary-container: "#FFEDE6"
  on-secondary-container: "#351000"
  surface: "#FFF7ED"
  on-surface: "#1E1B15"
  on-surface-variant: "#564338"
  surface-container-low: "#FFFFFF"
  surface-container: "#F7F0E6"
  surface-container-high: "#E9E1D8"
  outline: "#897267"
  outline-variant: "#DDC1B3"
  pastel-peach: "#FFE8D6"
  pastel-beige: "#F3E9DC"
  pastel-green: "#E6F0E4"
  pastel-blue: "#E3EEF6"
  pastel-pink: "#FBE6EA"
  pastel-yellow: "#FDF3D7"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A warm editorial pairing of **PT Serif** for expressive, human headlines and **PT Sans** for crisp, approachable product details, prices, and navigation. **PT Mono** supports numeric clarity where needed. Every display and headline level above `32px` includes a `-mobile` counterpart for comfortable reading on 390px viewports.

```yaml
typography:
  display-lg:
    fontFamily: "PT Serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "PT Serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "PT Serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "PT Serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "PT Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "PT Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "PT Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "PT Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "PT Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "PT Sans"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "PT Sans"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "PT Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "PT Mono"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first **Fluid Grid** on small viewports (`390px`), expanding cleanly to a **12-column Max-Width Container** (`1200px`) on tablet and desktop. A strict 4px/8px base rhythm keeps cards, section padding, and gutters balanced. All horizontal spacing, margins, and text alignment use logical properties (`ps-*`, `pe-*`, `ms-*`, `me-*`, `text-start`, `text-end`) for effortless Arabic RTL readiness.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-lg: 64px
  page-margin: 16px
```

## Elevation & Depth

Cards and interactive surfaces sit on `surface-container-low` (`#FFFFFF`) above the warm `surface` (`#FFF7ED`) ground, separated by soft warm ambient shadows (`0 8px 24px -4px rgba(120, 53, 15, 0.08)`) and subtle `outline-variant` (`#DDC1B3`) borders at low opacity. Avoid harsh black drop shadows or heavy dark outlines.

## Shapes

Friendly, tactile rounded corners soften every card, image placeholder, and button. Product and artisan cards use generous `16px` (`lg`) corners; inner image placeholders step down to `12px` (`md`); interactive buttons use `12px` (`md`) or `9999px` (`full`) pills.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel gentle, grounded, and responsive—never flashy. Hover and press states shift color or lift subtly within `150ms` using `ease-out`, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, sincere, respectful, and direct. Celebrate the craftsperson and the story behind each handmade piece without clichés or buzzwords.
- **Capitalisation:** Title Case for brand and section headings ("Featured Artisans", "Popular Products"); Sentence case for body copy and subtitles.
- **Button and action labels:** Clear action verbs ("Shop Now", "Meet Artisans", "View Shop", "Add to Cart", "Join as Artisan").
- **Numbers & currency:** Prices formatted consistently in USD with tabular numerals (`$45.00`, `$28.00`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
