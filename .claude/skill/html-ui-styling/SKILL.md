---
name: html-ui-styling
description: UI slicing skill for generating production-ready HTML mockup pages using Tailwind CSS and the active Vibe design system. Use when asked to create, build, design, or slice any HTML UI — pages, components, dashboards, screens, layouts, forms, tables, charts, or maps. Triggers on: "buat desain html", "design html web", "design html mobile", "build ui", "buatkan ui", "buat halaman", "design this screen", "slice this ui", or any request to produce an HTML mockup file. "design html web" → output to mockup/web-html/project/{name}-project/. "design html mobile" → output to mockup/mobile-html/project/{name}-project/. Shared css/js/img/components stay at the stack root and are linked with a relative prefix (see Step 4).
---

# UI Slicing Skill

---

## 0 — Constraints (read before anything else)

⛔ **Never read or explore files inside `mockup/`** unless the user explicitly points to a specific file. They are output artifacts, not inputs.

⛔ **Never read `tailwind.css`, `variable.css`, or `variable_dark.css`** inside `design/`. These are generated artifacts. The only allowed design reference is `DESIGN.md`.

---

## 1 — Initialize Todo Checklist

At the very start of every slicing task, call `TodoWrite` to register all steps. Mark each item `in_progress` when you begin it, and `completed` immediately when done — never batch updates.

```
TodoWrite([
  { id: "read-design-system",  content: "Read design/design-system.md + DESIGN.md", status: "pending" },
  { id: "load-references",     content: "Load required reference files",             status: "pending" },
  { id: "detect-mode",         content: "Detect slicing mode (single / multi / modular) — announce selected mode", status: "pending" },
  { id: "scaffold",            content: "Confirm output path & scaffold structure",  status: "pending" },
  { id: "write-page",          content: "Write HTML page(s)",                        status: "pending" },
  { id: "finishing",           content: "Finishing {filename}.html",                 status: "pending" },
])
```

For multi-page tasks add one extra todo per page: `{ id: "page-{name}", content: "Write {name}.html", status: "pending" }`.

---

## 2 — Read the Design System

> Skip this step if `design/design-system.md` and `DESIGN.md` have already been read in the current session — the token context is already in the conversation window.

If not yet loaded:

**Call 1 — resolve active platform & theme:**
```
Read("design/design-system.md")
```
Extract `platform` and `theme`. Override with task context if an explicit stack is mentioned. Use the **Platform Reference Map** table for exact paths — never hardcode.

**Call 2 — load design tokens (parallel with call 1 if possible):**
```
Read("design/{platform}/{theme}/DESIGN.md")
```

> ⛔ Both reads are BLOCKING — do not proceed until complete.

**Confirm aloud after reading:**
- Announce design system: e.g. `"Design system: web / tactical"`
- Default mode (`dark` or `light`) from the `**Theme:**` field in DESIGN.md
- Typography font family
- At least 3 semantic color token examples
- **Store the active theme slug** (e.g. `tactical`) — use this as `{THEME}` in all CSS paths (`{ASSET}css/{THEME}/variable.css`). `{ASSET}` is resolved in Step 4

**Load additional references based on what the task needs:**

| Condition | Read |
|---|---|
| Always | `references/coding-rules.md` |
| New page | + `references/template-shell.md` |
| Adding components | + `references/data-ui-mapping.md` |
| Charts present | + `references/echarts.md` |
| Scroll containers | + `references/scrollbar.md` |
| Map present | + `references/mapbox.md` |
| Component modular mode | + `references/component-modular.md` |

---

## 3 — Detect Slicing Mode

| Mode | Trigger keywords | Output strategy |
|------|-----------------|-----------------|
| **Single page** | "buat halaman", "slice this", "buatkan UI" (1 page) | One self-contained `.html` file |
| **Multi-page** | "multi page", "beberapa halaman", "buat 3 halaman", explicit list of pages | One `.html` file per page, shared CSS |
| **Component modular** | "component", "modular", "pakai loader", "pisahkan komponen" | Separate component files + `js/loader.js` |

If ambiguous, **default to Single page**.

**After detecting mode, announce it aloud:** e.g. `"Slicing mode: Single page"` / `"Slicing mode: Multi-page"` / `"Slicing mode: Component modular"`.

---

## 4 — Scaffold Output Location

**All HTML output MUST be saved inside a project folder under `mockup/{stack}-html/project/` — never anywhere else.**

```
mockup/{stack}-html/
├── project/
│   └── {name}-project/                        ← pages go HERE
│       └── {stack}-{page_name}.html
├── css/  js/  img/  components/  data/        ← SHARED assets (never duplicate per project)
```

- `{stack}` = `web` or `mobile`. Default to `web` if not specified.
- `{name}` = the project the user named (e.g. `ima`, `isa`, `ana`) → folder `{name}-project`. **If the user does not say which project, ask** — do not guess and do not write to the stack root.
- If `project/{name}-project/` does not exist yet, create it. Never rename or move existing projects.
- Multiple pages → one file per page, same project folder.
- Pages of the same project link to each other with a bare filename (`href="web-overview.html"`); to another project use `../{other}-project/{file}.html`.

### Asset prefix — `{ASSET}`

A page lives two levels below the stack root, so every shared asset is reached with a fixed prefix:

| Page location | `{ASSET}` |
|---|---|
| `mockup/{stack}-html/project/{name}-project/*.html` | `../../` |

`{ASSET}` applies to **every** local reference: `<link href>`, `<script src>`, `fetch(...)`, `<img src>`, `url(...)`, GeoJSON/data URLs and `defineComponent(...)` paths. External CDN URLs are untouched.

```
✅ <link rel="stylesheet" href="../../css/{THEME}/variable.css" />
✅ fetch('../../css/{THEME}/tailwind.css')
✅ <script src="../../js/script.js"></script>
✅ <img src="../../img/avatar-manager.jpg" />
❌ href="css/{THEME}/variable.css"            → WRONG (resolves to the project folder, 404, page loses all styling)
❌ mockup/web-html/web-financial-metrics.html → WRONG (stack root)
❌ tactical.html                              → WRONG (repo root)
```

### Shared-asset precondition

Before writing, confirm these exist at the stack root; if any is missing, run `design-system-setup` first and do not invent copies inside the project folder:
`css/styles.css`, `css/{THEME}/variable.css`, `css/{THEME}/tailwind.css`, `js/script.js`.
(Check with `ls` on the folder names only — do not open files inside `mockup/`.)

For **Component modular** mode, see `references/component-modular.md` for loader and shadow DOM conventions.

---

## 5 — Write the Page

For new pages: use the shell from `references/template-shell.md`.

For fixes / additions: edit the existing file directly.

> ⛔ **FINISHING** — Before saving, verify `<head>` contains both (with the `{ASSET}` prefix from Step 4):
> ```html
> <link rel="stylesheet" href="../../css/{THEME}/variable.css" />
> <link rel="stylesheet" href="../../css/styles.css" />
> ```
> Where `{THEME}` is the active theme slug from Step 2 (e.g. `tactical`, `fusion`).
> If `styles.css` is missing, add it immediately after `variable.css`.
> 
> Also verify the Tailwind fetch script uses the theme-pinned path:
> ```javascript
> fetch('../../css/{THEME}/tailwind.css')
> ```
> **Never** use bare `css/variable.css` or `css/tailwind.css` — these shared paths are overwritten when the active design system changes and will corrupt existing mockups.

> ⛔ **LINK CHECK (blocking)** — after saving, run this from the project folder and fix every `missing` entry before reporting done. It reads only the file you just wrote and checks that each referenced file exists:
> ```bash
> python3 -I - <<'EOF'
> import re, os, glob
> for f in glob.glob('*.html'):
>     s = open(f, encoding='utf-8').read()
>     refs = set(re.findall(r'(?:src|href)="((?:\.\./)+[^"?#]+)', s))
>     refs |= set(re.findall(r"""(?:fetch|defineComponent\([^,]+,)\s*\(?['"]((?:\.\./)+[^'"?#]+)""", s))
>     refs |= set(re.findall(r"['\"]((?:\.\./)+[^'\"?#]*\.(?:geojson|json|png|jpe?g|svg|html|css|js))['\"]", s))
>     bare = re.findall(r'(?:src|href)="((?:css|js|img|components|data)/[^"]+)"', s)
>     print(f, len(refs), 'refs | missing:', [r for r in refs if not os.path.exists(r)], '| un-prefixed:', bare)
> EOF
> ```
> Any `un-prefixed` entry means a path lacks `{ASSET}` and will 404 from inside the project folder.

Follow all rules in:
- `references/coding-rules.md` — Tailwind, typography, icons, charts, scrollbars, maps
- `references/data-ui-mapping.md` — every structural element needs `data-ui`

---

## Special — DESIGN.md Generation

When asked to generate or update a `DESIGN.md`:
- Re-read active design system files (Step 1).
- Write a concise summary: active theme, semantic color palette, typography scale, layout contract, component quick-reference.
- Do NOT copy full token tables — summarize only tokens that components actually use.
- Output path: `{project}/DESIGN.md`.

---

## References

- `references/template-shell.md` — HTML boilerplate, dark/light toggle, download button
- `references/coding-rules.md` — Tailwind, typography, icons, charts, scrollbars, maps
- `references/data-ui-mapping.md` — `data-ui` → shadcn mapping + extra `data-*` props
- `references/component-modular.md` — Component Modular mode: loader.js, shadow DOM, naming
- `references/echarts.md` — ECharts config patterns, theming with CSS variables
- `references/mapbox.md` — Mapbox GL JS setup, marker system, panel overlay pattern
- `references/scrollbar.md` — Perfect Scrollbar CDN, init pattern, theme-aware CSS overrides
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
