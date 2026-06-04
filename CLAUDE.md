# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Triplan / Eire Elite** — an Ireland luxury travel planning platform targeting Chinese tourists via Douyin (TikTok) live stream traffic. The business differentiator is a high-end vehicle fleet with proven diplomatic/embassy reception credentials.

This repository currently holds **design reference prototypes only** (`refer/`). The actual Next.js application has not been scaffolded yet.

## Reference Files (`refer/`)

| File | Contents |
|------|----------|
| `_1.md` | Product requirements: 4 planned pages, core product lines, conversion funnel |
| `DESIGN.md` | Emerald Sovereign design system spec (colors, typography, spacing, component rules) |
| `_2_code.html` + `_2_screen.png` | Landing page demo (Hero, Endorsement, Feature Grid, Product Lines) |
| `_3_code.html` + `_3_screen.png` | Golf specialty page (Course Showcase grid) |
| `_4_code.html` + `_4_screen.png` | Trust & Cases page (Diplomatic Missions, Fleet Gallery) |
| `_5_code.html` + `_5_screen.png` | AI Trip Planner form (multi-step with progress bar) |

To inspect a demo, open any `refer/*.html` directly in a browser — no build step required.

## Design System: Emerald Sovereign

All design decisions must follow this system. The Tailwind config below is embedded verbatim in every prototype and must be carried into the production `tailwind.config.ts`.

### Color Tokens (Tailwind custom colors)
Material Design 3 semantic token scheme, Ireland-themed deep green palette:

```js
colors: {
  "primary": "#003215",           // Deep Shamrock Green — headers, CTAs
  "on-primary": "#ffffff",
  "primary-container": "#004b23",
  "on-primary-container": "#79bb87",
  "secondary": "#56642b",         // Moss Green
  "secondary-container": "#d6e7a1",
  "on-secondary-container": "#5a682f",
  "tertiary": "#1c2c39",          // Slate — secondary text, borders
  "tertiary-container": "#324250",
  "on-tertiary-container": "#9eaebf",
  "surface": "#f8faf4",
  "surface-container-lowest": "#ffffff",
  "surface-container-low": "#f2f4ee",
  "surface-container": "#ecefe8",
  "surface-container-high": "#e6e9e3",
  "surface-container-highest": "#e1e3dd",
  "surface-dim": "#d8dbd5",
  "on-surface": "#191d19",
  "on-surface-variant": "#404941",
  "outline": "#707970",
  "outline-variant": "#c0c9be",
  "inverse-surface": "#2e312d",
  "inverse-on-surface": "#eff2eb",
  "inverse-primary": "#93d6a0",
  "surface-tint": "#2a6a3f",
  "error": "#ba1a1a",
  "on-error": "#ffffff",
  "error-container": "#ffdad6",
  "background": "#f8faf4",
  "on-background": "#191d19",
  "surface-variant": "#e1e3dd",
  // fixed variants omitted for brevity — see DESIGN.md
}
```

### Typography
Two font families loaded from Google Fonts:
- **Noto Serif** (400/600/700/900) — all headings (`h1`–`h3`)
- **Plus Jakarta Sans** (400/500/600/700) — body, labels, buttons, UI

```js
fontFamily: {
  "h1": ["Noto Serif"], "h2": ["Noto Serif"], "h3": ["Noto Serif"],
  "body-lg": ["Plus Jakarta Sans"], "body-md": ["Plus Jakarta Sans"],
  "label-caps": ["Plus Jakarta Sans"], "button": ["Plus Jakarta Sans"]
}
fontSize: {
  "h1":         ["48px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
  "h2":         ["36px", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" }],
  "h3":         ["28px", { lineHeight: "1.4", letterSpacing: "0em",     fontWeight: "600" }],
  "body-lg":    ["18px", { lineHeight: "1.6", letterSpacing: "0em",     fontWeight: "400" }],
  "body-md":    ["16px", { lineHeight: "1.6", letterSpacing: "0em",     fontWeight: "400" }],
  "label-caps": ["12px", { lineHeight: "1.2", letterSpacing: "0.1em",   fontWeight: "700" }],
  "button":     ["15px", { lineHeight: "1",   letterSpacing: "0.02em",  fontWeight: "600" }],
}
```

### Spacing & Border Radius
```js
spacing: {
  "unit": "8px",          // base grid unit
  "gutter": "24px",
  "margin-mobile": "16px",
  "margin-desktop": "64px",
  "container-max": "1280px",
  "section-gap": "120px"  // between major page sections
}
borderRadius: {
  DEFAULT: "0.25rem", "lg": "0.5rem", "xl": "0.75rem", full: "9999px"
}
```

### Icons
`Material Symbols Outlined` via Google Fonts CDN (`wght,FILL@100..700,0..1`).

### Visual Rules
- **Elevation**: soft diffused shadows with `#004B23` at 5–10% opacity tint; no heavy borders
- **Glassmorphism**: nav bars and image overlays use `backdrop-blur-[20px]` + semi-transparent white
- **Hover**: `scale-[1.02]` + slightly larger shadow radius
- **Images**: always `rounded-lg` or `rounded-xl`, never sharp corners
- **Premium CTAs** ("Book Now"): may use Warm Gold accent with dark text

## Planned Application Architecture

When scaffolding the Next.js app, the four pages from `_1.md` map to:

| Route | Demo | Description |
|-------|------|-------------|
| `/` | `_2_code.html` | Landing: brand + product line entry points |
| `/planner` | `_5_code.html` | AI Trip Planner: multi-step form, lead capture |
| `/golf` | `_3_code.html` | Golf specialty: course showcase, premium packages |
| `/trust` | `_4_code.html` | Credentials: diplomatic cases, fleet gallery |

Conversion funnel: Douyin live → QR code → `/planner` form → human sales close.

The planner form is the primary conversion asset and should be treated as the highest-priority page.
