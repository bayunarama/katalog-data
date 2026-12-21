# Fusion — Style Reference
> A desktop-first, token-driven enterprise UI system — scalable, semantic, and productivity-optimized.

**Theme:** light (dark supported) · **Font:** Inter · **Radius:** 4px / 6px · **Density:** standard

---

## Color Architecture

Two-layer system: **Base Palette → Semantic Tokens → UI**.  
UI must always use semantic tokens — never raw base values.

### Base Palette (`--base-{color}-{stop}`)

Each color has a 9-stop ramp from 50 (lightest) to 900 (darkest). CSS pattern: `--base-{color}-{stop}`.

Example: `--base-primary-50`, `--base-primary-500`, `--base-primary-900`

### Semantic Tokens (`--{color}-{grade}`)

Each brand/state color maps base palette stops into 5 functional grades:

| Grade | Role |
|-------|------|
| `light` | Badge backgrounds, subtle hover fills |
| `soft` | Muted indicators, border accents, chart area fills |
| `base` | Primary action color, default state, chart lines |
| `bold` | Hover/active emphasis, text on light backgrounds |
| `deep` | High-contrast text, deep emphasis |

CSS pattern: `--{color}-{grade}` → `var(--base-{color}-{stop})`

#### Surface & Structure

| Token | Light | Dark |
|-------|-------|------|
| `bg.primary` → `--bg-primary` | neutral.50 | neutral.50 |
| `bg.secondary` → `--bg-secondary` | neutral.100 | neutral.100 |
| `border.primary` → `--border-primary` | neutral.200 | neutral.200 |
| `border.secondary` → `--border-secondary` | neutral.300 | neutral.400 |

#### Text

| Token → CSS var | Light | Dark |
|-----------------|-------|------|
| `text-color.primary` → `--text-color-primary` | neutral.900 | neutral.900 |
| `text-color.secondary` → `--text-color-secondary` | neutral.700 | neutral.700 |
| `text-color.placeholder` → `--text-color-placeholder` | neutral.500 | neutral.600 |
| `text-color.disabled` → `--text-color-disabled` | neutral.400 | neutral.500 |
| `text-color.on-accent` → `--text-color-on-accent` | neutral.50 | neutral.50 |

#### Brand Tokens (primary · secondary · tertiary · quaternary · quinary)

Each brand has 5 grades: `light / soft / base / bold / deep`  
CSS pattern: `--{brand}-{grade}` (e.g. `--primary-base`, `--secondary-soft`)

Dark mode inversion: light↔deep, soft↔bold, base maps to different stop.

#### State Tokens (success · warning · error · info)

Same 5-grade pattern: `--{state}-{grade}` (e.g. `--success-base`, `--error-light`)

Grade usage:
- `light` → badge background
- `soft` → muted indicator, hover
- `base` → primary state color, icon
- `bold` → emphasis, text on light bg
- `deep` → high-contrast text

**Rules:** Never use base colors directly. State colors are for status only — not chart series.

---

## Typography

Font: **Inter** — single typeface across the entire system.

| Role | CSS var |
|------|---------|
| Display | `--text-display` (56px) |
| H1–H6 | `--text-h1` → `--text-h6` |
| Body | `--text-body-lg` (16px), `--text-body-md` (15px), `--text-body-sm` (14px) |
| Label | `--text-label-lg` (14px), `--text-label-md` (13px), `--text-label-sm` (12px) |

Weights: `font-regular` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700)

Defaults: body → `leading-normal`, headings → `leading-tight` + `tracking-normal`.

---

## Spacing

Base unit: 8px (`--space-2`). CSS vars: `--space-1` (4px) through `--space-10` (40px) with half-step increments.

Default: card padding `p-6`, element gap `gap-2` to `gap-3`, section gap `gap-6`.

---

## Iconography

- Style: Regular (default) · Bold (emphasis) · Fill (status, limited)
- Color: default → `--text-color-secondary` · active → `--primary-base` · disabled → `--text-color-disabled`
- Size: inline 16px · default 20px · emphasis 24px
- Never mix libraries. Never use emojis. Never use decorative icons.

---

## Components

| Component | Background | Border | Text | Padding | Radius |
|-----------|-----------|--------|------|---------|--------|
| Primary Button | `--primary-base` | — | `--text-color-on-accent` | 8×12px | `--radius-md` |
| Border Button | transparent | `--border-primary` | `--text-color-primary` | 8×12px | `--radius-md` |
| Ghost Button | none | none | `--primary-base` | — | — |
| Input | `--bg-secondary` | `--border-primary` (focus: `--primary-base`) | — | 8×12px | `--radius-md` |
| Card | `--bg-primary` | `--border-primary` + `shadow-sm` | — | 24px | `--radius-lg` |
| Badge | `--{state}-light` | — | `--{state}-bold` | compact | `--radius-sm` |

---

## Data Visualization

Charts must be structured, dense, analytical. No 3D, no skeuomorphic, no decorative effects.

### Chart Color Mapping

| Series | CSS var |
|--------|---------|
| 1 | `--primary-base` |
| 2 | `--secondary-base` |
| 3 | `--tertiary-base` |
| 4 | `--quaternary-base` |
| 5 | `--quinary-base` |

Area fills use `-soft` stop at 15–20% opacity. Max 5 series. Never use state colors as data series.

---

## Metric Cards

- NEVER use colored borders (brand/state) on metric cards
- Default border: `--border-primary` (neutral structural)
- Hierarchy via typography, spacing, iconography — not color

---

## Dark Mode

- Dark → `<html class="dark">` · Light → no class
- Every page **must** include a dark/light toggle button
- Base palette values invert (50↔900)
- Semantic tokens re-map to maintain visual meaning
- Never hardcode light-only or dark-only colors
- Elevation = surface layering + subtle shadow (shadow+border paired)

---

## Responsive

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 640px | 1-column, stacked |
| Tablet | 640–1024px | 1–2 columns |
| Desktop | > 1024px | 2–4 columns, sidebar + content |

Use flex/grid. No fixed widths. No horizontal scroll.

---

## Surfaces & Elevation

2-step surface stack: `--bg-secondary` (canvas) → `--bg-primary` (card).  
Elevation defined by surface color steps + subtle shadow — never shadow alone without border.

---

## shadcn/ui Aliases

| shadcn var | Fusion token |
|-----------|-------------|
| `--background` | `--bg-primary` |
| `--foreground` | `--text-color-primary` |
| `--primary` | `--primary-base` |
| `--primary-foreground` | `--text-color-on-accent` |
| `--secondary` | `--secondary-base` |
| `--muted` | `--bg-secondary` |
| `--muted-foreground` | `--text-color-secondary` |
| `--destructive` | `--error-base` |
| `--border` | `--border-primary` |
| `--ring` | `--primary-base` |
| `--chart-1` → `--chart-5` | `--primary-base` → `--quinary-base` |

---

## Rules Summary

- Use semantic tokens only — never raw base palette values in components
- Two-layer color system: base palette (50–900) → semantic grades (light/soft/base/bold/deep)
- Surface stack: 2-step maximum per view
- Single typeface — weight drives hierarchy
- Radius: `rounded-md` on buttons/inputs, `rounded-lg` on cards
- Shadow always paired with border on elevated surfaces
- Primary color: use sparingly — only CTAs, active states, key callouts
- Dark mode toggle: required on every page
- Responsive: required on every page
- HEX only — never use OKLCH in output
