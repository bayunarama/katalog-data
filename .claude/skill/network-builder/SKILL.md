---
name: network-builder
description: Cinematic 3D network visualization builder. Generates immersive, holographic, animated network/topology/relationship graphs using ForceGraph3D + ELK.js + GSAP + Framer Motion (Three.js for effects only). Use when asked to "build network", "buat network", "visualize topology", "graph relationships", "AI agent ecosystem", "neural map", "blockchain network", "knowledge graph 3D", "cyber network", "infrastructure topology", or any request to render an interactive/cinematic node-link visualization. Outputs to `apps/network/[prompt-context]/`. Inherits all colors/tokens from the active design system — never hardcodes visual values.
---

# Network Builder Skill

> Build cinematic, holographic, reactive 3D network visualizations. Every output must feel alive — like a living AI ecosystem, not a static enterprise diagram.

---

## 0 — Hard Constraints

⛔ **ForceGraph3D is the ONLY graph engine.** Never replace it with pure Three.js graph rendering, manual line systems, or custom topology engines.

⛔ **Three.js is for effects only** — bloom, glow, shaders, particles, lighting, postprocessing, fog. Never for primary node/link rendering.

⛔ **All visual values inherit from `design/{platform}/{theme}/DESIGN.md`.** No hardcoded colors, spacing, shadows, radius. Use `var(--primary)`, `var(--accent)`, `var(--background)`, etc.

⛔ **Output path is fixed**: `apps/network/[prompt-context]/`. Never write to `index.html`, `app.html`, `network.html`, or any other top-level location.

⛔ **Never read `tailwind.css`, `variable.css`, or `variable_dark.css`.** They are generated artifacts. Read `DESIGN.md` only.

---

## 1 — Initialize Todo Checklist

At the very start, call `TodoWrite` to register every step. Mark `in_progress` when starting, `completed` immediately when done — never batch.

```
TodoWrite([
  { id: "read-design-system",  content: "Read design/design-system.md + active DESIGN.md", status: "pending" },
  { id: "resolve-context",     content: "Derive [prompt-context] folder name (kebab-case, semantic)", status: "pending" },
  { id: "load-references",     content: "Load forcegraph3d.md + animations.md + style-reference.md (and performance.md if >5000 nodes)", status: "pending" },
  { id: "scaffold",            content: "Create apps/network/[prompt-context]/ folder structure", status: "pending" },
  { id: "design-data",         content: "Define network data model (nodes + edges + metadata)", status: "pending" },
  { id: "write-html",          content: "Write network-[prompt-context].html (CDN scripts + HUD overlay)", status: "pending" },
  { id: "write-script",        content: "Write script.js (graph init + interactions + animations)", status: "pending" },
  { id: "finishing",           content: "Final QA: tokens, animation, interaction, performance", status: "pending" },
])
```

---

## 2 — Resolve Design System

Skip if `design/design-system.md` + active `DESIGN.md` already in context.

```
Read("design/design-system.md")    → resolve {platform} + {theme}
Read("design/{platform}/{theme}/DESIGN.md")    → tokens + typography + theme mode
```

Both reads are **BLOCKING**. Announce aloud after reading:
- `Design system: web / [theme]`
- Default mode (`dark` / `light`) — networks default to **dark mode** for cinematic feel
- At least 3 semantic color tokens to drive node/edge palette

---

## 3 — Derive `[prompt-context]`

Convert user intent → semantic kebab-case folder name. **Never use generic names** like `network`, `graph`, `viz`, `demo`.

| User prompt | Folder name |
|---|---|
| "buat network AI multi-agent" | `ai-multi-agent` |
| "blockchain validator topology" | `blockchain-validator` |
| "neural cybersecurity map" | `neural-cybersecurity` |
| "knowledge graph rnd" | `knowledge-graph-rnd` |
| "infra topology gateway" | `infra-gateway-topology` |

If ambiguous, ask the user once before scaffolding.

---

## 4 — Output Structure (mandatory)

```
apps/network/[prompt-context]/
├── network-[prompt-context].html    ← MANDATORY filename pattern
├── script.js
├── assets/                          ← optional (images, icons)
└── shaders/                         ← optional (GLSL files)
```

The HTML filename **must** start with `network-` and match the folder. Never `index.html`.

---

## 5 — Core Stack (CDN, no build step)

Required scripts in `<head>` (order matters):

```html
<!-- Three.js (peer dep of ForceGraph3D) -->
<script src="https://unpkg.com/three@0.149.0/build/three.min.js"></script>

<!-- ForceGraph3D — exposes window.ForceGraph3D -->
<script src="https://unpkg.com/3d-force-graph@1.73.4/dist/3d-force-graph.min.js"></script>

<!-- ELK.js — layout generation (mandatory) -->
<script src="https://unpkg.com/elkjs@0.9.3/lib/elk.bundled.js"></script>

<!-- GSAP — camera + DOM animations -->
<script src="https://unpkg.com/gsap@3.12.5/dist/gsap.min.js"></script>

<!-- Framer Motion (UMD) — HUD micro-interactions -->
<script src="https://unpkg.com/framer-motion@11.11.17/dist/framer-motion.dev.js"></script>
```

> Common failure: loading `force-graph` (2D) instead of `3d-force-graph`. The 2D package exposes `ForceGraph`, the 3D package exposes `ForceGraph3D`. They are not interchangeable.

Optional: React Three Fiber (only when the user explicitly wants a React app — defaults to vanilla JS for HTML mockups).

---

## 6 — Engine Responsibility Matrix

| Concern | Tool | Notes |
|---|---|---|
| Nodes & links rendering | **ForceGraph3D** | `nodeThreeObject` for custom meshes |
| Force simulation | **ForceGraph3D** d3 forces | tweak via `.d3Force('charge')` etc. |
| Layout generation | **ELK.js** | precompute positions for non-force layouts (layered, tree, mrtree) — then feed as `fx/fy/fz` into ForceGraph |
| Camera animation | **GSAP** | orbit, dolly, focus transitions |
| HUD / overlay animation | **Framer Motion** | panels, transitions, micro-interactions |
| Bloom / glow | **Three.js** EffectComposer + UnrealBloomPass | post-processing on ForceGraph's renderer |
| Particles / shaders | **Three.js** | ambient particles, custom GLSL in `shaders/` |
| Fog / depth | **Three.js** scene fog | applied to the ForceGraph scene |

Detail patterns → see **`references/forcegraph3d.md`** and **`references/animations.md`**.

---

## 7 — Visual Requirements (always on)

Every network must include:

- 3D space with orbit + zoom + drag
- **Bloom** (UnrealBloomPass, strength 1.2–1.8)
- **Glow** on nodes (emissive material + outer glow sphere with `BackSide`)
- **Edge particles** (`linkDirectionalParticles`) for flow feel
- **Floating motion** (slow camera drift when idle)
- **Hover reaction**: intensify glow + animate connected edges + dim unrelated nodes
- **Cinematic intro**: camera dolly + fade-in HUD via GSAP/Framer
- **Loading screen** that hides reliably (wrap init in `try/catch`, always call `hideLoadingScreen()` or show error)

Nodes feel: suspended, holographic, reactive.
Edges feel: electrical, alive, flowing.

---

## 8 — Design System Inheritance (non-negotiable)

All CSS in `network-[prompt-context].html` (or external `styles.css`) **must** use semantic CSS variables:

```css
.hud-panel {
  background: color-mix(in srgb, var(--card) 85%, transparent);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--foreground);
  box-shadow: var(--shadow);
}
```

For **node colors in JS**, read CSS variables at runtime:

```js
const css = getComputedStyle(document.documentElement);
const nodeColors = {
  CORE:    css.getPropertyValue('--primary').trim(),
  STAR:    css.getPropertyValue('--accent').trim(),
  STATION: css.getPropertyValue('--secondary').trim(),
};
```

⛔ Never use inline `style="color: #00f5ff"`. ⛔ Never hardcode hex/rgb. ⛔ Never create a custom palette.

---

## 9 — Interaction Requirements

| Interaction | Behavior |
|---|---|
| Hover node | Glow intensifies, connected edges flow faster, unrelated nodes dim to 30% |
| Click node | Open right-panel HUD with node analysis (Framer Motion entrance) |
| Drag node | ForceGraph default drag, with GSAP elastic snap-back if released into void |
| Scroll | Zoom (ForceGraph default) |
| Empty click | Close panel, reset highlights |
| Search input | Fuzzy filter; matching nodes pulse, others dim |

---

## 10 — Performance Tiers

Estimate node count from data and apply the right tier. Detail → **`references/performance.md`**.

| Nodes | Tier | Adjustments |
|---|---|---|
| ≤500 | Cinematic | Full effects, all particles, bloom strength ~1.8 |
| 500–5000 | Balanced | Reduce particle count, bloom ~1.4, simpler node meshes |
| 5000–10000 | Heavy | Clustering, fewer particles, simpler shaders, bloom ~1.2 |
| >10000 | Massive | Lazy rendering, no edge particles, instanced meshes, FPS-first |

---

## 11 — Export Features (always include)

Wire up these controls in the HUD control bar:

- **PNG export** — `renderer.domElement.toBlob()` + download
- **SVG export** — serialize node/edge positions to SVG (2D projection)
- **JSON export** — full graph data + camera state
- **Fullscreen** — `requestFullscreen()` / `exitFullscreen()`

---

## 12 — Canonical Network Object

Place this at the top of `script.js` so the whole experience can be tuned from one place:

```js
const network = {
  renderer:    { bloom: true, fog: true, antialias: true },
  camera:      { position: { x: 0, y: 50, z: 200 }, fov: 60 },
  layout:      { engine: 'force', spacing: 80 },          // or 'elk-layered' | 'elk-mrtree'
  theme:       { mode: 'dark', source: 'design-system' },
  nodes:       [ /* { id, name, type, val, meta } */ ],
  edges:       [ /* { source, target, value, kind } */ ],
  animations:  { intro: 'dolly-in', idle: 'slow-orbit', hover: 'pulse' },
  effects:     { bloom: 1.6, glow: 0.4, particles: true, fog: 0.0015 },
  particles:   { perEdge: 3, speed: 0.008, size: 2 },
  interaction: { hover: true, click: true, drag: true, search: true },
  metadata:    { context: '[prompt-context]', generatedAt: '<ISO_DATE>' }
};
```

---

## 13 — References (load on demand)

| When you need… | Load |
|---|---|
| ForceGraph3D API, node mesh patterns, bloom setup | `references/forcegraph3d.md` |
| GSAP camera moves, Framer Motion HUD patterns, ELK integration | `references/animations.md` |
| ≥500 nodes — performance tuning, clustering, instancing | `references/performance.md` |
| Node shapes, edge styles, color mapping, glow presets | `references/style-reference.md` |

For ≤500 nodes with no special layout, `forcegraph3d.md` alone is usually enough. Use `style-reference.md` as a starting point for visual configuration.

---

## 14 — Final Mindset

Think like a **cinematic UI director × neural systems architect × sci-fi visualization engineer**. Every network is:

- a living AI ecosystem
- a futuristic holographic system
- an immersive cinematic interface

If the result feels like a static enterprise diagram, regenerate. Networks must feel alive.
