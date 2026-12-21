Copy design token CSS files into a target folder. Resolves source from `design/{platform}/{source}/`.

## Usage

```
/design-apply [--source=<theme>] [--platform=<web|mobile>] [--target=<path>]
```

All arguments are optional — defaults are resolved automatically.

Examples:
```
/design-apply
/design-apply --source=tactical --platform=web --target=mockup/web-html
/design-apply --source=fusion --platform=mobile --target=mockup/mobile-html
/design-apply --source=fusion --platform=web --target=apps/web
/design-apply --source=tactical --platform=web --target=apps/web-dashboard
/design-apply --skip-ui
/design-apply --source=tactical --skip-ui
```

---

## Arguments

| Arg | Required | Default |
|-----|----------|---------|
| `--source` | no | active theme from `design/design-system.md` |
| `--platform` | no | active platform from `design/design-system.md` |
| `--target` | no | see Step 2 |
| `--skip-ui` | no | `false` (UI component update runs by default) |

---

## Todo Checklist Processing

Before executing, create a TodoWrite task list based on the resolved mode:

**Mockup mode tasks:**
1. Resolve source + platform from `design/design-system.md`
2. Resolve target folder
3. Create `css/{source}/` and `js/` directories
4. Copy `variable.css` → `css/{source}/variable.css` (theme-pinned)
5. Copy `tailwind.css` → `css/{source}/tailwind.css` (theme-pinned)
6. Generate `css/styles.css` (shared, generic only)
7. Generate `js/script.js`
8. Generate `js/loader.js`

**App mode tasks:**
1. Resolve source + platform from `design/design-system.md`
2. Resolve target folder
3. Create `src/styles/` directory
4. Copy `variable.css`
5. Copy `tailwind.css`
6. Update `AI_GUIDE.md` Project Docs table
7. Update UI components in `{target}/src/components/ui/` *(skip if `--skip-ui` passed)*

Mark each task `in_progress` before executing it, then `completed` immediately after. Use TodoWrite throughout execution.

---

## Execution

### Step 1 — Resolve source + platform

If `--source` or `--platform` not provided, read `design/design-system.md` and extract the active `platform` and `theme` from the Active Config table.

```
SRC = design/{platform}/{source}
```

Verify `{SRC}/variable.css` and `{SRC}/tailwind.css` exist. If not, abort and tell the user.

---

### Step 2 — Resolve target (if not provided)

If `--target` not provided:

1. Check if any `apps/web*` directory exists (e.g. `apps/web`, `apps/web-dashboard`).
   - If found → use the first match as target → **App mode**
2. If no `apps/web*` found → use `mockup/{platform}-html` as target → **Mockup mode**

If `--target` is provided:
- Starts with `mockup/` → **Mockup mode**
- Starts with `apps/` → **App mode**

---

### Step 3A — Mockup mode (`mockup/*`)

CSS destination: `{target}/css/{source}/` (theme-pinned — never overwrites other themes)
Shared CSS destination: `{target}/css/` (only `styles.css`)
JS destination: `{target}/js/`

> ⛔ **CRITICAL: Theme-pinned CSS.** `variable.css` and `tailwind.css` are copied into a **theme-specific subfolder** (`css/{source}/`) so each mockup page is permanently pinned to the design system it was built with. Changing the active design system never touches other themes' CSS folders — existing HTML mockups stay visually stable.

Run:
```bash
mkdir -p "{target}/css/{source}" "{target}/js"

# Copy token files into THEME-PINNED subfolder (never overwrite shared root)
cp "{SRC}/variable.css" "{target}/css/{source}/variable.css"
cp "{SRC}/tailwind.css" "{target}/css/{source}/tailwind.css"
```

Generate `{target}/css/styles.css` — always overwrite (shared, theme-agnostic styles only).

**Before writing:** read `design/{platform}/{source}/DESIGN.md` and find the **Typography** section. Extract the font family name and its weights (e.g. `Montserrat` with weights `400,500,600,700`). Prepend a Google Fonts `@import` for those exact weights as the first line of `styles.css`.

Write exactly:
```css
@import url('https://fonts.googleapis.com/css2?family={FontFamily}:wght@{w1};{w2};{w3};{w4}&display=swap');

/* Global base styles */
html { font-size: 14px; }

/** Scroll **/
.ps__rail-y { width:4px!important; background:transparent!important; right:2px!important; opacity:0!important; transition:opacity 0.2s ease!important; }
.ps:hover>.ps__rail-y,.ps--focus>.ps__rail-y,.ps--scrolling-y>.ps__rail-y { opacity:1!important; }
.ps__rail-y:hover,.ps__rail-y.ps--clicking { background:var(--color-border-primary)!important; width:6px!important; opacity:1!important; }
.ps__thumb-y { width:4px!important; right:0!important; background:var(--color-border-primary)!important; transition:width 0.2s ease,background 0.2s ease!important; }
.ps__thumb-y:hover,.ps__rail-y:hover>.ps__thumb-y,.ps__rail-y.ps--clicking>.ps__thumb-y { width:6px!important; background:var(--color-primary-base)!important; }

/* Cursor pointer for all interactive elements */
a,
button,
label,
select,
summary,
[role="button"],
[role="tab"],
[role="menuitem"],
[role="option"],
[onclick],
[data-ui="tab-trigger"],
[data-ui="switch-field"],
[data-ui="checkbox-field"],
[data-ui="label-field"],
[data-ui="badge"],
[data-ui="badge-secondary"],
[data-ui="accordion"],
[data-ui="breadcrumb"],
[data-ui="pagination"],
[data-ui="dropdown-menu"],
[data-ui="avatar"],
[data-ui="nav-menu"],
[data-ui="table-row"],
[data-ui="table-head"],
[data-ui="tooltip"],
[data-ui="nav-item"],
[data-ui="chip"],
[data-ui="radio-card"],
[data-ui="stepper-item"],
[data-ui="dropzone"] {
  cursor: pointer;
}
```

Generate `{target}/js/script.js` — always overwrite — write exactly:
```js
// --- theme ---
(function () {
  var DEFAULT_MODE = 'dark';
  var saved = localStorage.getItem('theme');
  var isDark = saved ? saved === 'dark' : DEFAULT_MODE === 'dark';

  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  var btn = document.getElementById('theme-toggle');
  btn.querySelector('.icon-sun').classList.toggle('hidden', isDark);
  btn.querySelector('.icon-moon').classList.toggle('hidden', !isDark);

  btn.addEventListener('click', function () {
    var nowDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', nowDark ? 'dark' : 'light');
    this.querySelector('.icon-sun').classList.toggle('hidden', nowDark);
    this.querySelector('.icon-moon').classList.toggle('hidden', !nowDark);
    setTimeout(function () {
      if (window.__reinitCharts) window.__reinitCharts();
      if (window.__onThemeToggle) window.__onThemeToggle(nowDark);
    }, 50);
  });
})();

// --- download ---
async function downloadPage() {
  const pageName = location.pathname.split('/').pop() || 'page.html';

  // Discover CSS/JS paths dynamically from the DOM — never hardcode.
  // Each HTML page pins its own theme folder (e.g. css/cyberdefend/variable.css).
  const variableLink = document.querySelector('link[href*="variable.css"]');
  const stylesLink   = document.querySelector('link[href*="styles.css"]');
  const scriptEl     = document.querySelector('script[src*="script.js"]');

  // Extract tailwind.css URL from the inline <script> that fetches it
  let tailwindUrl = 'css/tailwind.css'; // fallback
  document.querySelectorAll('script').forEach(s => {
    const m = s.textContent.match(/fetch\(['"]([^'"]+tailwind\.css[^'"]*)['"]\)/);
    if (m) tailwindUrl = m[1];
  });

  const [variableCss, stylesCss, tailwindCss, scriptJs] = await Promise.all([
    variableLink ? fetch(variableLink.href).then(r => r.text()) : Promise.resolve(''),
    stylesLink   ? fetch(stylesLink.href).then(r => r.text())   : Promise.resolve(''),
    fetch(tailwindUrl).then(r => r.text()),
    scriptEl     ? fetch(scriptEl.src).then(r => r.text())       : Promise.resolve(''),
  ]);

  const clone = document.documentElement.cloneNode(true);

  const dlBtn = clone.querySelector('button[onclick="downloadPage()"]');
  if (dlBtn) dlBtn.remove();

  const linkEl = clone.querySelector('link[href*="variable.css"]');
  if (linkEl && variableCss) {
    const s = document.createElement('style');
    s.textContent = variableCss;
    linkEl.replaceWith(s);
  }

  const stylesLinkEl = clone.querySelector('link[href*="styles.css"]');
  if (stylesLinkEl && stylesCss) {
    const s = document.createElement('style');
    s.textContent = stylesCss;
    stylesLinkEl.replaceWith(s);
  }

  clone.querySelectorAll('script').forEach(s => {
    if (s.textContent.includes('tailwind.css')) {
      const el = document.createElement('style');
      el.setAttribute('type', 'text/tailwindcss');
      el.textContent = tailwindCss;
      s.replaceWith(el);
    }
  });

  const scriptSrcEl = clone.querySelector('script[src*="script.js"]');
  if (scriptSrcEl && scriptJs) {
    const themeJs = scriptJs.split('// --- download ---')[0].trim();
    const el = document.createElement('script');
    el.textContent = themeJs;
    scriptSrcEl.replaceWith(el);
  }

  const html = '<!DOCTYPE html>\n' + clone.outerHTML;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = pageName;
  a.click();
  URL.revokeObjectURL(url);
}
```

Generate `{target}/js/loader.js` — always overwrite — write exactly:
```js
(function () {
  const registry = {};

  function define(tag, src) {
    registry[tag] = src;
    customElements.define(tag, class extends HTMLElement {
      async connectedCallback() {
        const res = await fetch(registry[this.tagName.toLowerCase()]);
        const html = await res.text();
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = html;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-component]').forEach(el => {
      const tag = el.dataset.component;
      const src = el.dataset.src;
      if (tag && src && !registry[tag]) define(tag, src);
    });
  });

  window.defineComponent = define;
})();
```

Mockup mode checklist:
- [ ] `{target}/css/{source}/variable.css` copied (theme-pinned — overwrite safe within same theme)
- [ ] `{target}/css/{source}/tailwind.css` copied (theme-pinned — overwrite safe within same theme)
- [ ] `{target}/css/styles.css` generated (overwrite — shared, theme-agnostic)
- [ ] `{target}/js/script.js` generated (overwrite)
- [ ] `{target}/js/loader.js` generated (overwrite)

---

### Step 3B — App mode (`apps/*`)

CSS destination: `{target}/src/styles/`

Run:
```bash
mkdir -p "{target}/src/styles"

# Copy token files (always overwrite)
cp "{SRC}/variable.css" "{target}/src/styles/variable.css"
cp "{SRC}/tailwind.css" "{target}/src/styles/tailwind.css"
```

After copying CSS files, update `{target}/AI_GUIDE.md`:

1. Find the `### Project Docs` section
2. Locate the row that references the active design system (contains `DESIGN.md` in the File column)
3. Replace the entire row with:
   ```
   | **`design/{platform}/{source}/DESIGN.md`** | Active design system ({ThemeName}) | Any UI work |
   ```
   Where `{ThemeName}` is the theme name capitalized (e.g. `tactical` → `Tactical`, `fusion` → `Fusion`).
4. If no such row exists yet, append it as a new row in the table.

### Step 4 — Update UI Components (App mode only, skippable via `--skip-ui`)

> **Default: ON.** Pass `--skip-ui` to skip this step entirely.

After CSS assets are copied, update every `.tsx` file under `{target}/src/components/ui/` to align with the active design system.

**Source of truth:** `design/{platform}/{source}/DESIGN.md` — this file contains the canonical component class definitions for the active theme.

**How to apply:**

1. Read `design/{platform}/{source}/DESIGN.md` — extract the **Component Classes** section (contains per-component utility class lists: button variants, badge variants, input states, card, table, tabs, etc.).
2. For each `.tsx` file in `{target}/src/components/ui/`:
   a. Map the component name (e.g. `button.tsx` → Button) to its class definitions in DESIGN.md.
   b. Replace hardcoded Tailwind utility classes in `cva(...)`, `cn(...)`, or `className=` expressions with the classes specified in DESIGN.md.
   c. Preserve component logic, props, variants structure — only update the class strings.
   d. If DESIGN.md has no entry for a component, skip that file.
3. Process all components in parallel where possible.

**Rules:**
- Never remove variant keys (e.g. `default`, `destructive`, `outline`) — only update their class values.
- Preserve `cn()` composition patterns and conditional class logic.
- Do not add or remove imports.
- If a component uses CSS variables that match tokens in `variable.css`, keep them — they resolve automatically from the copied `variable.css`.

App mode checklist:
- [ ] `{target}/src/styles/variable.css` copied (overwrite)
- [ ] `{target}/src/styles/tailwind.css` copied (overwrite)
- [ ] No `styles.css`, `script.js`, or `loader.js` generated (not needed in app mode)
- [ ] `{target}/AI_GUIDE.md` Project Docs table updated with active design system path
- [ ] All `.tsx` files in `{target}/src/components/ui/` updated to match DESIGN.md component classes *(skip if `--skip-ui` passed)*

---

### Step 5 — Set Default Theme Class on `index.html`

After all assets and components are updated, set the theme class on `{target}/index.html` (if it exists):

1. Read `design/{platform}/{source}/DESIGN.md` — find the **Theme:** line (e.g. `**Theme:** dark`).
2. Set `class` on the root `<html>` tag:
   - `**Theme:** dark` → `<html lang="en" class="dark">`
   - `**Theme:** light` → `<html lang="en" class="light">`
3. If `index.html` does not exist, skip silently.

---

## Notes

- CSS token files (`variable.css`, `tailwind.css`) are copied into **theme-pinned subfolders** (`css/{source}/`) in mockup mode. This ensures existing HTML mockups are never affected when the active design system changes.
- `styles.css` and `js/*` are shared resources — they use CSS variables and are theme-agnostic.
- For `mobile` target under `apps/`: not supported — skip and inform user.
- Print a summary of what was copied/generated when done.
