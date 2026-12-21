# bssn-ds — Style Reference
> Dark glossy intelligence dashboard — calm, dense, hairline-structured, one accent.

**Theme:** system — dark-first. `<html class="dark">` is the default; `:root` carries the light palette and `.dark` the dark surface ramp. Every HTML mockup ships the light/dark toggle (`#theme-toggle` + `js/script.js`).

> ⛔ **CRITICAL — Code Generation Rule:** Never copy a hex value, `rgb()`/`rgba()` colour, or Tailwind default palette class (`bg-blue-500`, `text-white`, `bg-black/50`) into markup. Use **only** the semantic Tailwind tokens defined in `tailwind.css` and listed below. Never apply an opacity modifier to a colour token (`bg-primary/15`, `border-primary/30`, `hover:bg-primary/90`): use the matching token (`bg-primary-light`, `border-primary-soft`, `hover:bg-primary-bold`). If a token does not exist, add it to `variable.css` first, then map it in `tailwind.css`. Never use arbitrary `text-[14px]` sizes — use the type and icon tokens. Never add a `<style>` block to a screen; global CSS lives in `variable.css` / `tailwind.css`.

bssn-ds is an operations instrument, not a marketing page: the signal is the hero and the chrome gets out of the way. The surface stack is shallow and deliberate (`bg-background` → `bg-card` → nested cards that stay transparent), and depth comes from hairline borders (`border-border-primary`) and background steps, never heavy shadows. One 8px radius (`rounded-lg`) covers cards, buttons, tags, inputs and dialogs; only true circles (avatars, dots, meters) use `rounded-full`. Hierarchy comes from type size and `font-medium` against `font-regular`, not from colour. `primary` (cool blue) is the single accent: the primary action, selection, active states and the positive signal; `destructive` (red) is reserved for negative and critical. Everything else is neutral. Numbers are tabular so columns align, and meaning is never carried by colour alone — every tint ships a label.

---

## Colors

> **Token layers.** `variable.css` follows the design-system-builder structure: Base Palette ramps (`--base-{name}-{50…900}`, with `-fg` contrast companions) → semantic grades (`--{brand|state}-{light|soft|base|bold|deep}`, `--bg-*`, `--border-*`, `--text-color-*`) → shadcn aliases (`--background`, `--primary`, `--card` …) → Tailwind tokens in `tailwind.css`. Markup uses the Tailwind token only. To change a colour, edit the ramp or the alias in `variable.css` — never markup. bssn-ds additions (overlay, media, icon sizes, button/dialog shadows, single `--radius`) sit in a clearly marked "bssn-ds Extensions" block at the end of each theme block.

> No hex values are listed here by design. Light and dark values live in `variable.css`; the Tailwind token is the only thing markup may reference.

> Every filled colour token has a `-foreground` companion for text placed directly on it. Pattern: `bg-{token}` → `text-{token}-foreground` (`bg-primary text-primary-foreground`, `bg-destructive text-destructive-foreground`).

### Surface

| Name | Tailwind Token | Role |
|------|----------------|------|
| Canvas | `bg-background` (= `bg-background-primary`) | Page background — everything sits on it |
| Card | `bg-card` (= `bg-background-secondary`) | Widget panels and columns (carries the dark top-edge sheen) |
| Popover | `bg-popover` | Dialogs and floating layers only — lighter than card in dark mode |
| Raised | `bg-secondary` | Raised controls: icon buttons, secondary buttons, neutral badges, avatars |
| Muted | `bg-muted` | Quiet fills and disabled areas |
| Hover | `bg-accent` | Hover and pressed fill for neutral controls and rows |
| Sidebar | `bg-sidebar` | Navigation rail — white in light mode (same tone as the header and cards), the deepest near-black in dark mode. Its own `sidebar-*` tokens theme it; never use `bg-card` inside the rail |
| Border | `border-border-primary` | The single hairline for every divider and component edge |
| Border strong | `border-border-secondary` | Hover edge of interactive cards, stronger emphasis |
| Input border | `border-input` | Form field edges |
| Overlay | `bg-overlay` | Backdrop behind dialogs (`backdrop:bg-overlay`) |

### Brand

> Each brand ramp has five grades: `light` → `soft` → `base` → `bold` → `deep` (palette stops 50 / 200 / 500 / 700 / 900). Usage pattern: `bg-{brand}-{grade}` · `text-{brand}-{grade}` · `border-{brand}-{grade}`. Each grade also has a `-fg` companion in `variable.css` for text placed on it.

| Brand | Tokens | Role |
|-------|--------|------|
| Primary (cool blue) | `primary-*` — `bg-primary` `text-primary` `border-primary` `ring-ring` | Primary action, links, selection, active state, positive signal — the system's sole accent |
| Secondary (green) | `secondary-*` — `bg-secondary-base` | Chart series 2 and categorical grouping only |
| Tertiary (amber) | `tertiary-*` | Chart series 3 only |
| Quaternary (orange) | `quaternary-*` | Chart series 4 and identity dots |
| Quinary (violet) | `quinary-*` | Chart series 5 only |

Primary grades in use: `bg-primary-light` (tint fill), `border-primary-soft` (tint edge), `bg-primary` (solid / `-base`), `hover:bg-primary-bold` (hover step of the solid fill).

> Name clash to know: the shadcn alias `bg-secondary` is the **neutral raised surface** (controls, avatars, neutral badges). The brand ramp is always written with a grade — `bg-secondary-base`, `bg-secondary-light` — and is not used outside charts.

#### Neutral

`bg-neutral-light / soft / base / bold / deep` follow the same pattern for rare cases that need a grade; day-to-day neutrals are the surface and text tokens above and below.

### State Colors

| State | Solid | Tint fill | Tint edge | Hover | Role |
|-------|-------|-----------|-----------|-------|------|
| success | `bg-success` | `bg-success-light` | `border-success-soft` | `hover:bg-success-bold` | Completed, healthy |
| warning | `bg-warning` | `bg-warning-light` | `border-warning-soft` | `hover:bg-warning-bold` | Caution, degraded |
| error | `bg-error` (alias `bg-destructive`) | `bg-error-light` | `border-error-soft` | `hover:bg-error-bold` | Error, negative, danger |
| info | `bg-info` | `bg-info-light` | `border-info-soft` | `hover:bg-info-bold` | Neutral information |

State text on a tint uses the base token (`text-success`, `text-error` …); `-deep` is for text that needs extra contrast. Widgets stay on two colours (primary + error); `success`, `warning`, `info` exist for alerts and form feedback, not decoration.

### Sentiment

Sentiment is a badge with a dot and an uppercase label — never colour alone.

| Sentiment | Classes |
|-----------|---------|
| Positive | `bg-primary-light text-primary border-primary-soft` |
| Negative | `bg-error-light text-error border-error-soft` |
| Neutral | `bg-secondary text-muted-foreground border-border-primary` |

### Text

| Token | Role |
|-------|------|
| `text-foreground` (= `text-font-primary`) | Default text — body, titles, account and source names, descriptions |
| `text-muted-foreground` (= `text-font-secondary`) | Secondary text — timestamps, counts, helper labels, icons at rest |
| `text-font-placeholder` / `text-font-disabled` | Input placeholder / disabled control labels |
| `text-font-on-accent` | Text on a solid primary fill (same as `text-primary-foreground`) |
| `text-primary` | Links and ghost actions (medium weight, 14px or larger) |
| `text-primary-foreground` | Text on a solid primary fill |
| `text-error` | Negative values and error text |
| `text-media-foreground` | Text and icons on images and video (always light) |

> Contrast note: in light mode `text-primary` on white measures about 4.1:1. Use it only for medium-weight text at 14px or larger and for badges that also carry a text label; never for long body copy.

### Media

Media surfaces stay dark in both modes: `bg-media` (player background), `text-media-foreground`, `from-media-scrim` (caption/control gradient), `bg-media-track` (progress track), `bg-media-foreground` (progress fill).

---

## Typography

### Roboto — one family, weight and size carry the hierarchy

Roboto covers UI, copy and figures; no second family ships. Hierarchy comes from the size tokens and from `font-regular` against `font-medium`.

- **Substitute:** `ui-sans-serif, system-ui` (already in the `font-sans` stack)
- **Weights:** `font-regular` (400), `font-medium` (500). `font-semibold` and `font-bold` exist as tokens but are not used; never italic headings.
- **Base size:** `text-body-lg` (14px)
- **Line height:** `leading-snug` for titles, `leading-5` for clamped descriptions, `leading-6` for detail captions, `leading-7` for long articles
- **Letter spacing:** `tracking-normal`; uppercase labels and badges use `tracking-wide`

### Font Family Tokens

| Token | Font | Used for |
|-------|------|----------|
| `font-sans` | Roboto | All UI copy, labels, headings |
| `font-mono` | Roboto (tabular) | Every count, timestamp, id, percentage and money value — always with `tabular-nums` |
| `font-serif` | Roboto | Not used |

### Type Scale

| Role | Size Token | Size | Weight | Typical use |
|------|-----------|------|--------|-------------|
| Badge / tag | `text-label-sm` | 10px | `font-medium`, `uppercase tracking-wide` | Sentiment badges, status tags |
| Caption | `text-label-md` | 11px | `font-regular` | Timestamps in list cards |
| Label | `text-label-lg` | 12px | `font-regular` / `font-medium` | Meta rows, counts, footers, eyebrow section labels |
| Body small | `text-body-sm` | 12px | `font-regular` | Dense secondary copy |
| Body medium | `text-body-md` | 13px | `font-regular` | Dialog meta, secondary values |
| Body | `text-body-lg` | 14px | `font-regular`; `font-medium` for names, titles and buttons | Descriptions, card titles, account and source names, buttons |
| Subheading | `text-h6` | 16px | `font-medium` | Dialog account name |
| Heading small | `text-h5` | 18px | `font-medium` | Dialog title |
| Heading | `text-h4` | 20px | `font-medium` | Section titles |
| Heading large | `text-h3` | 22px | `font-medium` | Page sections |
| Metric | `text-h2` | 24px | `font-medium font-mono tabular-nums` | The value of a Metric Card |
| Page title | `text-h1` | 32px | `font-medium` | Page title |
| Display | `text-display` | 40px | `font-medium font-mono tabular-nums` | The one headline metric on a screen |

### Icon Sizes

Phosphor is the single icon family (`ph`, `ph-fill`, `ph-bold`). Icons scale with font-size: `text-icon-xs` 12px · `text-icon-sm` 14px · `text-icon-md` 16px (default beside 14px text) · `text-icon-lg` 18px · `text-icon-xl` 20px (platform glyphs, detail stats) · `text-icon-2xl` 24px (primary media control). Icon-only controls always carry `aria-label`.

---

## Spacing & Layout

**Base unit:** `spacing-1` (4px) — Tailwind's numeric scale only.

**Density:** compact

- **Page width:** full width for dashboards and widget grids (`p-5` page padding — 20px on every side); `max-w-7xl mx-auto` for text-led pages
- **Block gap — one value: `gap-4` (16px).** Every gap between blocks is 16px: widgets and columns in a grid, cards in a stack, Metric Cards, sections of a panel, a section header and its content, sections inside a dialog, a toolbar and the card below it. Only gaps *inside* a single component (icon + label, a badge row, a header's title + badge, a table cell's avatar + text) may be smaller (`gap-1`, `gap-1.5`, `gap-2`, `gap-3`)
- **Card padding:** header `px-4 py-3` · body `p-3` (widget column, holds nested cards) · footer `px-4 py-2.5`
- **List card padding:** `p-4`, internal rows separated by `mt-3`
- **Page panel:** `p-5` padding (20px top, bottom, left and right); sections inside it are separated by the block gap (`gap-4`)
- **Dialog padding:** `px-6`, header `py-3` to `py-4`, body `py-6` with `gap-4` between sections
- **Control heights:** one **32px (`h-8`)** height for every interactive control — button, input, select, dropdown trigger, dropdown / listbox item, segmented / tab button and pager button; `size-8` icon button and floating control, `h-5` badge. Text inside stays `text-body-lg`
- **Sidebar width:** 72px icon rail / 248px labelled rail

Arbitrary dimensions are allowed only for structural constants: `w-[275px]` (expanded sidebar), `max-h-[calc(100dvh-2.5rem)]` (widget fits the viewport), `grid-cols-[minmax(0,1fr)_72px]` (text + thumbnail), and `aspect-[350/143]` (media). Everything else uses scale values or named tokens (`h-160` widget height, `size-18` thumbnail, `max-w-dialog-md` / `max-w-dialog-lg` / `max-w-dialog-xl`, `min-h-37` list card).

---

## Components

> Shared builders for HTML mockups live in `js/ui.js` (`UI.BTN`, `UI.sentimentBadge`, `UI.avatar`, `UI.widgetColumn`). The class strings below are the contract — change a component here first, then in `ui.js`.

> Interaction states for every control: default · hover · `focus-ring` · active (`active:translate-y-px`) · disabled (`disabled:opacity-50 disabled:pointer-events-none`) · loading · error · success. Motion is `transition duration-150`.

### Primary Button
**Role:** The one main action per screen — Read original, View Source, Apply

`cursor-pointer inline-flex items-center gap-1.5 h-8 px-4 rounded-lg bg-primary text-primary-foreground text-body-lg font-medium shadow-button transition duration-150 hover:bg-primary-bold active:translate-y-px focus-ring disabled:opacity-50 disabled:pointer-events-none`

`shadow-button` is the top-edge highlight plus ambient shadow, defined per mode. Trailing arrow icon (`text-icon-md`) only when the action leaves the page.

### Border Button
**Role:** Secondary actions — Close, Cancel, adjacent controls

`cursor-pointer inline-flex items-center gap-1.5 h-8 px-4 rounded-lg border border-border-primary bg-secondary text-foreground text-body-lg font-medium transition duration-150 hover:bg-accent active:translate-y-px focus-ring disabled:opacity-50 disabled:pointer-events-none`

### Destructive Button
**Role:** Delete, remove, terminate — irreversible actions only

`cursor-pointer inline-flex items-center gap-1.5 h-8 px-4 rounded-lg bg-destructive text-destructive-foreground text-body-lg font-medium transition duration-150 hover:bg-error-bold active:translate-y-px focus-ring`

Never the primary action of a screen; place it away from the primary button.

### Ghost Button
**Role:** Inline tertiary actions — View Details, View Source in a card footer

`cursor-pointer inline-flex items-center justify-center gap-1.5 h-8 text-body-lg font-medium text-primary transition duration-150 hover:bg-primary-light active:translate-y-px focus-ring-inset`

In a card footer two ghost buttons share a `grid grid-cols-2 border-t border-border-primary`, separated by `border-l border-border-primary`. Icons are `text-icon-md`.

### Icon Button
**Role:** Close, download, theme toggle — icon-only controls

`cursor-pointer inline-flex items-center justify-center size-8 rounded-lg border border-border-primary bg-secondary text-muted-foreground transition duration-150 hover:bg-accent hover:text-foreground active:translate-y-px focus-ring`

Floating page controls use `size-8 fixed bottom-6 z-50` (`right-6` theme toggle, `right-[4.5rem]` download). `aria-label` and `title` are mandatory.

### Segmented Button / Tab
**Role:** Mutually exclusive filter, view switch or in-panel tabs — exactly one active

Button: `cursor-pointer shrink-0 inline-flex items-center gap-1.5 h-8 rounded-lg text-body-md font-medium whitespace-nowrap transition duration-150 active:translate-y-px focus-ring`, then `px-3` (or `w-8 justify-center` for icon-only and single-letter controls).

- **Active:** `bg-primary text-primary-foreground` — always the primary fill, never black or white. One active segment per group.
- **Inactive:** `text-muted-foreground hover:bg-accent hover:text-foreground`.
- **Group container:** when the group sits directly on the page canvas (for example the view toggle) it lives in a white container — `inline-flex items-center gap-1 rounded-lg border border-border-primary bg-card p-1`. Inside a card or card header the group is bare.
- The active segment is a solid 8px-radius pill — never a stadium shape. Use `aria-pressed` for toggle groups and `aria-selected` inside a `role="tablist"`.

### Panel Card
**Role:** Widget containers — a titled surface holding one topic. The title and its description belong to the card, never float above it

Container: `flex flex-col min-w-0 rounded-lg border border-border-primary bg-card overflow-hidden` (`data-ui="card"`).

- **Header (title + description in the card):** `shrink-0 flex items-start justify-between gap-3 px-4 py-3 border-b border-border-primary`. Title `text-h6 font-medium text-foreground`; description directly under it `mt-1 text-body-lg text-muted-foreground`. An optional right slot holds a count badge or status badge. **Only the title and the description** — no eyebrow, no section code. A small inner card with no description uses `text-body-lg font-medium` and centres its badge.
- **Body:** `p-4` (or flush, `p-0`, for a table, an accordion or an empty state that fills the card). A widget column's body is `grow min-h-0 overflow-y-auto scroll-thin p-3 flex flex-col gap-4` and is the only part that scrolls.
- **Footer:** `shrink-0 px-4 py-2.5 border-t border-border-primary text-label-lg text-muted-foreground`, counts in `font-mono tabular-nums`.
- **Nested content:** a grid of tiles (scores, resources, metric cards, sub-cards) inside the body is `bg-transparent` with `border border-border-primary rounded-lg p-4` and `gap-4` — never a lighter surface than the card around it.

### List Card
**Role:** One item inside a Panel Card — a news article or a social post

`block shrink-0 rounded-lg border border-border-primary bg-transparent p-4 transition-colors duration-150 hover:border-border-secondary active:translate-y-px focus-ring`

A nested card is **transparent** with a hairline: it must never be lighter than the panel it sits in. Meta row: avatar · name (`text-body-lg font-medium text-foreground truncate`) · `·` · time (`text-label-md font-mono tabular-nums text-muted-foreground`), sentiment badge right-aligned. Description: `text-body-lg leading-5 text-foreground line-clamp-2` (14px, primary text colour). News items put a 72px square thumbnail (`size-18 self-start rounded-lg border border-border-primary object-cover`) in the right column of `grid grid-cols-[minmax(0,1fr)_72px] gap-3`; social items put full-width media below the description (`mt-3 w-full aspect-[350/143] rounded-lg border border-border-primary object-cover`). Stats row: `mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-body-lg text-muted-foreground font-mono tabular-nums`, each stat an `text-icon-md` icon plus value.

### Person Card (simple list card)
**Role:** One entry in a listing grid — pick it to open the detail page. Identity and one action, nothing else

The whole card is one link: `<a class="group flex flex-col gap-4 rounded-lg border border-border-primary bg-card p-4 transition-colors duration-150 hover:border-border-secondary focus-ring" data-ui="card">`. Top to bottom: an **avatar tile** (`size-12 rounded-full text-h6 font-medium`, the person's initial, a tint + base pair from the Metric Card tone table, rotating through the tones so neighbours differ), the **name** (`text-body-lg font-medium text-foreground`), and the action text **`View Detail ›`** (`inline-flex items-center gap-1 text-body-lg text-primary` with a `ph-caret-right text-icon-sm` that nudges `group-hover:translate-x-0.5`). Grid: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`, 12 per page. A **photo avatar** (`size-12 rounded-full border border-border-primary bg-secondary object-cover`, `alt=""` because the name sits right beside it) replaces the initial tile whenever the data carries one; keep the initial tile as the fallback. Mockup photos are free stock portraits (Unsplash) standing in for fictional people.

### Selectable List Card (entity list)
**Role:** A compact, selectable item in a scrolling list beside a visual (a graph, a map) — the name on top, its attributes as tags beneath, never as table columns

A `<button type="button" aria-pressed>` card: `w-full cursor-pointer text-left rounded-lg border p-3 transition duration-150 focus-ring`. Idle `border-border-primary bg-transparent hover:border-border-secondary`; selected `border-primary bg-primary-light`. Inside: the name `text-body-lg font-medium text-foreground`, then `mt-2 flex flex-wrap gap-1.5` of **tags** — `inline-flex items-center gap-1.5 h-6 px-2 rounded-lg border text-label-lg whitespace-nowrap`, idle `border-border-primary text-muted-foreground`, in a selected card `border-primary-soft text-primary`. A kind tag carries its colour dot; a parent tag carries `ph-arrow-bend-down-right` (`text-icon-xs`). The list is `flex flex-col gap-2 p-3` — **8px between cards** — and sits under a search row and a muted count line (`px-4 py-2.5 border-b border-border-primary text-label-lg text-muted-foreground`, e.g. `26 dari 26 entitas pada ontology`). Selecting a card and selecting its node in the visual are the same action: each highlights the other.

### Metric Card
**Role:** One key figure — counts, scores, engagement, coverage. The standard tile for every KPI in the system

Anatomy (left to right, top to bottom): an **uppercase label**, a **large mono value**, an optional **caption**, and a **tinted icon tile** pinned top-right.

Container: `flex items-start justify-between gap-3 min-w-0 rounded-lg border border-border-primary bg-card p-4`, `data-ui="card"`.

- **Label:** `truncate text-label-lg font-medium uppercase tracking-wide text-muted-foreground`.
- **Value:** `mt-2 text-h2 leading-none font-mono tabular-nums font-medium text-foreground` (24px — the Metric role). A text value (a date range, a name, a level) uses `text-h5 leading-7 font-medium` without mono. A badge may sit in the value slot when the figure is a status.
- **Caption:** `mt-2 text-body-lg text-muted-foreground` — says what is being counted (`Active profiles`, `of 14 persons`). Omit it when the label already says everything; never repeat the label.
- **Icon tile:** `inline-flex items-center justify-center size-10 shrink-0 rounded-lg` with a Phosphor icon at `text-icon-xl` and `aria-hidden="true"`. The tile is always a tint-fill + base-colour pair from one tone:

| Tone | Classes | Typical meaning |
|------|---------|-----------------|
| primary | `bg-primary-light text-primary` | Default / volume |
| success | `bg-success-light text-success` | Verified, healthy |
| warning | `bg-warning-light text-warning-deep` | Elevated, needs attention |
| error | `bg-error-light text-error` | Negative, critical |
| info | `bg-info-light text-info` | Time, reference |
| secondary / tertiary / quaternary / quinary | `bg-{brand}-light text-{brand}-base` | Categorical series (chart-style) |
| neutral | `bg-secondary text-muted-foreground` | No emphasis |

The tone belongs to the metric, not to the data value: keep the same icon and tone for the same metric on every screen. The tile never carries meaning alone — the label does.

**Surface:** a standalone Metric Card is `bg-card`. Inside a card or dialog it is `bg-transparent` (a nested card is never lighter than its parent).

**Compact variant** (no icon tile) for narrow or nested spots such as a three-up row inside a card: `min-w-0 rounded-lg border border-border-primary bg-transparent p-3`, label as above, value `mt-1.5 text-h5 leading-none font-mono tabular-nums font-medium`, optional `text-label-lg` caption.

**Horizontal variant** (dense strips and quick-view dialogs): one slim row, label left and value right: `flex items-center justify-between gap-3 min-w-0 rounded-lg border border-border-primary bg-transparent px-4 py-3`, label `truncate text-label-lg font-medium uppercase tracking-wide text-muted-foreground`, value `shrink-0 text-h5 leading-none font-mono tabular-nums font-medium text-foreground` (a badge may replace the number; a text value uses `text-body-lg font-medium`). No icon tile, no caption.

**Layout:** metric cards sit in a `grid gap-4` — `grid-cols-2 lg:grid-cols-4` for a page-level row, `grid-cols-1 sm:grid-cols-2` inside a dialog or narrow column. A value that can reach ten or more characters (`1.276.389,00`) needs a column at least ~220px wide, otherwise use the 2-up grid or the compact variant.

### Data Table
**Role:** Structured tabular data

- **One table style everywhere** (plain, no zebra, no uppercase header, no tinted header fill): `table w-full text-left text-body-lg text-foreground border-separate border-spacing-0`; `thead sticky top-0 z-10 bg-card`
- Header cell: `px-4 py-2.5 border-b border-border-primary text-label-lg font-medium text-foreground whitespace-nowrap` (sentence case, as written)
- Body cell: `px-4 py-3 border-b border-border-primary align-middle`, the last row has no bottom border (`tbody [&>tr:last-child>td]:border-b-0`); the primary cell (entity / title) is `font-medium`; numbers `font-mono tabular-nums` and right-aligned
- Row dividers: hairline `border-border-primary` only (no vertical rules, no `even:` zebra)
- Row hover: `hover:bg-accent`; selected row: `bg-primary-light`
- Card footer line (`Showing x of y …`, pager): `px-4 py-3 border-t border-border-primary text-label-lg text-muted-foreground` on the card surface, no tinted fill
- On listing pages the toolbar is **not wrapped in a card**: search and the view toggle sit on the page canvas above the table card (`flex flex-wrap items-center gap-4`, toggle pushed right with `ml-auto`), and the search input is `bg-card` (white in light mode)
- Toolbar inside a card (for tables that live in a panel with other content): `flex flex-wrap items-center gap-3 px-4 py-3 border-b border-border-primary` with the search input and a `Group by` segmented control; the head is `sticky top-0 bg-card`, the body scrolls (`max-h-128 overflow-auto scroll-thin`) and wide tables keep a `min-w-*` so small screens scroll sideways
- Group header row: `bg-secondary` with `text-label-lg font-medium` and a count badge; a footer row states `Showing x of y`
- A filter with no result renders an Empty State inside the table, never a blank body
- Row navigation: the primary cell holds a real link (`rounded-lg focus-ring`), the whole row is also clickable (`cursor-pointer hover:bg-accent`), and a trailing `View →` text link repeats the action for keyboard and screen readers
- **Pagination** sits in the card footer (or on the canvas beneath a bare grid): on the left `Page 1 / 2 of 14 total data` (`text-label-lg text-muted-foreground`, `aria-live="polite"`), on the right a row of independent buttons with `gap-1` — **Prev**, each page number, **Next**. **No wrapping container:** every button carries its own fill: `cursor-pointer inline-flex items-center justify-center h-8 min-w-8 px-3 rounded-lg border text-body-md font-medium transition duration-150 focus-ring disabled:opacity-50 disabled:pointer-events-none` (icon-only buttons use `size-8`), idle `border-border-primary bg-card text-foreground hover:bg-accent`, current page `border-primary bg-primary text-primary-foreground` with `aria-current="page"`
- **View toggle:** a two-button icon Segmented group (table / grid) in its white container, right-aligned in the toolbar; the grid variant shows each row as a List Card with the identity, a stat trio (`grid grid-cols-3 gap-2`) and a Ghost Button footer. **The table is wrapped in a Panel Card; the grid is not** — its cards (`bg-card`) sit directly on the canvas in a `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`, and the count + pager row sits beneath them on the canvas

### Sidebar / Nav
**Role:** Primary navigation — fixed, full height

Container: `group/rail w-[275px] data-[collapsed]:w-18 shrink-0 sticky top-0 h-screen flex flex-col bg-sidebar border-r border-sidebar-border` (275px expanded, 72px collapsed; below `lg` it becomes a left-edge drawer dialog of the expanded width). Three fixed zones: brand header, scrolling nav, theme switch.

- **Brand header:** `h-16 px-4 border-b border-sidebar-border` — a circular emblem (`size-10 rounded-full bg-primary text-primary-foreground`), the product name (`text-body-lg font-medium text-foreground`) and an organisation subtitle (`text-label-lg text-muted-foreground`). Its bottom rule lines up with the first header row.
- **Row:** `flex items-center gap-3 h-10 rounded-lg px-3 text-body-lg font-medium transition duration-150 focus-ring`, outline icon (`text-icon-xl`) then label. Idle `text-sidebar-foreground hover:bg-sidebar-accent`.
- **Group:** the same row with a trailing caret (`ph-caret-down text-icon-md text-muted-foreground`, flipped when open) and `aria-expanded`. While open the row is filled `bg-sidebar-accent`; its children sit below with no guide line, rows keep full width and are indented through padding (`pl-7 pr-3`) with a smaller muted icon (`text-icon-lg text-muted-foreground`).
- **Active (the current page):** `bg-primary text-primary-foreground` with `aria-current="page"` — a solid 8px-radius row spanning the full width, icon and label inherit the white. Only one row is active at a time.
- **Theme switch:** `shrink-0 flex justify-center p-3 border-t border-sidebar-border` holding a full-width three-segment group (light / dark / system): `flex w-full items-center gap-1 rounded-lg border border-sidebar-border bg-sidebar-accent p-1`, each segment `grow inline-flex items-center justify-center h-8 rounded-lg text-muted-foreground hover:text-foreground` with a `text-icon-xl` icon and `aria-pressed:bg-primary-light aria-pressed:text-primary` for the active mode — a light-blue tile with a blue icon. Icon-only, so every segment has `aria-label` and `title`.
- **Collapsed rail:** the toggle in the header sets `data-collapsed` on the container (marked `group/rail`) and the width drops to `w-18` (72px) — it never disappears. Every collapsed part is a `group-data-[collapsed]/rail:` variant, so one markup serves both states: the brand header keeps only the emblem (centered), rows become icon-only and centered (`group-data-[collapsed]/rail:justify-center group-data-[collapsed]/rail:px-0`, labels and carets `group-data-[collapsed]/rail:hidden`), and the theme switch stacks vertically (`group-data-[collapsed]/rail:flex-col`). Row names move to `title` tooltips plus `aria-label`. A group folds away and its icon takes the solid active fill when one of its pages is current; clicking that icon expands the rail and reopens the group. The choice persists in `localStorage('sidebar')`.

### Badge / Status Chip
**Role:** Inline state labels

Base: `shrink-0 inline-flex items-center gap-1 h-5 px-1.5 rounded-lg border text-label-sm font-medium uppercase tracking-wide`, preceded by a status dot `size-1.5 rounded-full bg-current`.

| Variant | Classes |
|---------|---------|
| Positive / active | `bg-primary-light text-primary border-primary-soft` |
| Negative / error | `bg-error-light text-error border-error-soft` |
| Success | `bg-success-light text-success border-success-soft` |
| Warning | `bg-warning-light text-warning border-warning-soft` |
| Info | `bg-info-light text-info border-info-soft` |
| Neutral | `bg-secondary text-muted-foreground border-border-primary` |

The label is always present; the dot and colour reinforce it, never replace it.

### Avatar
**Role:** Account or source identity glyph

`inline-flex items-center justify-center shrink-0 rounded-full border border-border-primary bg-secondary text-muted-foreground` with `data-ui="avatar"`. Sizes: `size-7` + `text-icon-sm` in list cards, `size-10` + `text-icon-xl` in dialog headers. Always a circle.

### Input Field
**Role:** Form inputs, search, filter controls

`h-8 w-full px-3 rounded-lg border border-input bg-secondary text-body-lg text-foreground placeholder:text-muted-foreground transition duration-150 focus-ring`

Surface: `bg-secondary` inside cards and dialogs, `bg-card` when the input sits directly on the page canvas.

Search variant: a leading `ph-magnifying-glass` (`text-icon-md text-muted-foreground`) inside a `relative` label, input `pl-9`, a visually hidden label for assistive tech, and `sm:w-64` unless it fills a toolbar row.

Error: `border-destructive`, with an inline message `text-label-lg text-destructive` under the field. Labels are visible `text-label-lg font-medium` above the field — never placeholder-only.

### Alert / Toast
**Role:** System feedback

| Variant | Classes |
|---------|---------|
| Success | `bg-success-light border border-success-soft text-success` |
| Error | `bg-error-light border border-error-soft text-error` |
| Warning | `bg-warning-light border border-warning-soft text-warning` |
| Info | `bg-info-light border border-info-soft text-info` |

Container `rounded-lg p-3 flex gap-2`. Title `text-body-lg font-medium`; body `text-body-lg text-foreground`; leading icon `text-icon-xl`. Success is silent — no celebratory toasts.

### Tab Bar (underline) / In-page Nav
**Role:** Switching between sibling panels, and jumping inside one long panel

**Tab bar — underline style, not buttons.** A `role="tablist"` row (`flex gap-6 overflow-x-auto scroll-thin`) of `role="tab"` buttons with `aria-selected`, arrow-key / Home / End navigation and the tab kept in the URL hash. Each tab: `cursor-pointer shrink-0 inline-flex items-center h-11 border-b-2 text-body-lg font-medium whitespace-nowrap transition duration-150 focus-ring`. Active `border-primary text-primary`; inactive `border-transparent text-muted-foreground hover:text-foreground hover:border-border-secondary`. The bar sits at the bottom of its sticky container so that container's bottom border is the baseline. Each panel is `role="tabpanel"` and hidden when inactive. (The Segmented Button is for toggles and filters, not for content tabs.)

**In-page nav** (a side navigation that belongs to one tab, below the hero — not part of the hero): a left column `lg:grid-cols-[200px_minmax(0,1fr)]`, the nav `flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible lg:sticky lg:top-[calc(var(--stack-h)+1rem)]`, on small screens a horizontal row. Item: `cursor-pointer shrink-0 inline-flex items-center h-8 px-3 rounded-lg text-body-lg font-medium whitespace-nowrap text-left transition duration-150 focus-ring`; active (the section in view, `aria-current="true"`) `bg-primary-light text-primary`, inactive `text-muted-foreground hover:bg-accent hover:text-foreground`. Clicking an item jumps the content on the right to that section (`scrollIntoView`, `scroll-mt-[calc(var(--stack-h)+1rem)]`, smooth unless reduced motion); the highlighted item follows the scroll position. The sticky hero condenses before the jump so the landing offset is exact, and the last section keeps `min-h-[calc(100dvh-var(--stack-h)-3rem)]` so it can reach the top.

### Accordion
**Role:** Long lists of items whose detail is secondary — controversies, achievements

Native `<details>` inside `rounded-lg border border-border-primary bg-card divide-y divide-border-primary overflow-hidden`. Collapsed by default. Summary: `flex items-center justify-between gap-3 px-4 py-3 cursor-pointer list-none text-body-lg font-medium hover:bg-accent focus-ring-inset` with a trailing `ph-caret-down` that rotates when open (`group-open/item:rotate-180`). Body: `grid gap-3 px-4 pb-4 pt-1`, one label/value pair per sub-field. Sub-field labels come from the data — never a fixed template. A count badge (`3 item`) sits in the section header.

### Progress Bar
**Role:** Relative value on a known scale — impact scores, coverage

Track `h-1.5 w-full rounded-full bg-secondary`, fill `h-full rounded-full bg-primary`, wrapped in `role="meter"` with `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`. The number sits beside the label in `font-mono tabular-nums`, never only inside the bar.

**Score tile** (a progress bar with a name): a nested tile (`flex items-start gap-3 rounded-lg border border-border-primary p-4`) with the Metric Card **icon tile** on the left (`size-10 rounded-lg`, tint + base tone, `text-icon-xl`, `aria-hidden`), and to its right the label and the score (`text-h6 font-medium font-mono tabular-nums` with a muted `/10`) on one line and the bar beneath. Each category keeps one icon and one tone everywhere it appears.

### Timeline
**Role:** Ordered events — career phases, activity history

Phase divider: `text-label-lg font-medium text-muted-foreground`, a `h-px grow bg-border-primary` rule and a count badge. Items in `ol` with `border-l border-border-primary`; each `li` is `relative pl-6 pb-6`, with a `size-3 rounded-full border border-border-secondary bg-card` marker, year in `text-label-lg font-mono tabular-nums text-primary`, title `text-body-lg font-medium`, description `text-body-lg text-muted-foreground`. Phases come from clustering the existing dates (for example by decade), never from new data fields.

### Empty State
**Role:** Any list, table or card with nothing to show — it always says why

`flex flex-col items-center justify-center gap-1 px-6 py-10 text-center` with `role="status"`: a `text-icon-2xl text-muted-foreground` icon, a `text-body-lg font-medium` title and a `text-body-lg text-muted-foreground` explanation (and a next step when there is one). Never render an empty card without a message. Inside a card use the flush variant so the state fills the body.

### Header / Top Bar
**Role:** Global page header — sticky above the page content, never above the sidebar. One row by default; a second filter row is added only on pages that actually filter

Container: `sticky top-0 z-40 bg-card`. The divider is the bottom border of the last row (`border-b border-border-primary` inside the row's fixed height), so it lines up exactly with the sidebar brand header's rule. The container height is published as `--header-h` so the page's own sticky blocks can start beneath it.

- **Row 1** (`flex items-center justify-between gap-4 h-16 px-5 border-b border-border-primary`): on the left a sidebar toggle (Icon Button with `ph-sidebar-simple`, `aria-expanded`; on desktop it collapses the rail, below `lg` it opens the drawer), then the page title (`text-h4 font-medium`) with a breadcrumb under it (`text-label-lg text-muted-foreground`, `App › Page`, caret `text-icon-xs`). On the right the user widget: a rounded-square avatar (`size-9 rounded-lg bg-primary text-primary-foreground` with initials), name (`text-body-lg font-medium`) over handle (`text-label-lg text-muted-foreground`), and a caret; it opens a menu. **Optional global search** (modules that need one): an `h-8 w-64 lg:w-80 bg-secondary` search input in the right group, before the user widget, hidden below `md`; the page title and breadcrumb stay in the top bar, so a page body never repeats them (its own header row holds only the contextual subtitle / record heading and the page actions).
- **Row 2 — toolbar (optional; omit on pages without filters, e.g. the persona profile)** (`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-2.5`, with the divider moved to Row 1's `border-b` so the line never shifts): left, the category Dropdown trigger; right, a small muted label (time mode + timezone), the primary-tone Segmented control with single-letter options, and one more Dropdown at the end.

### Dropdown / Menu
**Role:** Choose one option or run an action from a compact trigger

- **Trigger (pill with border):** `cursor-pointer inline-flex items-center gap-2 h-8 px-3 rounded-lg border border-border-primary bg-card text-body-md font-medium text-foreground transition duration-150 hover:bg-accent active:translate-y-px focus-ring` — optional muted prefix, current value, trailing `ph-caret-down text-icon-sm`. Always `aria-haspopup="menu"` and `aria-expanded`.
- **Menu:** `absolute z-50 mt-1 min-w-48 rounded-lg border border-border-primary bg-popover p-1 shadow-menu`, `role="menu"`; align `left-0` or `right-0` to the trigger.
- **Item:** `flex w-full items-center justify-between gap-3 h-8 px-3 rounded-lg text-body-lg text-left text-foreground transition duration-150 hover:bg-accent focus-ring`. A choice list uses `role="menuitemradio"` with `aria-checked`; the selected item is `bg-primary-light text-primary` with a check icon. An action list uses `role="menuitem"` with a leading icon.
- **Behaviour:** opens focused on the selected (or first) item; Up / Down move, Esc closes and returns focus to the trigger, an outside click closes, choosing an item updates the trigger label and closes.

### Summary Header (hero, sticky)
**Role:** The identity of the entity a page is about, with the page's tabs

The same hero serves every record-detail page, not only people: the circular tile holds an icon in `bg-primary-light text-primary` when there is no photo (e.g. a ticket), the metadata line carries the status / priority / SLA badges, and the page's actions sit on the right (one Primary Button, the rest Border Buttons).

`sticky top-[var(--header-h)] z-30 bg-card border-b border-border-primary` — a **white** banner (`bg-card`) that stays pinned beneath the global Header / Top Bar, content in `max-w-7xl mx-auto px-5`. Expanded: circular avatar (`size-16`), title (`text-h3 font-medium`) alone — no type tag, a description, a metadata line with quality badges, and the page's one Primary Button on the right; the identity block has `pb-5` (20px) beneath it, then a full-width divider (`border-t border-border-primary`) separates it from the underline Tab Bar, which closes the hero. **No Metric Cards in the hero** — figures belong to the content below it (or to the quick-view dialog). After about 140px of scroll it **morphs** into the compact layout (hysteresis so it never flickers): the avatar eases from `size-16` to `size-10`, the title from `text-h3` to `text-h6`, the padding tightens, and the description and metadata fold away with a `grid-rows-[1fr]` → `grid-rows-[0fr]` plus opacity transition (never a fixed height), leaving avatar + name + action + tabs. The morph is `duration-300 ease-out` and is switched off with `motion-reduce:transition-none`; it is the one sanctioned transition longer than the 120–180ms norm because it changes layout, not just a state. Hero and header together are published as `--stack-h` for sticky offsets and scroll margins. The hero holds nothing but identity and tabs — in-page navigation lives below it. The back-link (`← Back to …`, `text-body-lg font-medium text-primary`) is the hero's first row, **inside the same element** — never a separate strip above it: two adjacent `bg-card` surfaces each draw their own dark-mode top-edge sheen and the seam reads as a cut. It folds away with the rest of the detail when the hero condenses; folded rows are made `inert` so they cannot be tabbed into while invisible.

### Dialog
**Role:** Previews and detail views over the page

Container: `m-auto w-[calc(100%-2rem)] max-w-dialog-md max-h-[calc(100dvh-2rem)] p-0 overflow-hidden rounded-lg border border-border-primary bg-popover text-popover-foreground shadow-dialog backdrop:bg-overlay` (`max-w-dialog-lg` for detail views).

- Native `<dialog>` opened with `showModal()`; Esc, the close button, a Close button and a backdrop click (`e.target === dialog`) all close it; focus returns to the trigger; page scroll is locked while open.
- Header `shrink-0 px-6 py-3` (fixed), then `h-px bg-border-primary`, scroll area `grow min-h-0 overflow-y-auto scroll-thin`, footer `shrink-0 px-6 py-3 border-t border-border-primary` (fixed) with the Primary Button last.
- Section eyebrow inside a dialog: `text-label-lg font-medium uppercase tracking-wide text-muted-foreground`.
- Entry animation is global (`dialog[open]`), 160ms on transform/opacity, reduced-motion safe.

### Video Player
**Role:** Mock player for video posts — media is `bg-media`, controls `text-media-foreground`

Frame `relative w-full rounded-lg overflow-hidden bg-media text-media-foreground`; control bar `bg-linear-to-t from-media-scrim to-transparent`; progress `h-1 rounded-full bg-media-track` with fill `bg-media-foreground`. Controls: play/pause, elapsed / total in `font-mono tabular-nums`, mute, fullscreen — all `<button>` with `aria-label`. This is the sanctioned use of a gradient besides the card sheen.

### Titled Card (icon + section title)
**Role:** Every information group on a case/detail page — a Panel Card whose header carries a leading icon tile

Header `flex items-center justify-between gap-3 px-4 py-3 border-b border-border-primary`; title `inline-flex items-center gap-2.5 text-body-lg font-medium` with a tile `size-7 rounded-lg bg-secondary text-muted-foreground` holding a `text-icon-md` icon. Right slot: counts, badges or `h-8` actions. **Accent variant** (an editable block inside a read-only card): `border-primary`, header `bg-primary-light border-primary-soft`, tile `bg-primary text-primary-foreground`. Nested cards inside a card are `bg-transparent`.

### Form Field
**Role:** Label + control + hint + inline error, one vertical unit

- Label `text-body-md font-medium`, required mark `text-error` after the label (`*`); control wrapper `mt-1.5`; hint `mt-1.5 text-label-lg text-muted-foreground`.
- Control (input / select / textarea): `h-8 w-full px-3 rounded-lg border border-input bg-card text-body-lg placeholder:text-font-placeholder focus-ring aria-invalid:border-error`. Select = native `appearance-none` + `ph-caret-down` at `right-3`. Textarea `h-auto py-2.5 leading-6 resize-y` with a right-aligned counter `text-label-lg text-muted-foreground font-mono tabular-nums` ("N / max karakter").
- Error `text-label-lg text-error` with `ph-warning-circle`, hidden until validation fails; the control gets `aria-invalid="true"`. Grid: `grid gap-4`, two-up fields `sm:grid-cols-2`.
- **Multi-select** (Dasar Hukum & Pasal): control-styled button showing selected values as chips `h-6 px-2 rounded-lg bg-primary-light text-primary border-primary-soft`; list `role="listbox" aria-multiselectable`, option `h-8 aria-selected:bg-primary-light aria-selected:text-primary` + trailing check.

### Dropzone (file upload)
`rounded-lg border border-dashed border-border-secondary bg-secondary p-4 text-center transition duration-150 hover:border-primary`; drag-over / hover edge `border-primary`. Content: `ph-file-pdf text-icon-2xl`, file name `text-body-md font-medium`, hint `text-label-lg text-muted-foreground` (turns `text-error` on a wrong type or size). The real `<input type="file">` is `sr-only` inside a `<label>` so it stays keyboard accessible.

### Status Scales (case workflow)
Status, verification, priority, SLA and success are five different questions — each has its own scale, and a table cell never holds two badges. **Red (`error`) is reserved for genuinely bad outcomes**: SLA more than 150% of its limit, a success rate below its threshold.

| Concept | Rendering | Scale |
|---|---|---|
| Status Tiket | `badge` with dot | Diterima `neutral` → Proses `info` → Penyampaian Rekomendasi `primary` → Selesai `success`; Ditolak `warning` (closed outcome, not an alarm) |
| Status Verifikasi | dot `size-2 rounded-full` + plain `text-body-md` | Belum `bg-muted-foreground` · Sebagian `bg-info` · Terverifikasi `bg-success` |
| Prioritas | tag, not a badge | URGENT `bg-quaternary-light text-quaternary-base border-quaternary-soft` with bolt icon · MEDIUM outline `border-border-primary text-muted-foreground` |
| SLA | clock icon + duration text + `h-1.5` bar | `bg-info` normal → `bg-tertiary-base` ≥75% → `bg-quaternary-base` over limit → `bg-error` over 150%; closed tickets `bg-muted-foreground` |
| Keberhasilan | `badge` % + "N ✓ / N ✗" in `font-mono` | ≥ threshold `success` · below the threshold `error` (a plainly bad result) |
| Status Tautan | `badge` with dot | Sudah Tidak Dapat Diakses `success` · Masih Dapat Diakses `warning` · unchecked `neutral` |

Gauge with a threshold: `h-2 rounded-full bg-secondary` track, fill by the tone above, a `w-0.5 bg-foreground` marker at the threshold with its label beneath.

### Data Table — report list additions
- Wrapper `overflow-auto scroll-thin` with a max height; rows follow the table style above (`py-3`, hairline dividers, no zebra); long text `block max-w-* truncate` with a `title`.
- **Column visibility popover** ("Atur Kolom"): trigger is the dropdown trigger; panel `w-72 max-h-96 overflow-y-auto rounded-lg border bg-popover p-2 shadow-menu`, one `h-8` checkbox row per column (`accent-primary`), footer ghost buttons "Atur ulang" / "Tampilkan semua". The Aksi column is locked on.
- **Pager footer**: `px-4 py-3 border-t` (card surface) — "Menampilkan X–Y dari Z data", rows-per-page select, then first / prev / numbers / next / last using the pager button.
- **Toolbar is one row:** search · filter dropdowns · (right) `Atur Kolom` as an icon-only Icon Button (`ph-columns`, `size-8`, `aria-label` + `title`, no visible label), then `Ekspor` as a labelled Border Button (`ph-download-simple` + text) · the page's primary action (`+ Form Baru`). There is no separate page-header row above the table; the tab's context lives in the tab label. Quick filters are one Dropdown with a `Filter cepat:` prefix, not a row of pills. On narrow screens the filters collapse behind one `Filter & Kolom` trigger while the primary action stays visible beside it.
- **Frozen columns (wide tables):** freeze only what must stay readable — the status + action columns at the right edge — as `sticky right-*` with `bg-card` (`group-hover/row:bg-accent`) and a plain `border-l` on the first frozen cell. **No shadow**; the identifying column (e.g. the URL) scrolls with the rest.
- **Pinned action column:** the last (`Aksi`) column is `sticky right-0 bg-card border-l` (header cell `z-10`, row hover via `group/row` → `group-hover/row:bg-accent`) so it stays on screen while the other columns scroll sideways.
- URL cells show a truncated link; the full URL appears in a tooltip (`role="tooltip"`, `bg-popover shadow-menu`) on hover and focus.

### Switch (inline toggle)
`<button role="switch" aria-checked>` — track `group/sw relative inline-flex h-5 w-9 rounded-full border border-border-secondary bg-secondary aria-checked:border-primary aria-checked:bg-primary focus-ring`, knob `absolute left-0.5 size-3.5 rounded-full bg-muted-foreground group-aria-checked/sw:translate-x-4 group-aria-checked/sw:bg-primary-foreground`, 150ms. It saves on click (no form) and confirms with a Toast; the `aria-label` names the row it belongs to.

### Settings / Reference Page (reusable template)
**Role:** Admin master-data pages that share one frame — only the entity name, descriptive subtitle and modal help copy change

- **Entry and chrome:** it is a standalone page opened from the profile (user) menu — not from the sidebar — so it has no app sidebar or header: a `Back` Border Button (with arrow icon) at the top left, the theme Icon Button at the top right, then the page title (`text-h2`) with a one-line description, then the secondary nav + panel grid. Profile-menu entries may carry `href` and navigate on click.

- **Secondary nav** (left, `lg:grid-cols-[240px_minmax(0,1fr)] gap-4`, sticky): a `rounded-lg border p-3` panel that is white in light mode (`bg-card`) and has **no fill** in dark mode (`dark:bg-transparent`, it sits on the canvas), with no title of its own. Each group has a heading (`px-3 pb-2 text-body-lg font-medium text-foreground`) and groups after the first are separated by `mt-3 pt-3 border-t border-border-primary`. Rows (`gap-1` / 4px apart) are `flex items-center gap-2 h-8 px-3 rounded-lg text-body-lg` with a leading outline icon (`text-icon-sm`, 14px); idle `text-muted-foreground hover:bg-accent hover:text-foreground`, active a solid `bg-primary text-primary-foreground font-medium` fill with the icon switched to its `ph-fill` form and `aria-current="page"`. Below `lg` it becomes a native select with `optgroup`s.
- **Panel:** no description header. The toolbar (search input · `N values` counter · optional group filter, with the primary Add button at the right) sits **directly on the canvas** — never wrapped in a card — and the Data Table lives in its own `rounded-lg border bg-card` card below it (`gap-4` between them).
- **Search** is on every reference page, placed first in the info row (search input with a placeholder named after the reference (`Cari jenis laporan...`, `Cari platform...`), then the `N nilai` counter, with `+ Tambah` at the right).
- **Row:** a drag handle (`ph-dots-six-vertical`, `size-6`, `cursor-grab`) at the left of the Nama cell reorders by drag and by ArrowUp / ArrowDown; the Urutan number follows position after every move. The handle is disabled while a search filter is active.
- **Extra columns:** a reference may add columns around Nama (`lead` before it, `mid` after it — e.g. Kategori: Jenis Konten · Nama · Deskripsi; Jenis Konten: Prioritas Bawaan; Platform: Ikon) with matching modal fields; when it is grouped (Kategori by Jenis Konten) a group filter Dropdown (`Semua jenis konten`) follows the search input, Urutan counts inside each group and reordering is limited to a group. Long text is `truncate` with a `title`.
- **Actions:** edit is always an Icon Button; the Aksi column is pinned (`sticky right-0`). A system default shows a lock (`ph-lock-simple text-muted-foreground cursor-not-allowed`, `ml-2`, tooltip + `aria-label` "Nilai bawaan sistem — tidak dapat dihapus", not a button); a user-added value shows a trash Icon Button in `text-error` that opens a confirm dialog.
- **Empty state:** list icon, "Belum ada data", and a primary "Tambah data pertama" button.
- **Form dialog** (add / edit / confirm): the Dialog container at a fixed **600px** width (`max-w-150`) with no divider lines — `p-6`, a `text-h5` title with the close Icon Button, a `text-body-lg text-muted-foreground` help sentence ending in a full stop, the fields (Form Field, `grid gap-4`), then the footer right-aligned: secondary Cancel, then the primary action. Validation is inline; on submit the primary button shows `ph-spinner animate-spin` and is disabled until saved.

### Permission Matrix Dialog (checklist form)
**Role:** A long add / edit form whose second half is a large access checklist (menus and actions) — used by the Administrator Settings "Add Permission" page. Header and footer are fixed; basic info and the access list share **one** scroll container and only the tab / toolbar row sticks to its top.

- **Container:** the Dialog at `max-w-dialog-xl` (55rem), `max-h-[min(94dvh,880px)]`, `backdrop:backdrop-blur-sm`. Below `md` it is a full-screen sheet (`max-md:h-dvh max-md:w-full max-md:rounded-none`) and the toolbar is no longer sticky.
- **Header** (`px-5 pt-4`, no divider): `size-10` icon tile, title `text-h5 font-medium`, one-line subtitle, ghost close button. **Footer** (`border-t px-5 py-3`): live summary left (`N menu dipilih`, `aria-live="polite"`, plus a non-blocking `text-warning-deep` line with `ph-warning` when nothing is selected), Cancel and the primary submit right (spinner inside while saving).
- **Basic info** (target ≤ 190px, scrolls away with the list): `sm:grid-cols-2` — Name | Code, Description (`rows="1"`, auto-grows to 3 lines) | Parent. Helper copy for Code and Parent lives in an info icon (`ph-info`, focusable, `role="tooltip"` bubble) next to the label and is referenced by `aria-describedby`. Only Name and Code keep a reserved one-line note (`mt-0.5 min-h-5`, `text-error` + `ph-warning-circle`) so validation never shifts the layout.
- **Toolbar** (`md:sticky md:top-0 md:h-13 z-20 border-y bg-popover px-5`, one row): underline tabs with counts at the left (`Main Menu (12)`); at the right a ~200px search, a compact `h-8` filter select (`Semua / Terpilih / Belum dipilih`) and an overflow icon button (`ph-dots-three`, `aria-haspopup="menu"`) whose `role="menu"` panel (`w-64 rounded-lg border bg-popover p-1 shadow-menu`) holds Expand all / Collapse all, a tab-scoped "Pilih semua di tab ini" (`menuitemcheckbox`, true / mixed / false), "Hapus semua pilihan" and an inline "Salin akses dari..." list. Arrow keys, Home / End, Esc (returns focus to the button) and outside click are supported.
- **List surface:** the access list area (`#list-scroll`) is `bg-card` (white in light mode), so the group cards read as outlined white cards on a white surface.
- **Main Menu = accordion, all collapsed by default:** one bordered white card (`bg-card`, white in light mode) per level-0 item plus one "Menu lainnya" section for the single menus. The whole header row is the toggle (`button` with `after:absolute after:inset-0`, `aria-expanded`, `aria-controls`); the tri-state "All" checkbox sits above it (`relative z-10`) and does not toggle. A header with a selection gets `bg-primary-light` and a foreground-weight `n/total` count. Body = `grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 gap-x-1 gap-y-0.5 p-2`, rows `h-8`, long labels `truncate` with a `title`. A group opens by itself when search hits are inside it, when the "Terpilih" / "Belum dipilih" filter has rows in it, or when a "Salin akses dari..." copy left a selection in it; a manual toggle overrides the automatic state until the next search / filter change. Auto-opening never moves focus out of the search field.
- **Matrix corners:** the table wrapper cannot use `overflow-hidden` (it would break the sticky header), so the four corner cells carry the card radius themselves (`rounded-tl-lg`, `rounded-tr-lg`, `rounded-bl-lg`, `rounded-br-lg`).
- **Administrator = matrix:** one `bg-card` table with a sticky header (`md:sticky md:top-13`, column checkbox + label) and a sticky first column; rows ~36px so all eight fit without scrolling at 1324×836; unavailable cells show `—`. Create & Update, Delete and Manage Member require View: checking one checks View and locks it (`aria-disabled="true"`, `opacity-60`, tooltip "Dibutuhkan oleh akses lain").
- **Dirty state:** Esc, the close button, the backdrop and Cancel open the stacked "Buang perubahan?" confirm only when something changed; Esc inside the confirm means "Lanjut edit".
- **After save:** the new table row is `bg-primary-light` for about 2.5 seconds and a toast reports `Permission 'X' ditambahkan · N menu`.

### Settings page table row additions
- **Name cell:** `size-9 rounded-full` avatar with the two-letter initials (`text-label-lg font-medium`, a `{brand}-light` tint with the matching base text colour, chosen deterministically from the row code), then name `text-body-lg font-medium` over code `text-label-lg text-muted-foreground`.
- **Access chip:** `inline-flex items-center gap-1 h-6 px-2 rounded-lg border text-label-lg font-medium` — neutral (`border-border-primary bg-secondary text-foreground`) for counts, primary tint (`border-primary-soft bg-primary-light text-primary`) with a `ph-shield` icon for the "Super role" entry.
- **Footer:** `Showing 1–4 of 4 permissions` (`text-body-md text-foreground`, numbers `font-medium font-mono tabular-nums`), the rows-per-page select, then Previous / page numbers / Next as independent pager buttons; Previous and Next are `disabled` when there is no other page.
- **Pinned action column:** the "…" icon button column is `sticky right-0 bg-card border-l` (header cell too), as in the other Settings tables.
- **Secondary nav** uses the Settings / Reference Page pattern unchanged: solid `bg-primary` active row with the `ph-fill` icon, group headings `text-body-lg font-medium`, native select with `optgroup`s below `lg`.

### Sticky Action Footer
`fixed bottom-0 right-0 left-0 lg:left-[var(--sidebar-w)] z-30 h-16 px-5 border-t border-border-primary bg-card`; save state on the left (`ph-check-circle text-success` + "Semua perubahan sudah tersimpan"), actions on the right with the Primary Button last. Floating utility buttons (download) move up to `bottom-24` on pages that have it.

**Dirty state:** the status text reads "Tidak ada perubahan" until something changes; then it reads "Ada perubahan yang belum disimpan" and a Ghost Button (`ph-arrow-counter-clockwise` + "Batalkan Perubahan") appears to the left of the primary action, restoring the last committed state.

### Toast
`fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] h-8 px-4 rounded-lg border bg-popover shadow-menu`, leading icon `text-icon-lg text-success`, `role="status"`, auto-hides after ~2s. Used for autosave ("Draft tersimpan") and action results.

### Page Tab Panels (sticky)
A white strip `sticky top-[var(--header-h)] z-20 rounded-lg border bg-card px-4` of underline tabs (`role="tablist"`, icon + label, ArrowLeft / ArrowRight move between them). Each tab owns a real `role="tabpanel"`; only the selected panel is shown and **each panel is rendered the first time it opens** (a heavy panel such as a 40+ row table is never built up front). Panels already built stay in the DOM so form input survives a tab switch; values derived from other panels (e.g. the success gauge) refresh when their tab is shown. The selected tab is mirrored in the URL hash.

### Module Page with Secondary Nav (Manajemen Aset)
**Role:** A module whose pages (Dasbor · Media Sosial · Online Media · Daftar · Anotasi) are switched from a left sidebar instead of a tab bar. It reuses the **Settings / Reference Page** frame (`mockup/web-html/asset-bssn`, same as `reporting-case/web-settings.html`): a standalone page with no app header.

- **Frame:** a first row with the `Back` Border Button (`Back`) on the left and the theme Icon Button on the right; then `<h1 class="text-h2 font-medium">` with a one-sentence description under it (`mt-1 text-body-lg text-muted-foreground`) — **no breadcrumb**; then `grid gap-4 lg:grid-cols-[208px_minmax(0,1fr)] min-[90rem]:grid-cols-[240px_minmax(0,1fr)] items-start` (208px sidebar on laptops, 240px from 1440px; use `rem` for the breakpoint so it sorts after `lg`).
- **Secondary nav:** exactly the Settings / Reference Page nav — sticky `rounded-lg border p-3` panel (`bg-card`, `dark:bg-transparent`), rows `h-8 px-3 gap-2` with an outline `text-icon-sm` icon, active row `bg-primary text-primary-foreground font-medium` with the `ph-fill` icon and `aria-current="page"`. With a single group it has no group heading. Below `lg` it is a native select. Each row is a link to its page; pages that are not part of the mockup are inert.
- **Container:** `<main class="min-h-screen max-w-7xl 2xl:max-w-[1440px] mx-auto p-5 pb-20 flex flex-col gap-4">` — the bottom padding keeps the floating download button off the last card. The content column is a container-query root (`@container min-w-0`) and every gap between blocks is the one system value `gap-4` (16px) — filter row, metric cards, chart cards, the listing card, and the cards inside a grid. Grids answer to the *column*, not the viewport.
- **KPI strip (Metric Block, one surface):** the five KPIs live in **one card** (a standard card — `rounded-lg border border-border-primary bg-card overflow-hidden` — wrapping an inner `grid gap-px bg-border-primary`, every cell `bg-card p-4`; the hairlines between cells come from the 1px gap, so the outer border and the dividers are exactly the colour of every other card border). Each cell is only a label (`text-label-lg font-medium text-muted-foreground`, **capitalised as written, not uppercase**, reserves two lines with `min-h-9` so the values line up) and a value (`mt-1 text-h2 font-mono tabular-nums leading-none`) — **no icon tiles**. Columns follow the content column: `grid-cols-1` → `@sm:grid-cols-2` (the fifth cell spans both) → `@[60rem]:grid-cols-5`.
- **Chart cards (3 across from `@[60rem]`, 2 from `@2xl`, the odd one spans the row):** `grid items-stretch`. Header `flex items-start justify-between gap-3 border-b px-4 py-3` with two groups: on the left **title + description** together (`min-w-0`; title `line-clamp-2 text-h6 leading-5 font-medium`, description `mt-1` directly under it), on the right the **icon buttons** (`shrink-0`, two `size-7` Icon Buttons), then the description at full width on **one line with an ellipsis** (`mt-1 truncate text-body-md leading-4.5 text-muted-foreground`, the full text in `title`). Body `p-4`: the Donut Chart Card body. The three cards are `row-span-2 grid grid-cols-[minmax(0,1fr)] grid-rows-subgrid gap-y-0` items of one grid, so their headers share the tallest header's height and the donuts still start at the same y.
- **Filter row:** one quiet toolbar of 32px outlined controls (`flex flex-wrap items-center justify-between gap-3`): on the left a single Dropdown trigger that carries its own label — funnel icon, `Filter` (muted), a `h-4 w-px bg-border-primary` divider, then the chosen value and a caret; on the right the segmented time range in its white container (the group is `h-8 p-1` with `h-6` segments, so the whole row is exactly **32px** tall) and the date range as an *outlined* trigger (calendar icon + text, `DD.trigger` style) — the only filled control in the row is the active segment.
- **Section tabs merged with the listing card:** the Tab Bar (underline) is the **first row of the Panel Card** it controls, not a separate block above it: `role="tablist"` `flex gap-6 overflow-x-auto scroll-thin border-b border-border-primary px-4`, each tab `h-11 border-b-2 -mb-px` (active `border-primary text-primary` overlaps the row divider), text only — **no icons**, same style as every Tab Bar. Under it come the toolbar row, the content and the pager inside the same card. Arrow keys / Home / End move between tabs.
- **Listing panel search:** the search input in the panel toolbar is `bg-card` (white in light mode) instead of `bg-secondary`, so it reads as a clean field on the card surface.
- **Post cards (Tampilan Postingan):** the List Card of the social widget (`web-social-list`): transparent bordered card, `p-4` body — meta row (icon avatar `size-7`, username `text-body-lg font-medium truncate`, `•`, relative time `text-label-md text-muted-foreground`, platform glyph at the far right), caption `mt-3 text-body-lg leading-5 line-clamp-5`, one dense muted mono stats row (thumbs-up · chat · share). The card has **no action footer** (no Lihat Detail / Lihat Sumber buttons). Laid out as a **masonry** (CSS columns `columns-1 gap-4 @2xl:columns-2 @[60rem]:columns-3`, each card `mb-4 break-inside-avoid`), so every card is fit-content tall and the columns fill top to bottom.
- **Two-column tool layouts:** `@3xl:grid-cols-2` / `@4xl:grid-cols-3`.

### Sub-tab Button (outlined)
**Role:** Sections inside one page (a row of equal buttons, or a left-aligned set of small pills) — one active at a time.
`cursor-pointer inline-flex items-center gap-2 rounded-lg border text-body-md font-medium transition duration-150 active:translate-y-px focus-ring`; active `border-primary bg-primary text-primary-foreground`, inactive `border-border-primary bg-card text-foreground hover:bg-accent`. Pill set: `h-8 px-3`. Card-style row (icon + label up to two lines): `min-h-14 px-4 w-full text-left` in `grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5`, icon `text-icon-xl` optional.

### Donut Chart Card
A Panel Card with title + description and a right slot of two Icon Buttons (download, full screen). The body holds a donut (`w-full max-w-44 aspect-square mx-auto`, one `circle` per slice with `stroke-dasharray`, each with a `<title>`) and a legend: colour square (`size-2.5 rounded-sm`), NAME (`uppercase`, `truncate`), then `(pct%)` with the number `font-medium text-foreground tabular-nums`. Slice order takes `chart-1 … chart-5`, then the `-bold` grades of info, quaternary, tertiary, quinary and secondary — the same token on the slice and its legend square. The donut sits above its legend (`grid-cols-1 @[17.5rem]:grid-cols-2`, `gap-x-3 gap-y-1.5 text-label-lg`).

### Listing Panel (toolbar + grid or table + pager in one card)
A Panel Card with a toolbar row (`px-4 py-3 border-b`, search `bg-secondary` left, one primary Button right), the content flush (a Data Table, or `p-4` with a `grid gap-4 md:grid-cols-2 xl:grid-cols-3` of nested transparent cards), and the pager as the footer. Long metric labels wrap (no truncation) and reserve two lines (`min-h-9`) so the values of a row line up. A table that is loading shows 10 skeleton rows (`bg-border-primary animate-pulse`) and the pager reads `Halaman 1 Dari 0`.

### Account Form Dialog (Tambah Akun)
**Role:** One reusable form dialog opened by the four "+ Tambah …" buttons of Media Sosial (`asset-bssn/js/add-modal.js`); its title never changes and only the placeholder of the **Tipe** dropdown differs per opener (`Personal` / `group` / `page`).

- **Container:** the Settings / Reference Page **form dialog** (same as `reporting-case/web-settings`): fixed **600px** (`max-w-150`, `w-[calc(100%-2rem)]`, `max-h-[calc(100dvh-2rem)]`), `p-6`, **no divider lines**. Header = `text-h5 font-medium` title with a `mt-1 text-body-lg text-muted-foreground` help sentence ending in a full stop, and the close Icon Button (`shrink-0`) at the right; the fields in `grid gap-4` (the middle scrolls when the form is taller than the viewport); footer right-aligned with `gap-2`: secondary **Cancel** then primary **Save**. Esc closes an open dropdown first, the dialog on the next press.
- **Fields:** Form Field rules (label `text-body-md font-medium`, required mark `text-error` ` *`, control `h-8`). Two-up rows are `sm:grid-cols-2`. A dependent field starts **disabled** (`disabled:bg-secondary disabled:text-font-disabled disabled:cursor-not-allowed`) and is enabled by the leading checkbox (`size-4 accent-primary`).
- **Dropdown (Tipe, Prioritas):** the shared Dropdown / Menu with an input-styled trigger (`h-8`, caret `text-icon-md`); the menu is as wide as the trigger; a placeholder label is `text-font-placeholder`, a chosen / default value `text-foreground`, the selected item is soft-highlighted (`aria-checked:bg-primary-light`).
- **Platform radio cards:** `h-10 rounded-lg border border-border-primary bg-card px-3 shadow-xs`, brand glyph (token colour) · name · native radio (`accent-primary`) at the right; the checked card takes `border-primary`; disabled cards are `bg-secondary opacity-50`. Three per row (`grid-cols-2 sm:grid-cols-3`).
- **Switch rows:** the Switch (inline toggle) with its state word beside it (`Active` / `Inactive`).
- **Date field:** a read-only text field (`YYYY-MM-DD`, default today) with a calendar Icon Button at the right that opens the native picker.

### AI Tool Page (input → result, Anotasi)
**Role:** A page of single-shot AI tools (`asset-bssn/js/annotation.js`): an input card and a result area, one flow for every tool.

- **Layout:** sub-tabs (outlined Sub-tab Buttons, `h-8 px-3`) then a one-line muted hint of what the active tool does; below, input card + result area in `@4xl:grid-cols-3` / `@3xl:grid-cols-2` (stacked below that, input first). The primary action sits **inside the input card, directly under the fields**, so it is visible without scrolling at 1366×768.
- **State is kept per tool** while the page is open (inputs, running request, result); switching sub-tabs never clears anything. The active tool is mirrored in `?tab=` (back / forward and reload restore it).
- **Validation:** one pattern — pressing the primary action with invalid input shows an inline message (`text-label-lg text-error` + `ph-warning-circle`) under the field, sets `aria-invalid`, focuses the first invalid field and sends nothing; the button stays enabled.
- **Loading:** the button shows a spinner and `Processing…` and is disabled, inputs are locked, the result area shows a skeleton of its own shape, after 3 s a helper line (`±30 seconds`) appears, and a secondary **Cancel** aborts the request.
- **Error:** an inline card in the result area (`bg-error-light` icon circle, **Processing failed**, one sentence in the UI language, **Try again** Border Button) plus a toast; the inputs are untouched.
- **Empty state:** icon, **No results yet** and one specific sentence per tool. The result area is `aria-live="polite"`.
- **Result cards:** label–value lists in groups under a small uppercase heading, **separated by a hairline divider** (`divide-y divide-border-primary`, each group `py-4 first:pt-0 last:pb-0`) (`text-label-lg font-medium uppercase tracking-wide text-muted-foreground`), label column fixed at `9rem` and never wrapping, empty values `—`, codes translated through one lookup table, long sentences in sentence case, tone as a Badge (Positive success · Neutral neutral · Negative error). A successful result card has a **Copy** Icon Button (`size-7`) in its header.
- **Inputs:** textareas with a character counter and a **Clear** text button; a dropzone that states exactly what it accepts (one image, `.png .jpg .svg`, 20 MB) with a file row (thumbnail, name, size, remove); a URL field validated on blur and on submit with a 16:9 embed preview after a valid submit.

---

### Queue Monitor Page (Alert: filter row → history card with accordion rows)
**Role:** A delivery-monitoring page (`mockup/web-html/alert-bssn/web-queue.html`), built from the same parts as `asset-bssn/web-media-sosial`: the Module Page frame, a filter row, Metric Cards and one Panel Card. Nothing is a modal: every detail lives in the row's accordion.

- **Frame (unchanged from the Module Page):** `Back` Border Button on the left; on the right the status elements and the theme Icon Button; `<h1 class="text-h2 font-medium">` with one muted line under it (here the breadcrumb text of the brief); then the secondary nav card + `#content`. The nav card (`rounded-lg border border-border-primary bg-card dark:bg-transparent p-3 lg:sticky lg:top-5`) also carries the active-session block under a hairline (no brand, no user profile, no group label); below `lg` it becomes the native select plus one muted line. Status elements (TERHUBUNG success badge with dot, session text, clock; no DATA DEMO tag, no avatar) are `cursor-default select-none`, never buttons.
- **Filter row (as the social media filter row):** `flex flex-wrap items-center justify-between gap-3`, all controls 32px outlined: on the left an outlined date-range container (`h-8 rounded-lg border bg-card`, two native date inputs, each limiting the other with `min` / `max`) and three Dropdown triggers that carry their own label (`Sesi`, `Status`, `Tipe`: muted label, `h-4 w-px bg-border-primary` divider, value, caret); on the right Reset (Border Button) and Terapkan Filter (Primary Button). The table changes only on Terapkan Filter / Enter in a date field / Reset; the apply button is `aria-disabled` until the draft differs, then shows a spinner + `Menerapkan…` and a skeleton. The heading "Filter Pengiriman" stays as `sr-only`.
- **Metric Cards:** the standard `UI.metricCard` (label in **Title Case** here, via `upper: false`, instead of the usual uppercase, as the KPI strip does; mono value, caption, tinted icon tile) in `grid gap-4 @sm:grid-cols-2 @[60rem]:grid-cols-4`, no custom border, colour or click behaviour; the caption is wrapped in `min-h-11` so the values of one row sit on the same line. Tones follow the metric: success / warning / error / info.
- **Panel Card:** the standard card header: title `text-h6 font-medium` (`Riwayat Pengiriman`, Title Case) with the description under it (`mt-1 text-body-lg text-muted-foreground`, here the rows / updated / source line), a right slot with the Ekspor CSV Border Button (no source tag; the source stays in the description), header content vertically centred (`items-center`); flush body; footer `px-4 py-3 border-t text-label-lg text-muted-foreground` with the counts on the left and the pager on the right (arrow buttons `size-8`). Column headers use the table header standard (`text-label-lg font-medium text-foreground`, no fill), Title Case.
- **Rows are accordions (native `<details>`, one open at a time, managed in `queue.js`):** `group/item border-b border-border-primary border-l-[3px]`, the edge is `border-l-error` on a failed row only (every other row keeps `border-l-transparent` so the columns line up); `<summary>` is the 7-column grid (`grid-cols-[7.5rem_7rem_11rem_minmax(0,1fr)_9.5rem_5.5rem]` from container `58rem`, a stacked card below it with each cell's label shown) with `hover:bg-accent focus-ring-inset`. **Motion:** the body slides open / closed (`height` + opacity, 220 ms, `cubic-bezier(0.2, 0, 0, 1)`, Web Animations API because `<details>` has no height transition; instant under `prefers-reduced-motion`), and the previous row closes at the same time. The chevron is an **Icon Button** (the same `size-8` outlined button as the other row actions, `aria-expanded`, tooltip text from the data) in the Aksi cell, the rightmost action (after the resend icon); its icon only rotates 180° (`transition-transform duration-200 ease-out`) around its own centre: the icon is a fixed `block size-5 origin-center leading-none` box, so the box centre is the glyph centre, and the state flips at click time (`data-open`) so it never lags behind the body. There is no separate eye icon. A failed row also gets `bg-error-light`; the other statuses (success, warning) are not marked on the row, only by their badge, and the status colour always comes with the badge text. There is no "open / close" text in the row: the whole row and the trailing chevron are the affordance. Icon Buttons inside the summary call `preventDefault()` so they do not toggle it twice; the chevron button, a click anywhere on the row, and Enter / Space on the summary all toggle the row.
- **Accordion body is white:** `bg-card` (white in light mode, never the tinted row colour or a grey fill), **`p-4` on every side (16px)**; the tiles inside use `p-4`, the gaps between tiles, between columns and above the action row are `gap-4` / `mt-4 pt-4`, and a tile title sits `pb-4` above its content, so every inner distance is 16px. It holds two nested tiles (`rounded-lg border border-border-primary bg-transparent p-4`, titles `text-body-lg font-medium`): the message (left, `max-h-72` scroll; the Salin Isi Pesan action is a **labelled Ghost Button** pinned to the top-right corner of the tile (`absolute right-4 top-3` on the `relative` tile, level with the title; the title row has `pr-40` so the template label stops before it); the template label sits left of it) and a column with metadata and attempt history; below them, a divider and the action row.
- **Action row order (left → right):** the note on the left; the buttons on the right ordered **Ghost (tertiary) · Border (secondary) · Primary**, primary always last / rightmost. Disabled actions use `aria-disabled` so the tooltip and focus remain. Here: Salin Message ID (ghost), Cek Detail Pesan (border; shows the whole message without the inner scroll), Kirim Ulang Sekarang (primary, active only on a failed message).
- **Message block:** the only place that does not use `font-mono`: bssn-ds maps `font-mono` to Roboto, and the message text is column-aligned, so the `<pre>` uses a fixed-width stack.
- **Toast (stacked):** top right (`fixed right-5 top-5`), up to 3, auto-hide 4s, paused on hover, `role="status"`; extends the single bottom-centre Toast above for pages that report several results.

### Analysis Tool Module (Tools › Counter Narrative: log → generate → 6-tab result)
**Role:** A tool under the sidebar's **Tools** item (`mockup/web-html/profiling-bssn/web-counter-narrative.html` and `web-counter-narrative-detail.html`), inside the profiling app shell (sidebar + sticky top bar, `Tools` active). The brief's own shell, dark theme and monospace-caps labelling are not used: the app shell, tokens, Title Case headings and uppercase badges of this design system apply.

- **Log page:** the Listing Panel of asset-bssn (social media), nothing else on the page: one Panel Card with a toolbar row (`px-4 py-3 border-b`: search `bg-secondary` on the left, the Primary Button `Generate` on the right), the flush Data Table, and the pager as the card footer. The title lives in the top bar, so the card has no header. Table: plain header (`px-4 py-2.5`, Title Case, sticky `bg-card`), sortable columns (Issue, Client, Scope, Audience, Created Time, Status: a header button with a caret that turns primary, `aria-sort`), `min-w-[1180px]` inside `overflow-x-auto scroll-thin`; the table wrapper needs `min-w-0` inside the flex column or the page widens on phones. Cells: `No.` mono muted; Issue = bold title (wraps) + muted `case file: <status>`; Status = badge (`DONE` success, `PROCESSING` warning with dot, `FAILED` error, assumed); Result = Border Button (`<a>` when done, `disabled` otherwise); Action = trash Icon Button (`aria-label` names the row) opening the delete confirmation. Pager: rows-per-page select (10 / 25 / 50), `Menampilkan a–b dari n · periode acuan …` (`aria-live`), and independent buttons `Sebelumnya`, page numbers, `Selanjutnya`. Newest first, hover `bg-accent`, empty state when a search has no match.
- **Generate dialog:** the Account Form Dialog (`max-w-150`, `p-6`, native `<dialog>`, no dividers). Topic is required and autofocused; Scope / Client / Audience are textareas; Start / End date are two date inputs side by side (End has `min` = Start and an inline error). The yellow help line (`text-warning-deep`, info icon) shows only while Topic is empty; `Generate` is `disabled` until Topic is filled and the dates are valid. Submit closes the dialog and inserts a `PROCESSING` row on top that turns `DONE` (≈4 s) with a toast.
- **Detail page header = the Summary Header (hero, sticky) of the person profile:** `#stack` is `group sticky top-[var(--header-h)] z-30 bg-card border-b`; inside, the folding back-link (`Back to Analysis Log`), an icon tile (`size-16` circle `bg-primary-light text-primary`, `ph-chats-circle`, no photo), the issue as `text-h3` title, a muted description line, a metadata line (`Client / Scope / Target Audience / Period` as muted label + `font-medium` value, status and mode badges) and one mono line `analysis_id · periode acuan · confidence`; on the right **one Primary Button with a caret, `Export`** (a Dropdown, menu right-aligned under it) whose items are `Export Report`, `Export JSON` and `Export to Agenda Setting` (`role="menuitem"`, leading icons; the trigger is `disabled` when there is no payload); then a divider and the **underline Tab Bar** (6 tabs, kept in the URL hash, arrow / Home / End keys) which closes the hero. After ~140px of scroll the hero condenses (tile `size-10`, title `text-h6`, back-link / description / metadata fold away with `grid-rows` + opacity, 300ms, off under `motion-reduce`; hysteresis back at 40px) and `--stack-h` is published. The tab panels sit below in `max-w-7xl mx-auto p-5`: a stack of standard Panel Cards at `gap-4`; a missing payload field renders no card and no gap. Loading = skeleton cards under the hero, `?state=error` = the error state with `Coba lagi`, a log row without a payload shows the empty state on every tab and disables the export buttons.
- **Metric Cards:** `UI.metricCard({ upper: false })`, labels in Title Case (the same deviation as the Queue Monitor page); the KPI values are computed from the payload (`findings.length`, `options.length`, `evidence.length`, `actions.length`) and the network numbers from the graph arrays, so Overview, the tabs and the graph cannot disagree.
- **Narrative vs Counter Narrative card:** one card, two columns split by `divide-x` (`@[48rem]`), headings coloured by meaning only (`text-error` for the narrative to counter, `text-primary` for the counter), body = label/value pairs.
- **Option cards:** nested tiles (`rounded-lg border p-4`); the selected one gets `border-primary bg-primary-light` and a `Selected` badge, the recommended one a `Recommended` success badge. Action row: `Select for Agenda Setting` (Primary) which becomes `Selected for Agenda Setting` (Border Button, muted, `aria-pressed`), `Compare` (opens a 3-column dialog, assumed) and `View Evidence`. One selection at a time, kept in `sessionStorage`; `Export to Agenda Setting` without a selection shows a warning toast and jumps to the tab.
- **Network graph (`js/cn-graph.js`, plain SVG):** force layout settled before first paint and fitted into the frame, node size from computed degree, arrows on every edge, wheel zoom, drag to pan or move a node, `Propagation View` highlights the propagation edges, `Reset` restores filters, zoom and layout. Node colours use `fill-primary / success / warning / error / info` (Actor, Narrative, Cluster, Coalition, Narrative Technique); a selected node shows a ring and dims the rest. The Node Detail aside has the graph's height.
- **Charts:** chart text (axis ticks, dates, bar names and values) is `text-label-lg` (12px) and never scales with the card: the line chart SVG is drawn at the host's real pixel width (`viewBox` = pixels, redrawn by a `ResizeObserver`), not stretched from a fixed viewBox. SVG with token classes only (`stroke-chart-1…4`, `fill-chart-*`, `bg-chart-*`): a multi-series line chart with a legend above it and a horizontal bar chart whose bars are 8px high (`h-2 rounded-full` on a `bg-secondary` track, like the Progress Bar) and whose axis ends at a round maximum above the data.
- **Severity list (Risiko & Pertimbangan):** each row is a two-column grid (`grid-cols-[5.5rem_minmax(0,1fr)]`): a fixed badge column (severity badge, or a muted dot when the item has no severity) and the text column, so every sentence starts at the same x.
- **Evidence:** `View Evidence` anywhere switches to the Evidence tab and tints the related rows (`bg-primary-light`) with a `Hapus sorotan` ghost button; relation = badge (`SUPPORTS` success, `CONTRADICTS` error).

## Do's and Don'ts

### Do
- Use `bg-card` for widget panels, `bg-popover` for dialogs only, and transparent nested cards inside panels — semantic aliases express intent.
- Apply `primary` to the primary action, links, selection, active states and the positive signal; `destructive` only to negative and critical.
- Express hierarchy with the size tokens and `font-medium` against `font-regular`; keep descriptions and names at `text-body-lg` in `text-foreground`.
- Use `rounded-lg` (8px) for every card, button, tag, input and dialog; `rounded-full` only for avatars, dots and meters.
- Use Phosphor icons at the icon-size tokens; give every icon-only control an `aria-label`.
- Keep to at most three background tones per view (canvas, card, popover); separate with `border-border-primary`.
- Put every count, timestamp, id and percentage in `font-mono tabular-nums`.
- Write UI labels in English, sentence case and verb-first; only user-generated or editorial content stays in its source language.
- Ship the light/dark toggle on every screen and use `dark:` variants only for values that are genuinely mode-specific.

### Don't
- Don't use `primary` as a card background, decoration or repeated highlight — scarcity is its power.
- Don't use a stadium pill, a radius other than 8px, or a rounded avatar square.
- Don't add a second typeface, `font-bold` or italic headings.
- Don't add shadows to cards; the only shadow tokens are `shadow-button`, `shadow-menu` and `shadow-dialog`.
- Don't use colour as the only carrier of meaning — every tint carries its label.
- Don't use `backdrop-filter`, frosted glass, neon glow, or gradients other than the card sheen and the media scrim.
- Don't place body text below `text-label-lg` (12px); `text-label-sm` and `text-label-md` are for badges and timestamps only.
- **Never use Tailwind opacity modifiers on color tokens** (`bg-primary/15`, `border-primary/30`, `hover:bg-primary/90`, `from-black/60`) — these bypass the design system. Use the designated tokens (`bg-primary-light`, `border-primary-soft`, `hover:bg-primary-bold`, `from-media-scrim`). If a token doesn't exist, add one to `variable.css` first.
- **Never copy hex values from this file or from `variable.css`** — always use the semantic Tailwind classes from `tailwind.css`.

---

## Elevation

Depth is expressed through background steps and hairlines. Dark mode adds a top-edge sheen to `bg-card` and `bg-popover`; light mode relies on the border.

| Level | Tailwind Classes | Notes |
|-------|-----------------|-------|
| Canvas | `bg-background` | Absolute base, never a card |
| Panel | `bg-card border border-border-primary` | Widgets and columns |
| Nested card | `bg-transparent border border-border-primary` | Items inside a panel — same tone as the panel |
| Raised control | `bg-secondary border border-border-primary` | Icon and secondary buttons, avatars |
| Row / control hover | `hover:bg-accent` | Ephemeral state |
| Interactive card hover | `hover:border-border-secondary` | Edge lifts, fill unchanged |
| Primary button | `shadow-button` | Top-edge highlight + ambient shadow |
| Menu | `bg-popover shadow-menu` | Dropdown and user menus — a small, soft lift |
| Dialog | `bg-popover shadow-dialog` | The only large shadow |
| Overlay | `backdrop:bg-overlay` | Behind dialogs |

---

## Surfaces

| Surface | Token | Notes |
|---------|-------|-------|
| Canvas | `bg-background` | Page background |
| Card | `bg-card` | Widget panels |
| Popover | `bg-popover` | Dialogs and floating layers |
| Raised | `bg-secondary` | Neutral controls, avatars, neutral badges |
| Muted / hover | `bg-muted` / `bg-accent` | Quiet fill / hover fill |
| Active nav fill | `bg-primary` | Behind the active nav row (text `text-primary-foreground`); an open group uses `bg-sidebar-accent` |
| Sidebar | `bg-sidebar` | Rail only |

---

## Layout

The page canvas is `bg-background` with `p-5` padding (header rows use the same `px-5`, so every left edge lines up). Dashboards are widget grids: `grid grid-cols-1 lg:grid-cols-3 gap-4`, one Panel Card per column, each `h-160` and capped to the viewport so the header and footer stay fixed while only the body scrolls. Inside a panel, cards stack with `gap-4`; list cards use `p-4`, with a media-first split (72px thumbnail beside text) for news and a stacked media block for social posts. Detail and preview views open as dialogs rather than navigating away: `max-w-dialog-md` for reading, `max-w-dialog-lg` for data-rich details, with a fixed header and footer and a scrolling body. Floating page controls (download, theme) sit bottom-right at `bottom-6`, `size-10`, in the top layer of the page (`z-50`). Mobile collapses the grid to one column and keeps dialogs at `w-[calc(100%-2rem)]`.

Listing pages (the step before a detail page) are deliberately plain: a search input, a grid of simple Person Cards, and pagination — no metrics, no view toggle, no table. They sit on the page canvas with the block gap (`gap-4`) between the three parts, inside `p-5`; the Header / Top Bar stays a single row. Sidebar and header are built once in `js/shell.js` (`Shell.mount`) and shared by every page of a flow.

Profile and detail pages add a fixed left sidebar (`w-[275px]`, `sticky top-0 h-screen`, `bg-sidebar border-r border-sidebar-border`; a drawer dialog below `lg`) beside a scrolling main column. Two-column sections use `lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)]` with the narrow column `lg:sticky` under the stack, and split panels use `lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]` with equal-height cards (`h-120 lg:h-144`) whose bodies scroll. Below `lg` every two-column section stacks in the same content order, primary column first.

**Page width rule:**
- **Full width** — widget grids, maps, fullscreen charts. No max-width on `<main>`.
- **Max-width** — text-led pages (reports, settings). Wrap content with `max-w-7xl mx-auto w-full`; the header stays full-width.

---

## Chart & Data Visualization Colors

The five chart tokens are the categorical sequence for data series. Use the base token for the active line or bar. Area fills need a tint token — add one to `variable.css` first rather than using an opacity modifier.

| Series | Token | Role |
|--------|-------|------|
| Series 1 | `chart-1` | Dominant series |
| Series 2 | `chart-2` | Comparison series |
| Series 3 | `chart-3` | Third series |
| Series 4 | `chart-4` | Fourth series |
| Series 5 | `chart-5` | Fifth series |

Grid lines `border-border-primary`, axis labels `text-muted-foreground`, tooltip `bg-popover border border-border-primary rounded-lg`. Every chart needs a legend or label and a text or table fallback.

**Dashboard cards (analytics).** Every analytics card shares one header: `shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-border-primary` with just the title (`text-body-lg font-medium`) on the left and, only where the card has them, its own dropdown(s) on the right — **no info icon beside the title and no download button**. Same slot on every card. Cards in one row have equal height (`h-128`) and their lists scroll inside (`overflow-y-auto scroll-thin scroll-fade`); a chart card may be fixed (e.g. `h-95`) with the chart measuring and filling whatever is left of the card.

**Nested scroll cue — `scroll-fade`.** Any scroll area inside the page (a list panel, a ranking) carries the `scroll-fade` utility: its top and bottom edges fade out (`mask-image`) only while there is more content in that direction, driven by `data-fade-top` / `data-fade-bottom` set from the scroll position. It tells the reader the area scrolls on its own, separate from the page.

**Two palettes, never mixed.** *Indicator palette* — each indicator keeps one tone everywhere it appears (list dot, chart legend and line, rank accent, sentiment row): the first ones take `info`, `quaternary`, `tertiary`, `quinary`, `secondary`, and the rest reuse those hues in their `-bold` grade; `primary` is never an indicator colour because it belongs to Positif (`bg-info-bold`, `stroke-quaternary-bold`, …). *Sentiment palette* — Positif `primary` (blue, the same as the Positive badge), Netral `muted-foreground`, Negatif `error`, identical in every chart and word cloud. Colour is never the only carrier: each chart has a legend with labels, points and segments carry `<title>` text, and numbers are printed.

**Chart recipes** (SVG, tokens only). *Line chart:* `viewBox` with a left gutter for mono y-labels, axis values small (`fill-muted-foreground text-label-sm`), four even grid steps (`stroke-border-primary`), **curved** 2px paths (a cardinal spline converted to cubic Béziers, control points clamped so a curve never overshoots its neighbours) in the indicator's `stroke-*` token, 3px points in its `fill-*` token with a `<title>`. *Donut:* one `circle` per slice, `stroke-width` 24, `stroke-dasharray` for the share, `transform="rotate(-90 …)"`, legend beside it with the percentage in `text-body-lg font-mono tabular-nums font-medium`. *Word cloud:* a centred `flex flex-wrap` of words whose size follows weight (`text-body-lg` → `text-h2`) and whose colour follows sentiment, each with a `title`. *Stacked bar:* a `flex overflow-hidden rounded-full bg-secondary` track, **always `h-2` (8px)** — sentiment, person breakdown, anything of segments sized with `style="width:n%"`, labelled by `role="img" aria-label`, with the values printed beside it.

**Dependency order.** On a dashboard whose list panel drives other widgets, stack the widgets by dependency, not by taste: first those that **follow the checklist** (the main chart, the per-indicator summary, then the detailed rankings), and last, with no divider, the widgets that are **independent aggregates** or have their own filter. Followers re-render the instant a tick changes and recompute from what is still ticked — totals, ordering, bars and dominant dots included. The change is announced visually: every follower gets a 1.4s `ring-2 ring-primary` (always the primary blue — never the colour of the indicator that moved, which can be yellow or orange and would read as a warning), which then clears. The ring is feedback, not decoration — it never persists.

**Flush list column.** A list that drives the page is a full-height column, not a floating card: on `lg+` it sits flush against the sidebar and directly beneath the global header with **no outer padding and no radius** (`lg:sticky lg:top-[var(--header-h)] lg:h-[calc(100dvh-var(--header-h))] lg:border-r`), and the rest of the page (`p-5`) lives to its right. Its items are **list cards** (`rounded-lg border border-border-primary p-3`, `gap-2` apart) whose description is **one line with an ellipsis** (`truncate`) and the full text in the native `title` tooltip; a checked item turns `border-primary bg-primary-light` (via `has-checked:`), so the active selection is visible without reading the checkbox. Below `lg` it is an ordinary card with the Open / Close accordion. (A `rounded-*` class that contains `rounded-lg` is forced back to 8px by the global radius rule — use `[border-radius:…]` when a breakpoint must change the radius.)

**Container-driven grids.** On a dashboard whose right column sits beside a fixed list panel, the card grids respond to the *column* (`@container` on the column, `@xl:grid-cols-2`, `@4xl:grid-cols-3`), not to the viewport; an odd card spans the row (`@xl:col-span-2 @4xl:col-span-1`). Below `lg` the list panel becomes an accordion — a header button (`aria-expanded`, Open / Close) shows or hides its body — and the card grids stack.

**Network graph.** Nodes are circles coloured by entity kind (`fill-primary` for people, `fill-chart-4` for organisations) with a legend; edges are `stroke-border-secondary` — solid for a direct relation, dashed (`stroke-dasharray`) for a hierarchy relation. Selecting a node (click or Enter) outlines it (`stroke-foreground`), recolours its edges `stroke-primary`, dims the rest with `opacity-25` / `opacity-30`, and highlights the matching table row (`bg-primary-light`); selecting a row does the reverse. Every node is focusable with an `aria-label` and `aria-pressed`, a caption line names the focused node, and the legend states the node and edge totals.

**Entity identity dots** (the people or groups a widget tracks) are 8px circles (`size-2 rounded-full`) placed beside the name, assigned once in `UI.FIGURES` and fixed in order: `bg-primary`, `bg-chart-4`, `bg-destructive`. The dot only helps scanning — the name is always adjacent and the dot never encodes status.

---

## Similar Brands

- **Linear** — dense dark surfaces, hairline borders, one restrained accent colour
- **Vercel Dashboard** — layered near-black ramp, tabular figures, calm technical voice
- **Raycast** — top-edge gloss on dark panels, 8px radius, keyboard-first controls
- **Datadog** — compact data panels and widget grids built for scanning
- **Stripe Dashboard** — mono tabular numerals and quiet neutral chrome around the data
