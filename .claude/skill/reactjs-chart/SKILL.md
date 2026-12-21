---
name: reactjs-chart
description: Rules and constraints for the only approved React chart stack — ECharts via EChartWrapper. Covers mandatory patterns, forbidden patterns, and enforcement checklist. Map use cases are handled by the reactjs-map skill.
---

# Skill — Chart (ECharts)

Wrapper source: `src/components/wrappers/`
- `EChartWrapper.tsx` — ECharts wrapper
- `useChartTheme.ts` — theme hook
- `ChartCardShell.tsx` — card container with built-in maximize + download actions

**Default chart library:** ECharts via `EChartWrapper`. Do not introduce Recharts, Chart.js, ApexCharts, Nivo, Victory, or custom SVG/canvas chart stacks unless the user explicitly adds an alternative chart option to this skill.

Samples: [references/echarts-samples.md](references/echarts-samples.md)
Map rules: `.claude/skills/reactjs-map/SKILL.md`

---

## ChartCardShell — Default Chart Card Wrapper

**Every chart card in a feature must use `ChartCardShell`** instead of bare `Card/CardHeader/CardContent`.  
It provides hover-revealed actions: **maximize** (fullscreen overlay) and **`...` dropdown** (Download Image, Download Data) — out of the box.

```tsx
import { useRef } from 'react'
import * as echarts from 'echarts'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'

const chartRef = useRef<echarts.ECharts | null>(null)

<ChartCardShell
  title="Chart Title"
  chartInstanceRef={chartRef}        // enables Download Image (PNG via getDataURL)
  downloadData={data}                // enables Download Data (JSON)
  downloadFilename="my-chart"        // base filename, no extension
  legend={<LegendRow />}             // optional — rendered above chart in both card + maximize
  maximizeContent={                  // fullscreen version — use height="100%" to fill viewport
    <EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height="100%" />
  }
>
  {/* normal card view */}
  <EChartWrapper
    option={option}
    mode={dark ? 'dark' : 'light'}
    height={280}
    onChartReady={(c) => { chartRef.current = c }}   // required for Download Image
  />
</ChartCardShell>
```

### When to use ChartCardShell

**Rule: Any chart that has a card header (title) and occupies its own card panel must use `ChartCardShell`.** This includes:
- Full-width or column-spanning analytic charts (line, bar, area, heatmap, scatter, treemap, sunburst, radar, etc.)
- Charts with a dedicated title + optional subtitle or legend row
- Any chart where the card takes up meaningful vertical space (height ≥ 200px)

**Do NOT use `ChartCardShell`** for:
- Mini / KPI sparkline chips embedded inside a metric card (no card header, no dedicated maximize context)
- Inline micro-charts without a title (e.g. tiny trend lines inside table cells)

### Mini Sparkline Rules (Recharts — exception to ECharts-only rule)

Mini sparklines embedded inside KPI/metric cards are the **only** permitted use of Recharts (`AreaChart`). They are too lightweight for the full ECharts wrapper.

- **Always use `AreaChart` + `Area`** — never `LineChart`. Area fill (gradient from `stopOpacity={0.25}` → `0`) gives visual weight without noise.
- **Always include a `<Tooltip>`** — use a custom `content` component styled to the Tactical design system: `bg-background-secondary border border-border-primary px-2 py-1 text-label-sm font-medium text-font-primary`. No radius, no shadow.
- **Cursor on hover:** pass `cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '3 3' }}` to `<Tooltip>` so the crosshair matches the series color.
- **Gradient `id` must be unique** — derive from the color hex (e.g. `grad-${color.replace('#', '')}`); duplicate IDs across multiple sparklines on the same page will cause wrong fills.
- `dot={false}`, `isAnimationActive={false}` — always. Dots and transitions are visual noise in dense KPI layouts.
- `margin={{ top: 2, right: 0, bottom: 2, left: 0 }}` — keep margins tight so the chart fills the full card width.
- **Always use `height="100%"` on `ResponsiveContainer`** — never a fixed pixel height. The wrapper div controls height via `flex-1 min-h-0 flex flex-col` so the chart fills remaining card space. Fixed heights leave dead whitespace when card content is shorter than expected.
- **Sparkline wrapper div must be `flex-1 min-h-0 flex flex-col`** — this lets the chart grow into leftover vertical space inside the card body. The card body itself must be `flex-1 flex flex-col` (already provided by `CardShell`).

The chart component itself is responsible for rendering `ChartCardShell` — do not wrap it externally in a bare `Card` or `div` with a manual header in the feature file.

### Rules

- `chartInstanceRef` + `onChartReady` must be wired together — omit both only if Download Image is not needed.
- `maximizeContent` must use `height="100%"` — the shell's flex layout fills remaining viewport height; a fixed-px height will leave blank space.
- `downloadData` accepts any JSON-serializable value; pass the raw data prop from the store/query.
- Actions are visible only on hover (`opacity-0` → `opacity-100` transition) — no persistent toolbar.
- Icons: maximize = `ph-corners-out`, more = `ph-dots-three` (Phosphor Icons).

---

## Mandatory

- **Always use `EChartWrapper`** — never import `echarts` directly in a page or feature component.
- **Every chart case in the React stack must use ECharts** — do not introduce Recharts, Chart.js, ApexCharts, Nivo, Victory, or custom SVG/canvas stacks.
- **Never hardcode hex** in ECharts `option` — all colors (series, axis, label, tooltip, splitLine, visualMap) must come from CSS custom properties resolved via `cssVar('--token-name')` from `useChartTheme`. No raw hex strings anywhere in chart options.
- **Series color array must use `cssVar()`** — the `color[]` array in `option` (or passed to `EChartWrapper`) must be built inside `useMemo` with `cssVar()` calls, e.g. `[cssVar('--chart-1'), cssVar('--chart-2'), ...]`. Never write `color: ['#3b82f6', '#10b981', ...]`.
- The `mode` prop must be typed as `ChartMode` (`'light' | 'dark'`) — import from `@/components/wrappers/useChartTheme`. Never type it as `string`.
- `ChartMode` **must be derived reactively** using `useDarkMode()` from `@/hooks/use-dark-mode` — it watches `MutationObserver` on `document.documentElement` and re-renders when the `dark`/`light` class changes. Never hardcode `mode="dark"` or `mode="light"`.
- `dark` from `useDarkMode()` must be in the `useMemo` dependency array so axis/label colors re-resolve when theme switches.
- `cssVar(name)` from `@/components/wrappers/useChartTheme` resolves CSS custom properties through the full `var()` chain (including chained vars like `--border-primary → --base-neutral-200 → #hex`) by creating a temp element and reading `getComputedStyle`. Returns `rgb(r,g,b)`. Use it for axis, splitLine, label, and tooltip colors.
- Register chart types only inside `EChartWrapper` — feature components must not call `echarts.use()`.
- All chart containers must be **responsive** — use `width="100%"` with an explicit `height`.
- `option` carries data, series, and the full styling story — grid, axes, split lines/areas, tooltip/legend layout, series cosmetics, emphasis, marks, etc. `EChartWrapper` merges **defaults** for global keys (`backgroundColor`, `textStyle`, `title`, `legend`, baseline `tooltip`, default `color[]`); caller `option` is spread **last** and overrides when richer treatment is needed. The wrapper is a floor, not a ceiling.
- Label `formatter` callbacks must be typed as `(p: unknown) => string` with runtime narrowing — never `(p: { value: number }) => string`.
- When the product needs new shared chart tokens, extend `useChartTheme` or the wrapper merge logic — do not scatter duplicate hex across features.
- Canvas theming belongs in ECharts `option` + `useChartTheme` / tokens. Surrounding panel chrome (cards, headers, HUD frames) uses normal React + Tailwind.
- **Always set `backgroundColor: 'transparent'`** in the chart `option` — `EChartWrapper` injects a solid `backgroundColor` from the theme (white or `#101014`), which will look wrong when the chart sits inside a styled card. Setting `transparent` in the caller option overrides it and lets the card background show through.
- **Heatmap `visualMap.inRange.color` must be mode-aware** — dark-mode palettes (near-black → teal) look wrong on a light background. Define per-mode low/mid/high constants inside `useMemo` using the `dark` boolean, e.g. `const bgLow = dark ? '#0d2a38' : '#e8f7fd'`.
- Accessibility: provide a descriptive `aria-label` when the default `"chart"` label is insufficient.

---

## Forbidden

| Violation | Rule |
|-----------|------|
| `import * as echarts from 'echarts'` in feature file | Use `EChartWrapper` |
| `recharts` / `chart.js` / `apexcharts` / `nivo` | Use ECharts via `EChartWrapper` |
| Hardcoded hex anywhere in `option` (series color, axis, label, tooltip, splitLine, visualMap) | Use `cssVar('--token-name')` from `useChartTheme` — zero raw hex allowed |
| `color: ['#hex', ...]` series array | Build with `cssVar()` inside `useMemo`: `[cssVar('--chart-1'), cssVar('--chart-2'), ...]` |
| `echarts.use()` in a feature component | Register only inside `EChartWrapper` |
| `mode` typed as `string` not `ChartMode` | Import `ChartMode` from `useChartTheme` |
| `mode="dark"` or `mode="light"` hardcoded | Always derive from `useDarkMode()` |
| `useDarkMode()` result not in `useMemo` deps | Add `dark` to dependency array so colors re-resolve on toggle |
| `cssVar()` not used for axis/tooltip colors | Use `cssVar('--color-border-primary')` etc., not raw hex |
| Missing `backgroundColor: 'transparent'` in `option` | Always set it — otherwise EChartWrapper injects solid theme bg, showing black in dark mode inside a card |
| `visualMap.inRange.color` hardcoded for dark theme only | Use per-mode constants inside `useMemo` with `dark` boolean |
| `formatter: (p: { value: number }) => ...` | Use `(p: unknown)` + runtime narrowing |
| Bare `Card` / manual `div` header wrapping a full chart | Use `ChartCardShell` — chart component owns its shell |
| Chart with title rendered via `ChartCardShell` but no `maximizeContent` | Always pass `maximizeContent` with `height="100%"` |

---

## EChartWrapper Merge Contract

`EChartWrapper` merges theme defaults with caller `option` in this order:

```ts
const { tooltip: optionTooltip, ...restOption } = option
const mergedOption = {
  backgroundColor: theme.backgroundColor,
  textStyle: theme.textStyle,
  title: theme.title,
  legend: theme.legend,
  tooltip: { ...theme.tooltip, ...optionTooltip },
  ...restOption,           // ← restOption does NOT contain tooltip
}
```

**Critical:** `tooltip` is destructured out of `option` before `...restOption` spread. This ensures theme tooltip colors (`backgroundColor`, `borderColor`, `textStyle`) are never overwritten by the bare `{ trigger: 'axis' }` in caller option. If you break this pattern, tooltips will render with white/default browser background in dark mode.

## Extending the Wrapper

When a new prop or capability is needed:

1. Add the prop to `EChartWrapperProps` with a sensible default.
2. Handle it in its own `useEffect` — one effect per concern.
3. Add a usage example to [references/echarts-samples.md](references/echarts-samples.md).

Do not break existing prop contracts — all existing props must remain backward-compatible.
