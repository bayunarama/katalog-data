# RAHA — Style Reference

> Raha is a public-budget reading room: warm paper, deep forest ink, and one copper line for anything that needs attention — calm, institutional, evidence-first.

**Theme:** system (light default, dark available)

Raha is built for people who read budgets for a living — analysts, planners, auditors. The canvas is a warm off-white paper tone (`#FAF8F3`) with white cards floating on it; there is no glass, no gradient, no glow. Exactly two surface steps are permitted: canvas and card. Depth is a 1px warm border plus an almost invisible shadow — nothing lifts more than 2px off the page. Hierarchy comes from weight and scale in a single sans family, never from color: color is reserved for state (a copper severity flag, a mint confirmation, a slate informational mark). The primary green (`#0E3B2E`) is the institution itself — it appears in the sidebar, the active pill, and the one primary action per screen, and almost nowhere else. Numbers are the content: every figure is tabular, right-aligned, and set at a clearly larger weight than its label. The target emotion is *trust through legibility* — a document you can audit line by line, not a dashboard that performs.

---

## Colors

> Hex values listed for reference only. Never hardcode in implementation — always use the Tailwind token.

> **Token provenance:** every hex in this file was sampled from the RAHA — Rencana Anggaran 2027 reference screen (18 Nov 2026) and then normalised into 10-stop ramps by the design-system builder. No third-party palette was copied.

> Every color token has a companion `-fg` foreground token for text placed directly on that background. Pattern: `bg-{token}` → `text-{token}-fg`. Example: `bg-primary text-primary-fg`, `bg-error-light text-error-light-fg`.

### Surface

| Name | Hex | Tailwind Token | Role |
|------|-----|----------------|------|
| Kertas | `#FAF8F3` | `bg-background-primary` | Main page canvas — warm paper the whole document sits on |
| Kertas Gelap | `#F4F0E7` | `bg-background-secondary` | Inset surfaces: filter bar, totals row, table header strip |
| Putih Dokumen | `#FFFFFF` | `bg-card` | Cards, stat blocks, table container, popovers |
| Hijau Rimba | `#0C3A2D` | `bg-sidebar` | Sidebar container and the active segmented pill |
| Garis Hangat | `#E7E2D6` | `border-border-primary` | Every hairline: cards, rows, dividers, inputs |
| Garis Tegas | `#D5CEBE` | `border-border-secondary` | Emphasis borders, hovered inputs, focus-adjacent edges |

### Brand

| Brand | Name | Base Hex | Token Prefix | Role |
|-------|------|----------|--------------|------|
| Primary | Hijau Rimba | `#0E3B2E` | `primary-*` | Sidebar, active pill, primary action — the institution's ink |
| Secondary | Mint Arsip | `#4E9C7A` | `secondary-*` | Confirmed/complete states, upload icon tiles, positive progress |
| Tertiary | Tembaga Temuan | `#C2622B` | `tertiary-*` | Severity flags, finding counts, attention bars — the only warm alarm |
| Quaternary | Biru Berkas | `#3E6C9A` | `quaternary-*` | Document/programmatic accents, chart series 3 |
| Quinary | Kuningan | `#B08948` | `quinary-*` | Reference-data accents, chart series 5, archival tags |

Token usage pattern: `bg-{brand}-{stop}` / `text-{brand}-{stop}` / `border-{brand}-{stop}` / `text-{brand}-{stop}-fg`

The `-fg` suffix denotes the foreground (text) color intended for use **on top of** that background stop — e.g. `text-primary-fg` is the text color on `bg-primary`, `text-primary-light-fg` is text on `bg-primary-light`.

Example: `bg-primary text-primary-fg`, `bg-secondary-light text-secondary-light-fg`, `border-tertiary-soft`

Palette harmony: **analogous green core + split-complement copper** (hijau → mint → tembaga). Green carries trust, copper carries findings, slate and brass stay in the data layer.

#### Neutral Colors

`bg-neutral-light / soft / base / bold / deep` — same pattern. Each stop has a matching `text-neutral-{stop}-fg` foreground token.

The neutral ramp is **warm**, not gray: `#FFFFFF → #FAF8F3 → #F3EFE6 → #E7E2D6 → #C9C4B8 → #9A9C93 → #73786E → #545A50 → #333A33 → #1B211C`. Never substitute a cool gray — the paper warmth is the identity.

### State Colors (bg / text / border)

| State | Grades |
|-------|--------|
| success | `*-success-light / soft / base / bold / deep` |
| error | `*-error-light / soft / base / bold / deep` |
| warning | `*-warning-light / soft / base / bold / deep` |
| info | `*-info-light / soft / base / bold / deep` |

| State | Role |
|-------|------|
| `success-*` | Positive trend indicators, completed status, success toasts |
| `error-*` | Danger/destructive actions, critical alerts, error badges, form validation |
| `warning-*` | Caution states, elevated thresholds, degraded performance indicators |
| `info-*` | Informational states, neutral data callouts, help text emphasis |

Raha rule: **severity is a state, not a brand**. A "tinggi" (high) flag uses `bg-tertiary-light text-tertiary-bold` with a `bg-tertiary` dot — copper, never red. Red is reserved for destructive actions only.

### Text

| Token | Hex | Role |
|-------|-----|------|
| `text-font-primary` | `#1B211C` | Default text — body, headings, table data |
| `text-font-secondary` | `#5A6459` | Muted copy, captions, table headers, helper labels |
| `text-font-placeholder` | `#8A9287` | Input placeholder text |
| `text-font-disabled` | `#B4BBB0` | Disabled input and control labels |
| `text-font-on-accent` | `#FFFFFF` | Text on filled `primary` or accent backgrounds |

Contrast: primary text 15.4:1 on canvas, secondary 5.8:1, placeholder 3.0:1 (large/secondary only). Never set body copy in `text-font-placeholder`.

---

## Typography

### Public Sans — one family, weight carries the hierarchy

Public Sans is a neutral, slightly condensed civic grotesque: it reads like an official document without shouting, and its wide weight range (400–800) lets a single family separate label, value and total. Numerals are tabular by default in implementation (`font-variant-numeric: tabular-nums`), which is non-negotiable for budget columns. There is no display serif in the product, so hierarchy is achieved purely by size, weight and letter-spacing.

- **Substitute:** Public Sans (Google Fonts) → `system-ui, -apple-system, 'Segoe UI', sans-serif`
- **Weights:** `font-regular` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700)
- **Base size:** `text-body-lg` (16px) with 14px (`text-body-sm`) as the working UI size
- **Line height:** `leading-tight` (1.15) at display sizes, `leading-normal` (1.5) at body sizes
- **Letter spacing:** `tracking-tight` (-0.02em) for h1–h2, `tracking-normal` for body, `tracking-widest` (0.12em) for uppercase column labels

### Font Family Tokens

| Token | Font | Digunakan untuk |
|-------|------|-----------------|
| `font-sans` | Public Sans | Body, UI copy, labels, inputs, headings, metrics |
| `font-serif` | Public Sans | Reserved — Raha is single-family; do not introduce a serif |
| `font-mono` | IBM Plex Mono | Kode rekening, ID dokumen, literal JSON, timestamps |

### Type Scale

| Role | Size Token | Size | Weight Token | Line Height Token |
|------|-----------|------|--------------|-------------------|
| Caption / badge | `text-label-sm` | 12px | `font-regular` | `leading-snug` |
| Label | `text-label-md` | 13px | `font-medium` | `leading-snug` |
| Body small | `text-body-sm` | 14px | `font-regular` | `leading-normal` |
| Body | `text-body-lg` | 16px | `font-regular` | `leading-relaxed` |
| Subheading | `text-h6` | 15px | `font-semibold` | `leading-snug` |
| Heading small | `text-h5` | 16px | `font-semibold` | `leading-tight` |
| Heading | `text-h4` | 18px | `font-bold` | `leading-tight` |
| Metric | `text-h2` | 28px | `font-bold` | `leading-tight` |
| Display | `text-display` | 52px | `font-bold` | `leading-none` |

Page title in the reference screen is `text-h1` (34px / 700 / `tracking-tight`). Metric values use `text-h2` at `tracking-tight`.

---

## Spacing & Layout

**Base unit:** `spacing-2` (8px)

**Density:** compact

- **Page width:** `max-w-[1600px] mx-auto` inside `<main>`; the table panel may exceed it on ultra-wide screens
- **Section gap:** `gap-6` between page header, metric row and data panel
- **Card padding:** none on container — padding lives on card header (`px-6 py-4`) and card body (`px-6 py-4`)
- **Element gap:** `gap-3` (filters), `gap-2` (badges), `gap-4` (stat cards)
- **Sidebar width:** 228px expanded / 64px collapsed

---

## Components

### Primary Button
**Role:** Main CTA — Save, Confirm, Apply filter, Export

`bg-primary text-primary-fg font-sans text-body-sm font-semibold px-4 py-2 rounded-full`

Hover → `hover:bg-primary-600`. Focus → `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2`. Active → `active:bg-primary-700`. Never place a primary button inside a table row — row-level actions are border buttons.

### Border Button
**Role:** Secondary actions, cancel, adjacent controls

`bg-card border border-border-primary text-font-primary text-body-sm font-medium px-4 py-2 rounded-full`

Hover → `hover:bg-background-secondary hover:border-border-secondary`. Disabled → `disabled:text-font-disabled disabled:bg-background-secondary`. Height is identical to the primary button (36px) so the header row stays on one baseline.

### Destructive Button
**Role:** Delete, remove, terminate operations

`bg-error text-white text-body-sm font-semibold px-4 py-2 rounded-full`

Hover → `hover:bg-error-bold`. Use only for irreversible actions, always with a confirmation step. Not used anywhere in the Rencana Anggaran reading flow.

### Ghost Button
**Role:** Inline tertiary actions, icon-only controls

`text-font-secondary text-body-sm font-medium rounded-md px-2 py-1` — no background, no border. Hover → `hover:bg-background-secondary hover:text-font-primary`. Icon-only ghost buttons must carry `aria-label`.

### Segmented Button / Timeframe Toggle
**Role:** Mutually exclusive filter or timeframe selection — a group of inline buttons where exactly one is active at a time

Base (inactive): `px-3 py-1.5 text-label-md font-medium text-font-secondary`

Active: `px-3 py-1.5 text-label-md font-semibold bg-primary text-primary-fg`

The group is wrapped in `bg-background-secondary border border-border-primary rounded-full p-1 gap-1`; each segment is `rounded-full`, so the active pill has a 20px inset from the group edge. In the reference screen this is used for **Per OPD / Per Kategori** and **Tabel / Tren per tahun**. The active fill is always `primary`; never use an outline-only active state.

### Panel Card
**Role:** Stat blocks, data tables, form sections, widget containers

Container: `bg-card border border-border-primary rounded-lg shadow-sm` — no padding on the container itself.

Card header: `px-6 py-4` — no border-b by default; add `border-b border-border-primary` only when the panel header sits above a scrolling body (the data panel does).
Card body: `px-6 py-4`
Card footer: `px-6 py-3 border-t border-border-primary bg-background-secondary`

**Analytical panel header (data panel variant)** — the header is part of the story, not a label:

- Background: `linear-gradient(180deg, secondary-lightest, card)` (mint wash → paper) with `border-b border-border-primary`; padding `12px 18px`.
- Left cluster: a 32px `rounded-md bg-card border` glyph tile in `text-primary`, then a title row: `h2` **16.5px/800 `text-primary`** with tracking `-.025em` — deliberately heavier and greener than every other heading on the page — followed by a count badge (`37 OPD`, 10px/700 pill on card bg, `text-primary`) and a one-line summary: `Rp3,34 T usulan 2027 · 751 perlu review · 38 temuan tinggi` — figures at 700, the two finding counts prefixed by 5px severity dots (quinary for review, tertiary for findings).
- Right cluster: the segmented `Tabel / Tren per tahun` control, `ml-auto`.

Shadow is `shadow-sm` only (`0 1px 2px rgb(24 32 26 / .04), 0 2px 6px -2px rgb(24 32 26 / .05)`). Never use `shadow-lg` on a resting card.

### Metric Block
**Role:** Key KPI callouts — counts, percentages, status numerics

Large numeral: `text-h2 font-bold tracking-tight text-font-primary tabular-nums`. Label above: `text-label-md font-medium text-font-secondary` (uppercase, `tracking-wider`, 11px in the reference screen). Supporting line: `text-label-sm text-font-secondary`. Each metric sits in a Panel Card and opens with a 40px icon tile (`rounded-md bg-secondary-light text-secondary-bold`); the four tiles in the metric row use secondary / quaternary / quinary / tertiary in that order to signal *coverage → value → review → findings*.

### Data Table
**Role:** Structured tabular data — the primary information display organism

- Header row: `text-label-sm font-semibold text-font-secondary uppercase tracking-wider`, right-aligned for numeric columns, `border-b border-border-primary`, padding `9px 8px` (compact density)
- Grouped header: a single header row per year; the year holds a dotted-underline sublabel (`KUA PPAS`, `s.d. 12 Nov 2026`)
- Body rows: `text-[12px] text-font-primary`, padding `9px 8px`, row height **66–68px** (2-line cells) / 84px when the OPD name wraps
- Primary cell: OPD name `font-semibold text-[11.8px]`, metadata below in `text-label-sm text-font-placeholder` (`944 item · 11 prog · 23 keg · 49 sub · v1`)
- LRA cells: amount on line 1 (`12px/500`), realisation on line 2 at `9.5px/1.2` (`Rp440,9 M · 93,4%`, realisasi amount in `600 text-font-secondary`) — the footnote states that the small line is realisation, so the cells stay narrow enough for three year columns
- Row dividers: `1px border-border-primary`; hover `color-mix(in srgb, muted 55%, card)`
- Selected row: `border-l-2 border-primary`
- Totals row: `bg-background-secondary font-semibold border-t border-border-primary`, padding `10px 8px`
- Findings cell (Temuan AI): **two lines only** — severity chip (`11 tinggi`) and one 9.3px summary line (`110 sedang · 119 rendah · 216 item`). No progress bar, no second meta line: the chip carries severity, the summary carries the rest.
- Never zebra-stripe — dividers are enough and stripes fight the paper texture.

**Focus column (Usulan 2027)** — one numeric column is the subject of the screen and is tinted so the eye lands on it before scanning left or right:

- `thead th / tbody td / tfoot td:nth-child(2)` share `background: secondary-lightest` (light) with 1px inset vertical rules (`color-mix` of border) so the band reads as a column, not a zebra stripe
- Header cell gets an extra top-down wash (`secondary-lighter → secondary-lightest`) and `text-secondary-bold`
- The money value is pushed to `13px/700 text-secondary-bold`; hover deepens the tint instead of replacing it
- Totals-row tint uses the solid `secondary-lightest`, not a translucent overlay

**Column visibility control** — every dense table ships a `Kolom` trigger (columns glyph + label + count + chevron) at the right end of the filter row, `ml-auto`:

- Trigger: 36px `rounded-md bg-card border border-border-primary`; open state swaps to `border-primary bg-secondary-lightest` and the count pill inverts to `bg-primary text-on-primary`
- Menu: 248px card, `rounded-xl border shadow-lg`, `top: calc(100% + 6px); right: 0`, `z-40`; items are 12px checkbox rows with `hover:bg-muted`
- Locked column (OPD) is disabled with a `KUNCI` tag; the focus column carries a `FOKUS` tag
- Footer: three 26px preset buttons — `Ringkas` (OPD + Usulan + Review + Temuan), `LRA saja`, `Semua` — plus `Tampilkan semua` in the menu header
- Hiding a column collapses its `<col>` to `width: 0` and the cells to `width/padding/border: 0` + `visibility: hidden` — **never `display: none` on cells**, because a fixed table layout then remaps the remaining cells to the wrong columns
- Close on outside click and `Escape`; selection persists per session in `localStorage`.

### Sidebar / Nav
**Role:** Primary navigation container

`bg-sidebar text-sidebar-foreground w-[228px] border-r border-sidebar-border` — fixed, full height, no shadow.

- Section label: `text-label-sm uppercase tracking-widest text-primary-300/80` (WORKSPACE, ADMINISTRASI)
- Nav links inactive: `text-body-sm font-medium text-primary-200 hover:bg-sidebar-accent/60 rounded-md px-3 py-2`
- Nav links active: `bg-sidebar-accent text-white font-semibold rounded-md` plus a 2px mint left indicator (`border-l-2 border-sidebar-primary`)
- Brand block: mint rounded square logo mark (40px) + `RAHA` wordmark at 22px/700 + tagline `text-label-sm text-primary-200`
- Footer: utility link (`Panduan`) and the signed-in block — 32px avatar, name `text-body-sm font-semibold`, unit `text-label-sm text-primary-200`, logout icon button

### Badge / Status Chip
**Role:** Inline state labels — semantic states and categorical brand labels

Base classes applied to every badge regardless of variant: `text-label-sm font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1.5`

Two styles:

**Accent** (muted bg — use for subtle in-table or inline states):

| Variant | Classes |
|---------|---------|
| Primary / active | `bg-primary text-primary-fg font-medium` |
| Secondary | `bg-secondary-light text-secondary-bold font-medium` |
| Tertiary | `bg-tertiary-light text-tertiary-bold font-medium` |
| Quaternary | `bg-quaternary-light text-quaternary-bold font-medium` |
| Quinary | `bg-quinary-light text-quinary-bold font-medium` |
| Success | `bg-success-light text-success font-medium` |
| Error | `bg-error-light text-error-bold font-medium` |
| Warning | `bg-warning-light text-warning-bold font-medium` |
| Info | `bg-info-light text-info font-medium` |
| Neutral | `bg-neutral-soft text-font-secondary font-medium` |

Severity chips carry a 6px dot (`bg-current`, `rounded-full`) before the label — "tinggi" is copper, "sedang" and "rendah" are plain text with no pill at all.

**Filled** (solid bg — use for prominent standalone badges):

| Variant | Classes |
|---------|---------|
| Primary | `bg-primary text-primary-fg font-medium` |
| Secondary | `bg-secondary text-primary-fg font-medium` |
| Tertiary | `bg-tertiary text-primary-fg font-medium` |
| Quaternary | `bg-quaternary text-primary-fg font-medium` |
| Quinary | `bg-quinary text-primary-fg font-medium` |
| Success | `bg-success text-primary-fg font-medium` |
| Error | `bg-error text-white font-medium` |
| Warning | `bg-warning text-white font-medium` |
| Info | `bg-info text-primary-fg font-medium` |

### Input Field
**Role:** All form inputs, search fields, filter controls

`bg-card border border-border-primary rounded-md px-3 py-2 font-sans text-body-sm text-font-primary placeholder:text-font-placeholder`

- Focus: `focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30`
- Destructive: `border-error-soft`
- Optional left icon at 16px, `text-font-placeholder`
- Selects mirror the input shell and add a chevron at 16px; height 36px

### Alert / Toast
**Role:** System feedback — success, warning, error, info notifications

| Variant | Classes |
|---------|---------|
| Success | `bg-success-light border-success-soft text-success` |
| Error | `bg-error-light border-error-soft text-error` |
| Warning | `bg-warning-light border-warning-soft text-warning` |
| Info | `bg-info-light border-info-soft text-info` |

Title: `text-body-lg font-semibold`. Body: `text-body-sm font-regular text-font-secondary`. Semantic icon at 20px, inline left. Footnote notes in the reference screen use the info variant without a fill — icon + `text-label-sm text-font-secondary`.

### Tab Bar
**Role:** In-panel content switching — Overview / Details / History

- Active: `bg-primary text-primary-fg rounded-full px-3 py-1.5 text-label-md font-semibold`
- Inactive: `text-font-secondary font-medium rounded-full px-3 py-1.5 hover:bg-background-secondary`

Pill, not underline — the panel already carries a header rule and an underline would double it. Spacing: `py-1 gap-1` inside a `bg-background-secondary rounded-full p-1` shell.

### Header / Top Bar
**Role:** Global page-level nav strip

`bg-card border-b border-border-primary h-14 px-6`

- Left: context label — `RAHA · Rencana Anggaran 2027` at `text-label-sm font-semibold text-font-secondary` with the app name in `text-font-primary`
- Center: nothing — the header is a locator, not a search surface
- Right: theme toggle (segmented, 32px tall) + 32px avatar circle `bg-primary text-primary-fg text-label-sm font-semibold`

---

## Do's and Don'ts

### Do
- Use `bg-card` for all card and panel surfaces, `bg-sidebar` for sidebar/nav containers — semantic aliases express intent.
- Apply `primary` exclusively to primary actions, active states, and key data highlights.
- Set figures with `tabular-nums` and right-align every numeric column, including the header label.
- Cap radius at `rounded-lg` (14px) for containers and `rounded-full` for pills, chips and buttons; inputs stay at `rounded-md` (10px).
- Use Lucide-style 1.75px stroke icons at 16/18/20px; icon tiles are 40px with `rounded-md`.
- Keep at most three background tones per view: canvas, card, inset (`bg-background-secondary`).
- Use `text-font-secondary` for all secondary text — captions, table headers, label copy, placeholder text.
- Use `font-mono` only for account codes and identifiers, never for headline figures.

### Don't
- Don't use `primary` as a card background, decoration, or repeated highlight — scarcity is its power.
- Don't use `rounded-xl`/`rounded-2xl`/`rounded-3xl` on cards — 14px is the maximum container radius.
- Don't introduce a second typeface, condensed display font, or all-caps body text.
- Don't use `shadow-md` or heavier on resting surfaces; only modals and dropdowns may exceed `shadow-sm`.
- Don't use color for decorative purposes — every color must encode a semantic or functional state.
- Don't place body text at `text-label-sm` or below — compact density is achieved through spacing and weight hierarchy.
- **Never use Tailwind opacity modifiers on color tokens** (`bg-error/15`, `bg-primary/10`, `border-primary/30`, etc.) — these bypass the design system. Always use the designated semantic scale instead: `bg-error-light`, `bg-primary-soft`, `border-error-soft`, etc. If a semantic token doesn't exist, add one to `variable.css` first.

---

## Elevation

All depth is expressed through background color steps and one hairline — shadows are a whisper, never a lift.

| Level | Tailwind Classes | Notes |
|-------|-----------------|-------|
| Canvas | `bg-background-primary` | Warm paper base, never a card background |
| Card | `bg-card border border-border-primary shadow-sm` | Stat blocks, panel containers, modals |
| Inset | `bg-background-secondary` | Filter bar, table header, totals row |
| Sidebar | `bg-sidebar` | Sidebar only — no border on the right, the tone change is the edge |
| Row hover | `hover:bg-muted` | Ephemeral state on table rows and nav links |
| Active nav | `bg-sidebar-accent text-white` + mint left indicator | Persistent active-link surface |
| Input focus | `focus:border-primary` + 2px `ring-primary/30` | Border change first, ring second, no glow |
| Modal overlay | `bg-neutral-900/40` | Backdrop behind dialogs |

---

## Surfaces

| Surface | Token | Notes |
|---------|-------|-------|
| Canvas | `bg-background-primary` | Page background — all panels sit on this |
| Card | `bg-card` | Cards, stat blocks, widget containers, modals |
| Sidebar | `bg-sidebar` | Deep forest nav container — light mode too |
| Muted / hover | `bg-muted` (`#F4F0E7`) | Table row hover, nav hover, inset strips |
| Active nav fill | `bg-sidebar-accent` (`#14503C`) | Behind the active sidebar item |
| Accent wash | `bg-primary-light` (`#F4F8F7`) | Mint confirmation wash, selected chips |

Dark mode inverts the paper: canvas `#0B1210`, card `#121B17`, inset `#0F1714`, borders `#23312B`, text `#EDF2EC`. The sidebar darkens to `#081210` and the primary accent lifts to `#4CC7A0` so it stays legible on ink.

---

## Layout

The app is a two-column shell: a 228px fixed sidebar in deep green and a scrolling main column. The top bar is 56px, white, with a single bottom hairline; it holds the context label at the left and the theme toggle plus avatar at the right — no search, no breadcrumb trail. Main content is padded `32px` on desktop and `20px` on mobile, with `24px` between the page header, the metric row and the data panel. The metric row is a 4-column grid (`grid-cols-4`, `gap-4`) that collapses to 2 columns below 1024px and 1 column below 640px. The data panel is a single card: header (title + segmented control), filter strip (search + two selects), scrollable table, totals row, and a pagination footer. The table is `w-full table-fixed` with percentage columns — OPD 24%, usulan 11%, each LRA year 10%, review 8%, findings 22%, action 6% — and never scrolls horizontally above 1024px. Charts live inside cards, never bare on the canvas, and always share the card's `px-6 py-4` rhythm.

**Page width rule:**
- **Full width** — pages with large map canvas (Mapbox, geospatial, fullscreen chart). No max-width on `<main>` or content wrapper.
- **Max-width** — all other pages (dashboard, analytics, report, metrics, alerts, tables). Wrap main content with `max-w-[1600px] mx-auto w-full` inside `<main>`; header remains full-width.

---

## Chart & Data Visualization Colors

The five brand ramps serve as the categorical color sequence for charts and data series. Always use the base stop for the active data line/bar, `-soft` for area fills and backgrounds.

| Series | Token | Alias | Role |
|--------|-------|-------|------|
| Series 1 | `primary` | `chart-1` | Usulan 2027 — the dominant series |
| Series 2 | `tertiary` | `chart-2` | Temuan / findings — the attention series |
| Series 3 | `quaternary` | `chart-3` | LRA realisation, comparison year |
| Series 4 | `secondary` | `chart-4` | Progress / completion |
| Series 5 | `quinary` | `chart-5` | Reference and categorical grouping |

Area fill under a line: use the `-soft` stop as a flat token (do not add opacity modifiers).
Grid lines and axis labels: `border-border-primary` / `text-font-secondary`.
Progress bars inside table cells: track `bg-neutral-200` (`#F3EFE6`), fill `bg-tertiary` for findings and `bg-secondary` for completion, height 4px, `rounded-full`.

---

## Similar Brands

- **UK Government Digital Service (GOV.UK Pay / Performance)** — institutional green-black palette, warm paper canvas, weight-only hierarchy.
- **Linear** — single accent discipline and tabular numerics inside dense data surfaces.
- **Stripe Dashboard** — right-aligned monetary columns, table-first information design.
- **Our World in Data** — sober editorial data presentation with restrained categorical colour.
- **Notion** — warm off-white canvas with white panels and a single hairline border.

---

## Screenshot Reference

`preview/rencana-anggaran-2027.html` in this folder is a 1:1 rebuild of the reference screen used to calibrate this system: sidebar nav, top bar, four metric cards, the "Usulan per OPD" panel with grouped year headers, severity chips, finding progress bars and the totals row. Use it as the calibration target for spacing, column widths and badge tones.
