# MailPulse — Style Reference
> Calm editorial control room — soft mist canvas, one crisp white workspace, electric violet for action, mint for health, and warm pastel icon tiles for personality.

**Theme:** light (dark tokens available via .dark)

MailPulse is a newsletter-automation workspace built on a soft neutral canvas (#F3F3F3) with a single white rounded workspace panel floating inside it. Depth comes from hairline borders and one-step surface contrast rather than heavy shadows; only the dark primary CTA carries a glossy vertical gradient and a soft drop shadow. Hierarchy is compact and typographic: Geist semibold titles, 12–13px gray supporting copy, and oversized 24px KPI numerals. Violet (#6F4AF9) is the sole action/active accent, while emerald, amber, and blue appear as semantic status and category signals on pastel tiles. The target emotion is effortless control — a dashboard that feels light, tidy, and immediately scannable.

---

## Colors

> Hex values listed for reference only. Never hardcode in implementation — always use the Tailwind token.

> Every color token has a companion `-fg` foreground token for text placed directly on that background. Pattern: `bg-[token]` → `text-[token]-fg`. Example: `bg-primary text-primary-fg`, `bg-error-light text-error-light-fg`, `bg-success text-success-fg`.

### Surface

| Name | Hex (info) | Tailwind Token | Role |
|------|-----------|----------------|------|
| Mist Canvas | `#F3F3F3` | `bg-background-secondary` | Page canvas and sidebar background — everything sits on this soft neutral |
| Pure White | `#FFFFFF` | `bg-background-primary` | Top bar controls and floating inputs |
| Workspace Panel | `#FFFFFF` | `bg-card` | The large rounded main panel, KPI strip, automation rows, chips |
| Active Row | `#E9E9E9` | `bg-sidebar-accent` | Active sidebar navigation row pill |
| Hairline | `#EAEAEA` | `border-border-primary` | Single border tone: panel, rows, chips, KPI separators, dividers |
| Strong Line | `#D9D9D9` | `border-border-secondary` | Hover borders, toggle-off track, stronger separators |

### Brand

> Each brand ramp has five stops: `light` → `soft` → `base` → `bold` → `deep`. Each stop also has a `-fg` foreground token for text placed directly on that background.

| Brand | Name | Base Hex (info) | Token Prefix | Role |
|-------|------|----------------|--------------|------|
| Primary | Electric Violet | `#6F4AF9` | `primary-*` | Active toggles, KPI icon tile 1, trigger bolt, active states and focus rings — the single action accent |
| Secondary | Pulse Green | `#22C55E` | `secondary-*` | Emails-sent KPI icon tile and positive growth signals |
| Tertiary | Amber Spark | `#F9931F` | `tertiary-*` | Open-rate KPI icon tile, wait-step dots, onboarding and birthday accents |
| Quaternary | Sky Blue | `#4A92FA` | `quaternary-*` | Revenue KPI icon tile, re-engagement tile and trial-ending chip accents |
| Quinary | Soft Lavender | `#8E7BF7` | `quinary-*` | Email-step dots, lavender pastel tiles and secondary violet highlights |

Token usage pattern: `bg-[brand]-[stop]` / `text-[brand]-[stop]` / `border-[brand]-[stop]` / `text-[brand]-[stop]-fg`

The `-fg` suffix denotes the foreground (text) color intended for use **on top of** that background stop — e.g., `text-primary-fg` is the text color on `bg-primary`, `text-primary-light-fg` is text on `bg-primary-light`.

Example: `bg-primary text-primary-fg`, `bg-secondary-light text-secondary-light-fg`, `border-tertiary-soft`

#### Neutral Colors

`bg-neutral-light / soft / base / bold / deep` — same pattern. Each stop has a matching `text-neutral-[stop]-fg` foreground token.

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

### Text

| Token | Role |
|-------|------|
| `text-font-primary` | Default text — body, headings, table data |
| `text-font-secondary` | Muted copy, captions, table headers, helper labels |
| `text-font-placeholder` | Input placeholder text |
| `text-font-disabled` | Disabled input and control labels |
| `text-font-on-accent` | Text on filled `primary` or accent backgrounds |

---

## Typography

### Geist — Geist was chosen for its clean geometric grotesque letterforms, compact widths at 12–14px, and crisp tabular numerals that keep dense automation metrics legible.

- **Substitute:** Geist, Inter, system-ui, -apple-system, 'Segoe UI', sans-serif
- **Weights:** `font-regular` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700)
- **Base size:** `text-body-lg` (13px)
- **Line height:** leading-tight, leading-relaxed
- **Letter spacing:** `tracking-normal` across all sizes

### Font Family Tokens

| Token | Font | Digunakan untuk |
|-------|------|-----------------|
| `font-sans`  | Geist  | Body, UI copy, labels, inputs |
| `font-serif` | Geist | Display, h1–h4, stat numbers |
| `font-mono`  | Geist Mono  | Code, data values, timestamps |

### Type Scale

| Role | Size Token | Size | Weight Token | Line Height Token |
|------|-----------|------|--------------|-------------------|
| Caption / badge | `text-label-sm` | 11px | `font-medium` | `leading-snug` |
| Label | `text-label-md` | 12px | `font-medium` | `leading-snug` |
| Body small | `text-body-sm` | 12px | `font-regular` | `leading-normal` |
| Body | `text-body-lg` | 13px | `font-regular` | `leading-relaxed` |
| Subheading | `text-h6` | 14px | `font-semibold` | `leading-snug` |
| Heading small | `text-h5` | 18px | `font-semibold` | `leading-tight` |
| Heading | `text-h4` | 22px | `font-bold` | `leading-tight` |
| Metric | `text-h2` | 24px | `font-semibold` | `leading-tight` |
| Display | `text-display` | 40px | `font-bold` | `leading-none` |

---

---

## Iconography — Phosphor Fill

**Library:** Phosphor Icons — **Fill weight only**, vendored locally at `assets/phosphor/style.css` + `assets/phosphor/Phosphor-Fill.woff2`.

**Markup**

```html
<i class="ph-fill ph-{name}" aria-hidden="true"></i>
```

**Rules**

- Every icon in MailPulse uses the `ph-fill` weight. Never mix Regular, Bold, Duotone, Thin or Light weights, and never use inline stroke SVGs as UI icons (the relation graph in the Overview view is a data visualization, not an icon).
- Size with CSS `font-size`, not width/height: 10px alias/trigger bolt; 11px chips, delta trend, breadcrumb caret; 12px refresh and breadcrumb separator; 13px sidebar nav, search, sort button, KPI tile glyph, detail chevron; 14px button icons and row menu; 15px bell; 16px KPI menu dots; 17px template strip; 20px row icon tiles; 26px+ empty-state/display icons.
- Color inherits `currentColor`: controls and nav `#6B7280` / `#5B6470`; active nav `#4B5563`; muted icons `#9CA3AF`; trigger/alias-tag bolt `#8B7CF6`; icons inside filled KPI tiles are white; icons inside pastel row tiles use their saturated hue (`#6F4AF9` lavender, `#F9931F` peach, `#4A92FA` blue, `#0FA98A` mint).
- Decorative icons are `aria-hidden="true"`; icon-only buttons always carry `aria-label`.
- Phosphor Fill has no duotone; keep the MailPulse personality by pairing a pastel 35px tile with one saturated Fill glyph, never by stacking two icons.

**Icon Map**

| Area | Usage | Phosphor Fill class |
|---|---|---|
| Breadcrumb | Workspace grid | `ph-squares-four` |
| Breadcrumb | Separator / next | `ph-caret-right` |
| Top bar | Search | `ph-magnifying-glass` |
| Top bar | Notifications | `ph-bell` |
| Sidebar / MailPulse | Overview / Analytics | `ph-squares-four` / `ph-chart-bar` |
| Sidebar / MailPulse | Audience / Subscribers | `ph-user` / `ph-users` |
| Sidebar / MailPulse | Campaigns | `ph-paper-plane-tilt` |
| Sidebar / MailPulse | Content / Reports | `ph-file-text` |
| Sidebar / MailPulse | Engagement | `ph-chart-bar` |
| Sidebar / MailPulse | Revenue | `ph-currency-dollar` |
| Sidebar / MailPulse | Automations | `ph-star` |
| Sidebar / MailPulse | Segments / Integrations | `ph-funnel` |
| Sidebar / MailPulse | Learn | `ph-heart` |
| Sidebar / MailPulse | Help Center / Settings | `ph-warning` / `ph-gear` |
| Sidebar / Katalog | Overview / Katalog | `ph-squares-four` / `ph-file-text` |
| Sidebar / Katalog | Graph relasi | `ph-share-network` |
| Sidebar / Katalog | Ekspor lapisan | `ph-stack` |
| Sidebar / Katalog | Impor JSON | `ph-file-text` |
| Header actions | Templates / Import | `ph-stack` |
| Header actions | New automation / Export | `ph-lightning` |
| KPI strip | Automations | `ph-share-network` |
| KPI strip | Emails sent | `ph-paper-plane-tilt` |
| KPI strip | Open rate | `ph-envelope-simple` |
| KPI strip | Revenue | `ph-bag` |
| KPI strip | Katalog | Bronze `ph-stack`, Silver `ph-users`, Gold `ph-star`, Cakupan `ph-chart-bar` |
| KPI controls | Delta / Refresh / Menu | `ph-trend-up` / `ph-arrows-clockwise` / `ph-dots-three` |
| List header | Sort | `ph-arrows-down-up` |
| Rows / MailPulse | Welcome series | `ph-user-plus` |
| Rows / MailPulse | Paid onboarding | `ph-crown-simple` |
| Rows / MailPulse | Re-engagement | `ph-arrows-clockwise` |
| Rows / MailPulse | Upgrade nudge | `ph-rocket-launch` |
| Rows / MailPulse | Win-back | `ph-hand-heart` |
| Rows / MailPulse | Anniversary | `ph-gift` |
| Rows / Katalog | Person / Organization / Location | `ph-user` / `ph-buildings` / `ph-map-pin` |
| Rows / Katalog | Alias tag bolt | `ph-lightning` |
| Rows / both | Detail / menu | `ph-caret-right` / `ph-dots-three` |
| Template strip | Sparkle / Referral / Birthday / Trial | `ph-sparkle` / `ph-user-plus` / `ph-gift` / `ph-crown-simple` |

---

## Spacing & Layout

**Base unit:** `spacing-2` (8px)

**Density:** comfortable

- **Page width:** conditional — full width for map/canvas pages; `max-w-1280px mx-auto` for all other pages
- **Section gap:** `gap-4`
- **Card padding:** none on container — padding lives on card header (`px-4 py-3`) and card body (`px-4 py-4`)
- **Element gap:** `gap-3`
- **Sidebar width:** 240px expanded / 64px collapsed

---

## Components

### Primary Button
**Role:** Main CTA — Save, Confirm, Apply filter, Export

`bg-primary text-font-on-accent font-sans text-body-sm font-semibold px-4 h-[29px]`

Hover → `hover:bg-primary-bold`. Dark graphite pill with vertical gradient (#585858 → #1A1A1A), white 13px semibold text, 14px `ph-lightning` icon and soft 0 6px 14px rgb(0 0 0 / .18) shadow. Only one per screen: 'New automation'.

### Border Button
**Role:** Secondary actions, cancel, adjacent controls

`bg-background-primary border border-border-primary text-font-primary px-4 h-[29px]`

White pill with 1px #E7E7E7 border, 13px medium #6B7280 text and 14px `ph-stack` icon; e.g. 'Templates'.

### Destructive Button
**Role:** Delete, remove, terminate operations

`bg-error text-font-primary px-4 h-[29px]`

Hover → `hover:bg-error-bold`. Use only for irreversible actions.

### Ghost Button
**Role:** Inline tertiary actions, icon-only controls

`text-primary` — no background, no border. Text-only action such as 'Browse all →' in 13px semibold #18181B with 4px gap to a chevron-right icon.

### Segmented Button / Timeframe Toggle
**Role:** Mutually exclusive filter or timeframe selection — a group of inline buttons where exactly one is active at a time

Base (inactive): `px-2.5 h-7 text-label-sm font-medium border border-border-primary text-font-secondary`

Active: `px-2.5 h-7 text-label-sm font-semibold border border-primary bg-primary text-font-on-accent`

Borders collapse between siblings (`border-left:none` on all but the first). 10px outer well in #F4F4F4 with 3px padding; active pill is white, 8px radius, 1px #E7E7E7 border and soft 0 1px 2px shadow; inactive labels #6B7280 13px regular. The active pill is white with a 1px #E7E7E7 border, 8px radius and soft 0 1px 2px shadow — never violet fill. JS toggles active by swapping classes.

### Panel Card
**Role:** Stat blocks, data tables, form sections, widget containers

Container: `bg-card border border-border-primary` — no padding on the container itself.

Card header: `px-4 pt-4 pb-3` — no border-b by default; add `border-b border-border-primary` only when explicit separation from the body is needed.
Card body: `px-4 py-4`
Card footer: `px-4 py-3 border-t border-border-primary`

The workspace panel is white with a 1px #E7E7E7 border and 12px radius, no shadow. KPI columns and automation rows sit inside with hairline #EDEDED / #ECECEC borders only.

### Metric Block
**Role:** Key KPI callouts — counts, percentages, status numerics

Large numeral: `text-h2 font-bold text-font-primary`. Label above: `text-label-md font-medium text-font-secondary`. Optional trend indicator (arrow icon + delta value) at `text-label-md`: `text-primary` (positive) or `text-error` (negative). Sits inside a Panel Card.

### Data Table
**Role:** Structured tabular data — the primary information display organism

- Header row: `text-label-md font-semibold text-font-secondary`
- Body rows: `text-body-lg font-regular text-font-primary`
- Row dividers: `border-b border-border-primary`
- Row hover: `hover:bg-muted`
- Selected row: `border-l-2 border-primary`

No alternating rows — automation rows are individual 64px white cards with 12px radius, 1px #ECECEC border and 7px vertical gap.

### Sidebar / Nav
**Role:** Primary navigation container

Transparent 240px sidebar on the #F3F3F3 canvas (no right border). Logo row at 40px left / 24px top with a 20px black rounded tile and 15.5px/700 wordmark. Group labels 11.5px uppercase #9CA3AF with 0.06em tracking at x=50px. Rows are 32px high, 10px radius, padding 0 10px, icon 13px #5B6470, gap 3px, label 12.4px/500 #4B5563. Active row is filled #E9E9E9 with #0A0A0A 600 text and no left border. Section dividers are 1px #EAEAEA spanning x=40–228px.

- Nav links inactive: `text-body-lg font-medium text-font-secondary`
- Nav links active: `bg-sidebar-accent text-font-primary font-semibold rounded-[10px]`
- Count badge (18.4k): white pill, 1px #E3E3E3 border, 6px radius, 20px high, 11px/600 #4B5563, flush with the active-row right edge.

### Badge / Status Chip
**Role:** Inline state labels — semantic states and categorical brand labels

Base classes applied to every badge regardless of variant: `text-label-sm font-medium px-1.5 py-0.5`

Two styles:

**Accent** (muted bg — use for subtle in-table or inline states):

| Variant | Classes |
|---------|---------|
| Primary / active | `bg-primary text-font-on-accent font-medium` |
| Secondary | `bg-secondary-light text-secondary-bold font-medium` |
| Tertiary | `bg-tertiary-light text-tertiary font-medium` |
| Quaternary | `bg-quaternary-light text-quaternary font-medium` |
| Quinary | `bg-quinary-light text-quinary font-medium` |
| Success | `bg-success-light text-success font-medium` |
| Error | `bg-error-light text-error-bold font-medium` |
| Warning | `bg-warning-light text-warning font-medium` |
| Info | `bg-info-light text-info font-medium` |
| Neutral | `bg-neutral-soft text-font-secondary font-medium` |

**Filled** (solid bg — use for prominent standalone badges):

| Variant | Classes |
|---------|---------|
| Primary | `bg-primary text-font-on-accent font-medium` |
| Secondary | `bg-secondary text-font-on-accent font-medium` |
| Tertiary | `bg-tertiary text-font-on-accent font-medium` |
| Quaternary | `bg-quaternary text-font-on-accent font-medium` |
| Quinary | `bg-quinary text-font-on-accent font-medium` |
| Success | `bg-success text-font-on-accent font-medium` |
| Error | `bg-error text-font-primary font-medium` |
| Warning | `bg-warning text-font-on-accent font-medium` |
| Info | `bg-info text-font-on-accent font-medium` |

### Input Field
**Role:** All form inputs, search fields, filter controls

`bg-background-secondary border border-border-primary px-3 h-[29px] font-sans text-body-lg font-regular text-font-primary placeholder:text-font-placeholder`

- Focus: `focus:border-primary focus:outline-none`
- Destructive: `border-error-soft`
- Optional left icon at 18px, `text-font-secondary`

### Alert / Toast
**Role:** System feedback — success, warning, error, info notifications

| Variant | Classes |
|---------|---------|
| Success | `bg-success-light border-success-soft text-success` |
| Error | `bg-error-light border-error-soft text-error` |
| Warning | `bg-warning-light border-warning-soft text-warning` |
| Info | `bg-info-light border-info-soft text-info` |

Title: `text-body-lg font-semibold`. Body: `text-body-sm font-regular text-font-secondary`. Semantic icon at 20px, inline left.

### Tab Bar
**Role:** In-panel content switching — Overview / Details / History

- Active: `border-b-2 border-primary text-font-primary font-semibold`
- Inactive: `text-font-secondary font-medium`

Pill segmented tabs: All 6 / Active 4 / Paused 1 / Drafts 1 in a #F4F4F4 well; the active tab is a white raised pill.. Spacing: `h-[29px] gap-0`.

### Header / Top Bar
**Role:** Global page-level nav strip

`bg-background-secondary border-b border-border-primary h-[29px]`

- Left: wordmark or breadcrumb — `text-body-lg font-semibold text-font-primary`
- Center: optional search input
- Right: icon actions (`text-font-secondary`) + Primary Button

---

## Do's and Don'ts

### Do
- Use `bg-card` for all card and panel surfaces, `bg-sidebar` for sidebar/nav containers — semantic aliases express intent.
- Apply `primary` exclusively to primary actions, active states, and key data highlights.
- Use Geist: 18px/600 for the page title, 14px/600 for row titles, 13px/500 for body, 12px/400 for supporting copy, and 24px/600 for KPI numerals.
- Use radius 12px for the main workspace panel, 12px for automation rows, 10px for sidebar active rows and icon buttons, 8px for KPI icon tiles and segmented pills, and full pills for badges, triggers and toggles.
- Use Phosphor Fill (`ph-fill`) at 13–14px in #6B7280 / #5B6470 for sidebar and controls; colored Fill icons appear only inside 20px KPI tiles and 35px pastel row tiles.
- Keep to three surface tones per view: #F3F3F3 canvas, #FFFFFF panel/rows, and #F4F4F4 wells; use #E9E9E9 only for the active sidebar row.
- Use `text-font-secondary` for all secondary text — captions, table headers, label copy, placeholder text.

### Don't
- Don't use `primary` as a card background, decoration, or repeated highlight — scarcity is its power.
- Don't add shadows to KPI cards, automation rows or the workspace panel — use hairline borders and surface contrast instead.
- Don't mix typefaces — Geist for all UI text; numerals are tabular.
- Don't use pure black (#000) for body text — use #18181B for headings and #6B7280 for secondary copy.
- Don't use color for decorative purposes — every color must encode a semantic or functional state.
- Don't place body text at `text-label-sm` or below — compact density is achieved through spacing and weight hierarchy.
- **Never use Tailwind opacity modifiers on color tokens** (`bg-error/15`, `bg-primary/10`, `border-primary/30`, etc.) — these bypass the design system. Always use the designated semantic scale instead: `bg-error-light`, `bg-primary-soft`, `border-error-soft`, etc. If a semantic token doesn't exist, add one to `variable.css` first.

---

## Elevation

All depth is expressed through background color steps — no `shadow-*` on cards.

| Level | Tailwind Classes | Notes |
|-------|-----------------|-------|
| Canvas | `bg-background-primary` | Absolute base, never a card background |
| Card | `bg-card border border-border-primary` | Cards, stat blocks, modals, panel containers |
| Sidebar | `bg-sidebar border-r border-border-primary` | Sidebar nav, header top bar |
| Row hover | `hover:bg-muted` | Ephemeral state on table rows and nav links |
| Active nav | `bg-primary-soft border-l-2 border-primary` | Persistent active-link surface |
| Input focus | `focus:border-primary` | Border change only — no shadow |
| Modal overlay | `bg-background-primary/70` | Backdrop behind dialogs |

---

## Surfaces

| Surface | Token | Notes |
|---------|-------|-------|
| Canvas | `bg-background-primary` | Page background — all panels sit on this |
| Card | `bg-card` | Cards, stat blocks, widget containers, modals |
| Sidebar | `bg-sidebar` | Sidebar nav container, top header bar |
| Muted / hover | `bg-muted` | Table row hover, nav link hover |
| Active nav fill | `bg-primary-soft` | Behind active sidebar nav items |

---

## Layout

The app is a full-viewport two-column shell on a #F3F3F3 mist canvas: a fixed 240px sticky sidebar on the left and a fluid workspace with 24px top padding and a 32px right gutter (at a 1333px viewport this resolves to a 1061px panel; at 2000px it resolves to a 1728px panel). The sidebar holds a 20px black rounded logo tile with a 15.5px/700 'MailPulse' wordmark at 40px from the left and 24px from the top, then grouped navigation (MAIN MENU, MANAGE, RESOURCES, SETTINGS) with 11.5px uppercase #9CA3AF group labels, 32px-high rows (10px radius, 13px icons), and an active row filled #E9E9E9 with #0A0A0A semibold text. The workspace starts with a 29px-high top bar 24px from the top: a grid icon + 'Workspace › Automations' breadcrumb on the left (13px muted / 14.8px medium slate) and a 134×29px white Search pill, 28px white bell button and 28px rounded avatar on the right. Below it, the white workspace panel spans from the sidebar edge (x=240) to 32px from the right viewport edge, with a 1px #E7E7E7 border, 12px radius and min-height `calc(100vh - 111px)`. Its 84px header carries the 18.8px/600 page title and 13.5px/500 subtitle on the left and a white 'Templates' pill plus dark graphite gradient 'New automation' pill (29px high, full radius) on the right. A 150px KPI strip follows, split into four equal columns by 1px #EDEDED vertical rules and bordered top/bottom, each with a 20px colored icon tile with white Phosphor Fill glyph, 14.2px/500 label, three-dot menu, 24px/600 value aligned with the label, mint delta badge (#E3FFF7 / #00A878, 20px high), dashed #E5E5E5 divider and 50px footer with 12px `ph-arrows-clockwise` icons and centered 12.2px note. The list header is 68px tall with 'Your automations' (14px/600) + 12px subtitle on the left and the segmented filter (All 6 / Active 4 / Paused 1 / Drafts 1) + 150px 'Sort: Most entered' button on the right. Six 64px automation rows follow with 7px gaps; each row is a 1008px-wide white card (12px radius, 1px #ECECEC border) laid out as a 35px pastel icon tile, 316px text block (14px/600 title + 12.3px subtitle), 216px trigger column (24px pill), 105px step-dot column (8px rounded squares + 11.5px caption), three 56px metric columns (12px label / 13px semibold value), 72px status column (24px pill), 27×16px toggle and 14px three-dot menu. The list ends with a 56px 'Start from a template' strip (15px below the last row) with three 23px suggestion chips and a 'Browse all ›' link, then 28px of panel bottom padding.

**Page width rule:**
- **Full width** — pages with large map canvas (Mapbox, geospatial, fullscreen chart). No max-width on `<main>` or content wrapper.
- **Max-width** — all other pages (dashboard, analytics, report, metrics, alerts, tables). Wrap main content with `max-w-1280px mx-auto w-full` inside `<main>`; header remains full-width.

---

## Chart & Data Visualization Colors

The five brand ramps serve as the categorical color sequence for charts and data series. Always use the base stop for the active data line/bar, `-soft` for area fills and backgrounds.

| Series | Token | Alias | Role |
|--------|-------|-------|------|
| Series 1 | `primary` | `chart-1` | Primary metric line/bar — the dominant data series |
| Series 2 | `secondary` | `chart-2` | Comparison or secondary metric |
| Series 3 | `tertiary` | `chart-3` | Tertiary data series |
| Series 4 | `quaternary` | `chart-4` | Fourth data series or heat indicator |
| Series 5 | `quinary` | `chart-5` | Fifth series or categorical grouping |

Area fill under a line: use `-soft` stop at 15–20% opacity (e.g. `bg-primary-soft/20`).
Grid lines and axis labels: `border-border-primary` / `text-font-secondary`.
Tooltip container: Panel Card style — `bg-background-secondary border border-border-primary`.

---

## Similar Brands

- **Kit (ConvertKit)** — Email-automation lists with friendly pastel accents and plain-language triggers.
- **Beehiiv** — Newsletter analytics dashboard with compact KPI strips and rounded white panels.
- **Linear** — Crisp neutral canvas, hairline borders, compact Geist-like typography and calm density.
- **Vercel Dashboard** — Monochrome surfaces with one electric accent and precise 1px dividers.

---

---

## MailPulse Screen Blueprint — Reference Implementation

> **Canonical visual reference:** [`mockup/mailpulse/automations-reference.html`](../../mockup/mailpulse/automations-reference.html) — a pixel-matched 1333×972 CSS (2000×1458 @1.5×) rebuild of the supplied MailPulse / Automations screenshot. The product page using the same MailPulse styling with Katalog Entitas content lives in [`mockup/mailpulse/katalog.html`](../../mockup/mailpulse/katalog.html); `mockup/mailpulse/automations.html` redirects there. When this document and the screenshot reference disagree, the reference and the supplied screenshot win.

### Exact Screenshot Tokens

| Role | Hex | Usage |
|------|-----|-------|
| Canvas / sidebar | `#F3F3F3` | App background behind everything |
| Panel / rows / controls | `#FFFFFF` | Workspace panel, row cards, pills, inputs |
| Ink primary | `#18181B` | Headings, titles, values, primary text |
| Ink secondary | `#4B5563` | Sidebar nav labels, chip labels |
| Muted | `#6B7280` | Subtitles, breadcrumb 'Workspace', helper copy |
| Placeholder | `#9CA3AF` | Metric labels, captions, group labels, counts |
| Hairline | `#EAEAEA` / `#EDEDED` / `#ECECEC` | Sidebar dividers / KPI rules / row-card borders |
| Panel border | `#E7E7E7` | Workspace panel, Templates button, sort button, trigger pill |
| Active nav row | `#E9E9E9` | Active sidebar row fill |
| Well | `#F4F4F4` | Segmented filter container |
| Violet primary | `#6F4AF9` | Toggles on, active/focus accents, KPI tile 1 |
| Lavender | `#8E7BF7` / `#ECE9FC` | Email-step dots / lavender row tile |
| Green KPI | `#28CF13` | Emails-sent tile |
| Success mint | `#00A878` / `#E3FFF7` | Delta text+bg, Active pill text+bg |
| Active dot | `#00B383` | 5px dot in Active pill |
| Amber | `#F9931F` / `#FEF2E3` | Open-rate tile / peach row tiles, wait dots `#FFB059` |
| Blue | `#4A92FA` / `#E7F1FC` | Revenue tile / blue row tile |
| Mint tile | `#E0F5EE` / `#0FA98A` | Upgrade-nudge tile and rocket icon |
| Dot gray | `#BDBDBD` | Neutral email/wait dots |
| Toggle off track | `#DADDE2` | Paused / Draft switch |
| Paused / Draft pill | `#F1F2F2` / `#6B7280` | Muted status pill |

### Layout Contract (CSS px at 1333×972 viewport)

| Region | Geometry | Notes |
|--------|----------|-------|
| App shell | Fixed 240px sticky sidebar + fluid workspace, 100% viewport width | Workspace uses `padding: 24px 32px 40px 0`; top gutter 24px, right gutter 32px |
| Sidebar | 240px wide; padding 24px 12px 40px 40px | Logo tile 20px; group label x=50px; rows 188×32px, 10px radius |
| Top bar | 29px high at y=24px, 18px above panel | Left padding 19px; right actions 7px gap |
| Search pill | 134×29px, 9px radius | White, 1px #ECECEC border, soft shadow, 12px text |
| Bell / avatar | 28×28px, 9px / 8px radius | White surface + soft shadow; avatar image cover |
| Workspace panel | x=240 to viewport−32, y=71 to viewport−40; 12px radius | Fluid width (1061px at 1333px viewport / 1728px at 2000px viewport); min-height `calc(100vh - 111px)`; white, 1px #E7E7E7 border, no shadow, 28px bottom padding |
| Panel header | 84px high; padding 15px 14px 0 16px | Title 18.8px/600; subtitle 13.5px/500; buttons 29px high, 6px gap |
| KPI strip | 150px high; 4 equal columns; border-top/bottom #EDEDED | 1px vertical rules; card padding 15px 16px 0; dashed divider 50px above bottom |
| KPI footer | 50px high | Centered 12.2px note; refresh icons 12px at 18px left / 20px right |
| List header | 68px high; padding 15px 16px 0 | Title 14px/600 + 12px subtitle; controls aligned center-right |
| Segmented filter | 29px high, #F4F4F4 well, 10px radius, 2px padding | Active pill white, 25px high, 8px radius, 1px #E7E7E7 border, shadow 0 1px 2px |
| Sort button | ~150×29px, 10px radius | White, 1px #E7E7E7 border, 13px/600, sort icon 13px |
| Automation row | 1008×64px, 12px radius, 1px #ECECEC border, 7px gap | Horizontal padding 15px; columns: 35px tile + 9px gap, flexible text (title, subtitle, alias chips), 105px steps, 168px metrics, 72px status, 27px toggle + 13px gap, 14px menu |
| Row icon tile | 35×35px, 10px radius | Pastel background + saturated 20px icon |
| Trigger pill | 24px high, full radius, #FAFAFA bg, 1px #E7E7E7 border | 10px violet bolt, 'Trigger:' #9CA3AF 400 + value #18181B 600, 12px |
| Step dots | 8×8px squares, 2px radius, 6px gap | Purple #8E7BF7 = email, orange #FFB059 = wait, gray #BDBDBD = neutral step |
| Metric columns | 56px each; label 12px #9CA3AF; value 13px/600 #18181B | Labels y=637, values y=663 in 1.5× reference; tabular numerals |
| Status pill | 24px high, full radius, 0 7px, 5px dot + 12px/600 | Active #E3FFF7/#009A6B; Paused & Draft #F1F2F2/#6B7280 |
| Toggle | 27×16px, full radius; 12px white knob at 2px inset | On #6F4AF9 (knob left 13px), off #DADDE2 (knob left 2px) |
| Template strip | 1008×56px, 12px radius, 1px #ECECEC border, 15px below rows | Tile 28×28px, 8px radius; title 12.35px/600; sub 11.6px #6B7280; chips 23px high, full radius, 8px gap; 'Browse all ›' 12px/600 |

### Widget Contracts

**1. Sidebar navigation** — Transparent on canvas. Brand row 20px tile + 15.5px/700 wordmark. Group labels 11.5px/500 uppercase #9CA3AF, letter-spacing 0.06em. Rows: 32px high, 10px radius, padding 0 10px, 13px icon #5B6470, 12.4px/500 #4B5563, 3px gap. Hover: `rgba(0,0,0,.035)`. Active: #E9E9E9 fill, #0A0A0A/600, no border. Dividers 1px #EAEAEA with 17px/13px vertical rhythm. Count badge right-aligned flush to row edge.

**2. Top bar** — Breadcrumb: 11px 4-square grid icon #A3A3A3, 13px #9CA3AF 'Workspace', 12px chevron #6B7280, 14.8px/500 #475569 current page. Right: 134×29px search pill, 28px bell square, 28px avatar (8px radius). All white controls carry 1px #ECECEC border and soft `0 1px 2px rgba(16,24,40,.04)` shadow.

**3. Workspace panel header** — 84px tall. Left: page title 18.8px/600 letter-spacing -0.01em + subtitle 13.5px/500 #6B7280 with 9px gap. Right: 'Templates' white pill (29px, full radius, 1px #E7E7E7 border, 14px `ph-stack` icon, 12.7px/500 #6B7280) and 'New automation' dark pill (29px, full radius, `linear-gradient(180deg,#5C5C5C 0%,#1A1A1A 100%)`, white 12.7px/600, 14px bolt icon, shadow `0 1px 1px rgba(0,0,0,.14), 0 6px 12px rgba(0,0,0,.14)`).

**4. KPI strip** — Four equal 260px columns separated by 1px #EDEDED rules, 150px tall. Top row: 20px rounded-6 icon tile with white Phosphor Fill glyph (violet #6F4AF9 `ph-share-network`, green #28CF13 `ph-paper-plane-tilt`, orange #F9931F `ph-envelope-simple`, blue #4A92FA `ph-bag`) + 14.2px/500 label + right-aligned 16px three-dot menu #B0B0B0. Value: 24px/600, margin-left 27px so it aligns under the label (x=43px from column edge), delta pill right-aligned (20px high, 6px radius, 6px horizontal padding, #E3FFF7 bg, #00A878 11px/600 + 11px `ph-trend-up` icon). Footer: 50px, 1px dashed #E5E5E5 top border (inset 10px left), centered 12.2px/500 #9CA3AF note, 12px `ph-arrows-clockwise` icons #B3B3B3 at left 18px / right 20px.

**5. List header & controls** — Left title 'Your automations' 14px/600 + subtitle 'Each flow runs on its own once it is switched on.' 12px/400 #6B7280 (2px gap). Right: segmented well 29px high, #F4F4F4, 10px radius, 2px padding; items 25px high, 8px radius, 13px; inactive 400 #6B7280, counts #9CA3AF; active white pill with 1px #E7E7E7 border, #0A0A0A/600 text and soft shadow. Sort button 29px high, 10px radius, white, 1px #E7E7E7 border, 13px `ph-arrows-down-up` icon, 12.7px/600 #18181B.

**6. Automation row** — 64px white card, 12px radius, 1px #ECECEC border, no shadow. Hover: border #D9D9D9. Layout fixed columns as in Layout Contract. Icon tiles: lavender #ECE9FC (Welcome series, Subscription anniversary, template), peach #FEF2E3 (Paid onboarding, Win-back), blue #E7F1FC (Re-engagement), mint #E0F5EE (Upgrade nudge); icons are 20px Phosphor Fill glyphs in the matching saturated hue (lavender `#6F4AF9`, peach `#F9931F`, blue `#4A92FA`, mint `#0FA98A`). Title 14px/600 #18181B, subtitle 12.3px/400 #6B7280. Trigger pill 24px, full radius, #FAFAFA, 1px #E7E7E7 border; bolt 10px #8B7CF6; 'Trigger:' #9CA3AF 400; value #18181B 600; 12px. Step dots 8×8px radius 2px gap 6px (purple email, orange wait, gray neutral); caption 11.5px #9CA3AF. Metrics: 3×56px columns, label 12px #9CA3AF, value 13px/600 #18181B tabular; dash placeholder #9CA3AF/500. Status: Active mint pill with #00B383 dot; Paused/Draft gray pill. Toggle 27×16px with 12px white knob; On #6F4AF9, Off #DADDE2. Menu: 14px `ph-dots-three` #8A8A8A.

**7. Template strip** — 56px white card, 12px radius, 1px #ECECEC border, 15px below the last automation row. Left: 28×28px lavender tile with purple `ph-sparkle`; title 12.35px/600; subtitle 11.6px #6B7280. Right: three 23px white chips (full radius, 1px #ECECEC border, #FCFCFC, 12px/500 #6B7280, 11px icon): purple `ph-user-plus` 'Referral thank-you', orange `ph-gift` 'Birthday greeting', blue `ph-crown-simple` 'Paid trial ending'; then 'Browse all ›' 12px/600 #18181B with 11px chevron #6B7280. Right padding 12px.

### Interaction, Motion & Accessibility

- **Hover:** nav rows `rgba(0,0,0,.035)`; outline buttons/border controls → border #D9D9D9; row cards → border #D9D9D9; toggles/primary controls brighten 4%.
- **Focus-visible:** 2px #6F4AF9 ring with 2px white offset on every button, link, toggle and input. Never remove focus rings.
- **Active/pressed:** translateY(0.5px) + 6% darken for solid controls; no layout shift.
- **Disabled:** opacity .45, pointer-events none, cursor not-allowed; toggle-off track remains #DADDE2.
- **Loading:** KPI values/rows use #F4F4F4 skeleton with 1.4s shimmer; preserve exact box heights (150px KPI, 64px rows) to avoid layout shift.
- **Motion:** 150–200ms ease-out for color/border/box-shadow; 200ms for toggle knob translate; respect `prefers-reduced-motion: reduce` (disable transforms/shimmer).
- **Touch targets:** visual controls are 24–29px high in the dense desktop shell; on touch/coarse pointers expand hit areas to ≥44px via pseudo-element padding without changing visual size.
- **Contrast:** #18181B on #FFFFFF = 17.4:1; #6B7280 on #FFFFFF = 4.8:1; #009A6B on #E3FFF7 = 3.4:1 (status text 12px semibold — pair with dot + label, never color alone); #9CA3AF is decorative/secondary only, never sole carrier of meaning. Delta badges pair icon + sign + color.
- **Keyboard:** sidebar links, segmented tabs (arrow-key roving tabindex), sort button, toggles (Space/Enter, aria-pressed), row menus and chips are all reachable in DOM order; status text is announced in the toggle's `aria-label` (e.g. 'Toggle Welcome series — currently active').
- **Responsive:** The desktop shell is fluid edge-to-edge: sidebar stays 240px and sticky while the workspace and panel expand to fill the viewport with 24px top padding and a 32px right gutter; the row text block flexes to absorb extra width while the trigger/metrics/status/toggle cluster stays right-aligned. ≤1100px narrow sidebar to 200px and compress fixed row columns; ≤860px hide sidebar, stack KPI to 2 columns, wrap row cards and template chips, let list header controls wrap. No horizontal scroll at 360px.

### Implementation Files

| File | Role |
|------|------|
| `variable.css` | Generated token ramps + Geist import + screenshot-exact semantic overrides at the end |
| `tailwind.css` | `@theme inline` utility mapping for all tokens |
| `DESIGN.md` | This reference — layout, widgets, states, accessibility |
| `brand-guideline.html` | Interactive token + widget guideline (light/dark) |
| `mockup/mailpulse/automations-reference.html` | Pixel-matched, full-width responsive MailPulse / Automations screen with local Geist fonts and logo/avatar assets (design reference) |
| `assets/phosphor/` | Vendored Phosphor Fill stylesheet + woff2 font used by every preview/guideline |
| `mockup/mailpulse/katalog.html` | Katalog Entitas page — same MailPulse shell/widgets, content and data contract from profiling.html: KPI strip, tier/kind filters, entity table rows, pagination, detail drawer, overview + relation graph, import/export, tier validation |
| `mockup/mailpulse/katalog-topnav.html` | Two-layout Katalog variant with Atas/Samping toggle (persisted in localStorage): 64px fixed full-width sticky header (solid white/dark surface, no liquid effect or shrink animation, content aligned with 100px side margins), with brand, plain Overview/Katalog text menu links with primary-violet active state (no segmented toggle), language icon button, light/dark theme toggle and avatar; no sidebar; search sits left of the kind filter in the list header; workspace has 100px left/right margins; KPI cards act as Bronze/Silver/Gold tier switchers; row click opens the inline accordion detail with tabs (no drawer); side layout shows a 240px sidebar with Overview/Katalog plus a breadcrumb topbar, top layout shows the fixed top header |
| `mockup/mailpulse/automations.html` | Redirects to `katalog.html` so the old Automations URL opens the new catalog page |

### Do's & Don'ts (MailPulse-specific)

- **Do** keep one white workspace panel floating on #F3F3F3; never split the page into multiple floating panels.
- **Do** keep violet #6F4AF9 for action/active/toggle only; statuses use mint, paused uses neutral gray, category tiles use pastel + saturated icon.
- **Do** keep the dark graphite gradient pill as the single primary CTA per screen.
- **Do** align KPI values under their labels (43px from column edge), not at the card padding edge.
- **Don't** add shadows to KPI columns, rows, chips or the workspace panel.
- **Don't** use saturated color fills behind long text; only 24px status pills and 20px delta badges may be tinted.
- **Don't** use pure black #000 for body text or pure gray borders darker than #D9D9D9.

---

## Katalog Entitas — Content Applied to MailPulse Shell

`mockup/mailpulse/katalog.html` keeps the MailPulse shell, tokens, KPI strip, segmented filter, row cards, status pills and drawer styling, and replaces the Automations content with the Katalog Entitas content from `profiling.html` (Bronze / Silver / Gold entity catalog, 30 Silver entities and 1,640 Bronze sample embedded offline).

### Table Row Data Mapping (short data)

| MailPulse row slot | Katalog Entitas content |
|--------------------|-------------------------|
| Icon tile | `person` → lavender + user icon; `organization` → blue + building icon; `location` → mint + pin icon |
| Title / subtitle | `real_formal_name || name` / kind label + `dikenal sebagai` (person), entity type + level + lifecycle status (organization), admin level + Kemendagri code (location), or `source_system` for Bronze |
| Alias chips (below subtitle) | Trigger-pill style tags: 24px high, `#FAFAFA` background, 1px `#E7E7E7` border, full radius, 10px violet bolt `#8B7CF6`, dark 12px/600 alias text, 5px gap. Lists up to 4 visible aliases; overflow becomes a muted `+N lainnya` pill. The old trigger pill column was removed. |
| Dots + caption (`steps` style) | Alias composition: violet dot = `Tampil` (`display_policy: show`), orange dot = `Butuh konteks` (`show_with_context_only`); caption `N alias · N konteks` |
| Metric 1–3 | Person: Relasi / Rekam / Flag; Organization: Pemimpin / Unit / Flag; Location: Penduduk / Luas km² / Flag; Bronze person: Lahir / Alias / Tier; Bronze org & location: Berita / Alias / Tier |
| Status pill | Tier colors are distinct: Bronze `#FEF2E3` / `#B45309` / dot `#F9931F`; Silver `#EEF2F6` / `#475569` / dot `#94A3B8`; Gold `#FEF7E0` / `#A16207` / dot `#EAB308` |
| Detail button / row click | Opens the 760px detail drawer with full profiling detail sections |

### Short Detail Fields Available per Entity Kind

- **Person:** nama populer, nama resmi, dikenal sebagai, nama lahir, jenis kelamin, lahir (tanggal + tempat), agama, etnis, negara, pekerjaan kini, pendidikan terakhir, kategori, tag; profil: jabatan saat ini/terakhir, status, partai, institusi, masa jabatan, level, wilayah; riwayat jabatan, media sosial, pendidikan, karier, organisasi, relasi, rekam jejak, catatan kualitas data, sumber, riwayat lapisan.
- **Organization:** nama resmi/singkat, jenis, tingkat, induk, lembaga legislatif/periode/kode wilayah, nama lama; status, tanggal berdiri, bentuk hukum, dasar hukum, pembubaran; deskripsi/visi/misi/motto/ideologi/fokus; kepemimpinan, unit internal, cabang, jumlah anggota, kursi legislatif, alamat/kota/provinsi/koordinat, website/email/telepon/media sosial, relasi, rekam jejak, pendanaan, spektrum, catatan kualitas, sumber.
- **Location:** nama populer/resmi, tingkat, kode Kemendagri, kode ISO, induk wilayah, ibu kota/calon ibu kota, bentuk pemerintahan, dibentuk, mata uang, zona waktu, bahasa resmi, batas darat/laut; pemimpin saat ini; luas (km²), penduduk, kepadatan, pembagian wilayah, indikator demografi; ekonomi & sosial; alias; riwayat kepemimpinan; relasi; rekam jejak; catatan kualitas; sumber.
- **Bronze DB preview:** nama, entity key, tipe, source system/id, priority tier, homonym, alias + kebijakan tampil, metadata (jabatan, kota/provinsi, partai, tanggal lahir, periode, institusi, atau `post_count` untuk graph), external refs, riwayat lapisan.
