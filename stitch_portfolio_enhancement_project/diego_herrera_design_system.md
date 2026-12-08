---
name: "Diego Herrera — Editorial Engineering System"
description: "Bold gallery off-white developer portfolio system with crimson primary, charcoal-teal secondary, Space Grotesk + Geist + Space Mono typography, and sharp 4px architectural framing."
---

## Overview

An editorial, high-signal portfolio system built for **Diego Herrera Rodríguez** (Desarrollador Full Stack Junior) and tailored to technical recruiters and engineering leads. It trades dark-mode neon clichés for a crisp gallery off-white canvas, sharp `4px` architectural corners, `1px` structural hairline dividers, and zero drop shadows. Every surface prioritizes scannability: verifiable engineering metrics, live project proof, and an embedded interactive command terminal (`Ctrl + K`).

## Colors

The palette pairs a gallery off-white surface with a deep crimson primary (`#95002A` / `#BE123C`) for decisive calls to action and a charcoal-teal secondary (`#006A63`) for live status, interactive terminal accents, and technical highlights.

- **Primary:** High-contrast crimson reserved for primary CTAs (Descargar CV, Probar en vivo) and active navigation states.
- **Secondary:** Charcoal-teal used for availability indicators, command terminal prompts, and live deployment badges.
- **Surfaces:** Pure white (`surface-container-lowest`) cards sit over gallery off-white (`surface`) separated by `1px` `outline-variant` hairlines rather than shadows.

```yaml
colors:
  accent: "#BE123C"
  light:
    primary: "#95002A"
    on-primary: "#FFFFFF"
    primary-container: "#BE123C"
    on-primary-container: "#FFD0D2"
    secondary: "#006A63"
    on-secondary: "#FFFFFF"
    secondary-container: "#99EFE5"
    on-secondary-container: "#006F67"
    tertiary: "#00524B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#006C63"
    on-tertiary-container: "#97EADE"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF8FC"
    on-background: "#1B1B1E"
    surface: "#FBF8FC"
    surface-dim: "#DCD9DD"
    surface-bright: "#FBF8FC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6F2F7"
    surface-container: "#F0EDF1"
    surface-container-high: "#EAE7EB"
    surface-container-highest: "#E4E1E6"
    on-surface: "#1B1B1E"
    surface-variant: "#FFDADB"
    on-surface-variant: "#5B4041"
    outline: "#8F6F70"
    outline-variant: "#E3BDBF"
    inverse-surface: "#303033"
    inverse-on-surface: "#F3F0F4"
    inverse-primary: "#FFB2B7"
  dark:
    primary: "#FFB2B7"
    on-primary: "#67001B"
    primary-container: "#BE123C"
    on-primary-container: "#FFD0D2"
    secondary: "#80D5CB"
    on-secondary: "#003733"
    secondary-container: "#007068"
    on-secondary-container: "#9AF0E5"
    tertiary: "#82D5CA"
    on-tertiary: "#003732"
    tertiary-container: "#006C63"
    on-tertiary-container: "#97EADE"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#131316"
    on-background: "#E4E1E6"
    surface: "#131316"
    surface-dim: "#131316"
    surface-bright: "#39393C"
    surface-container-lowest: "#0E0E11"
    surface-container-low: "#1B1B1E"
    surface-container: "#1F1F22"
    surface-container-high: "#2A2A2D"
    surface-container-highest: "#353438"
    on-surface: "#E4E1E6"
    surface-variant: "#5B4041"
    on-surface-variant: "#E3BDBF"
    outline: "#AA888A"
    outline-variant: "#5B4041"
    inverse-surface: "#E4E1E6"
    inverse-on-surface: "#303033"
    inverse-primary: "#BB0F3A"
```

## Typography

A three-family technical-editorial hierarchy: **Space Grotesk** for architectural display and section headings, **Geist** for crisp body copy and recruiter-scannable bullets, and **Space Mono** for interactive terminal output, keyboard shortcuts (`Ctrl+K`), and metric chips.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop uses a `1200px` max-width 12-column grid with `24px` gutters and generous `64px` section breaks. Mobile (`390px`) collapses to a single-column fluid grid with `16px` page margins and `40px` section breaks. All spacing strictly adheres to an `8px` base scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  section-lg: 64px
  page-margin: 24px
```

## Elevation & Depth

**Zero drop shadows.** Visual hierarchy relies on tonal surface stepping (`surface` → `surface-container-lowest` / `surface-container-low`) paired with crisp `1px` structural dividers (`border-light-outline-variant`). The embedded command terminal uses `inverse-surface` (`#303033`) to create an unmistakable interactive focal point without glowing blurs.

## Shapes

Sharp architectural `4px` corners define every card, button, input, and terminal frame, reinforcing precision engineering. Only status dots and compact availability pills use `full` (`9999px`).

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 4px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and mechanical. Button hover states, copy-email confirmations, and terminal command outputs respond in `100ms–150ms` using `transform`, `opacity`, and color transitions only.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, evidence-based, and technical — written in Spanish for engineering recruiters and tech leads. Lead with measurable impact (`+20% mantenibilidad`, `50 formatos / 476 rutas`, `-15% tiempo de desarrollo`).
- **Capitalisation:** Sentence case for headings, buttons, and navigation links.
- **Actions:** Verb-first action labels (`Descargar CV`, `Probar en vivo`, `Copiar correo`, `Ver código`).
- **Numbers:** Tabular numerals (`tabular-nums`) for all metrics, years, and counts.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
