# ECharts — Sample Code

> Default chart library. Rules and constraints: [../SKILL.md](../SKILL.md)

---

## ChartCardShell — Full Chart Card (canonical pattern)

Use `ChartCardShell` as the outer wrapper for **every** chart card in a feature.  
It adds maximize (fullscreen overlay) + Download Image / Download Data on hover automatically.

```tsx
import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { EChartsOption } from 'echarts'

export function MyChart({ data }: { data: MyDataType }) {
  const dark = useDarkMode()
  const chartRef = useRef<echarts.ECharts | null>(null)

  const option = useMemo<EChartsOption>(() => ({
    backgroundColor: 'transparent',
    grid: { top: 24, bottom: 40, left: 48, right: 16 },
    xAxis: {
      type: 'category',
      data: data.labels,
      axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11 },
      axisLine: { lineStyle: { color: cssVar('--color-border-primary') } },
      splitLine: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11 },
      splitLine: { lineStyle: { color: cssVar('--color-border-primary') } },
    },
    tooltip: { trigger: 'axis' },
    series: [{ type: 'line', data: data.values, smooth: true, symbol: 'none' }],
  }), [data, dark])

  // optional legend row — passed to both card and maximize view
  const legend = (
    <div className="flex items-center gap-4 text-label-sm font-medium text-font-secondary">
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-0.5 bg-[#60C8F0] inline-block" /> Series A
      </span>
    </div>
  )

  return (
    <ChartCardShell
      title="My Chart Title"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="my-chart"
      legend={legend}
      maximizeContent={
        // height="100%" fills the remaining viewport in fullscreen overlay
        <EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height="100%" />
      }
    >
      <EChartWrapper
        option={option}
        mode={dark ? 'dark' : 'light'}
        height={280}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
```

**Key points:**
- `onChartReady` captures the instance into `chartRef` — required for Download Image.
- `maximizeContent` always uses `height="100%"` — never a fixed px height.
- `legend` is a `ReactNode` rendered above the chart in both the card and the fullscreen view.
- `downloadData` accepts any JSON-serializable value (raw store/query data).

---

## ChartMode Derivation (canonical)

Use `useDarkMode()` — watches `MutationObserver` on `document.documentElement.classList` so `mode` re-evaluates every time the `dark`/`light` class is toggled.

```tsx
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { ChartMode } from '@/components/wrappers/useChartTheme'

const dark = useDarkMode()
const chartMode: ChartMode = dark ? 'dark' : 'light'
```

`dark` must appear in the `useMemo` dependency array so axis/label/tooltip colors re-resolve on every theme switch.

## CSS Variable Resolution (canonical)

`cssVar(name)` lives in `src/components/wrappers/useChartTheme.ts`. It creates a temp `<span>`, sets `color: var(name)`, appends to `documentElement`, reads `getComputedStyle().color`, then removes the element. This forces the browser to resolve the full `var()` chain (including chained vars like `--color-border-primary → --border-primary → --base-neutral-200 → #hex`) and returns a usable `rgb(r,g,b)` string.

```ts
// src/components/wrappers/useChartTheme.ts (already implemented)
export function cssVar(name: string): string {
  if (typeof document === 'undefined') return ''
  const el = document.createElement('span')
  el.style.setProperty('color', `var(${name})`)
  document.documentElement.appendChild(el)
  const resolved = getComputedStyle(el).color
  document.documentElement.removeChild(el)
  return resolved // "rgb(r, g, b)"
}
```

### Usage in a chart component

```tsx
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'

const dark = useDarkMode()

const option = useMemo<EChartsOption>(() => ({
  xAxis: {
    axisLine: { lineStyle: { color: cssVar('--color-border-primary') } },
    axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11 },
    splitLine: { show: false },
  },
  yAxis: {
    axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11 },
    splitLine: { lineStyle: { color: cssVar('--color-border-primary') } },
  },
  // tooltip bg/border/text are handled automatically by EChartWrapper via useChartTheme
}), [data, dark])  // ← dark in deps triggers re-resolve on theme switch

<EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height={280} />
```

### Available CSS var tokens for charts

| Token | Usage |
|-------|-------|
| `--color-border-primary` | Axis lines, split lines, tooltip border |
| `--color-font-secondary` | Axis labels, legend text, name text |
| `--color-font-primary` | Tooltip text, detail values |
| `--color-popover` | Tooltip background |
| `--color-background-secondary` | Alternate background fills |

## Label Formatter (canonical)

```tsx
label: {
  formatter: (p: unknown) => {
    const v = (p as { value?: unknown }).value
    return typeof v === 'number' && v !== 0 ? String(v) : ''
  },
},
```

---

## Base Option (shared axis/tooltip config)

Tooltip `backgroundColor`/`borderColor`/`textStyle` are automatically injected by `EChartWrapper` from `useChartTheme`. Do not set them in `baseOption` — only set `trigger` and `axisPointer` if needed.

```tsx
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import type { EChartsOption } from 'echarts'

const dark = useDarkMode()

// Call cssVar() inside useMemo so values re-resolve on theme switch
const option = useMemo<EChartsOption>(() => ({
  backgroundColor: 'transparent',
  grid: { left: 48, right: 16, top: 24, bottom: 32, containLabel: false },
  tooltip: { trigger: 'axis' as const },   // bg/border/text injected by EChartWrapper
  xAxis: {
    type: 'category' as const,
    axisLine: { lineStyle: { color: cssVar('--color-border-primary') } },
    axisTick: { show: false },
    axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11 },
    splitLine: { show: false },
  },
  yAxis: {
    type: 'value' as const,
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11 },
    splitLine: { lineStyle: { color: cssVar('--color-border-primary'), type: 'dashed' as const } },
  },
  series: [],
}), [data, dark])

<EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height={280} />
```

---

## Line Chart

```tsx
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import type { EChartsOption } from 'echarts'

const lineOption: EChartsOption = {
  ...baseOption,
  color: [c1],
  xAxis: { ...baseOption.xAxis, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  series: [{
    type: 'line',
    data: [120, 200, 150, 80, 210, 190, 330],
    smooth: true,
    lineStyle: { width: 2, color: c1 },
    areaStyle: {
      color: {
        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: alpha(c1, 0.25) },
          { offset: 1, color: alpha(c1, 0) },
        ],
      },
    },
    symbol: 'circle', symbolSize: 6,
    itemStyle: { color: c1, borderColor: '#fff', borderWidth: 2 },
  }],
}

<EChartWrapper option={lineOption} mode={chartMode} height={280} />
```

---

## Area Chart (standalone)

```tsx
const areaOption: EChartsOption = {
  ...baseOption,
  color: [c1],
  xAxis: { ...baseOption.xAxis, data: ['1','2','3','4','5','6','7'] },
  series: [{
    type: 'line',
    data: [80, 140, 110, 200, 160, 240, 180],
    smooth: true,
    lineStyle: { width: 2, color: c1 },
    areaStyle: {
      color: {
        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: alpha(c1, 0.33) },
          { offset: 1, color: alpha(c1, 0) },
        ],
      },
    },
    symbol: 'none',
  }],
}

<EChartWrapper option={areaOption} mode={chartMode} height={280} />
```

---

## Multi-Series Line Chart

```tsx
const multiLineOption: EChartsOption = {
  ...baseOption,
  color: [c1, c2, c3],
  legend: {
    top: 0, right: 0,
    textStyle: { color: fontSecondary, fontSize: 11 },
  },
  xAxis: { ...baseOption.xAxis, data: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
  series: [
    { name: 'Series A', type: 'line', data: [120, 200, 150, 80, 210, 190, 330], smooth: true },
    { name: 'Series B', type: 'line', data: [60,  100, 130, 90, 140, 160, 200], smooth: true },
    { name: 'Series C', type: 'line', data: [30,   50,  80, 40,  90, 110, 140], smooth: true },
  ],
}

<EChartWrapper option={multiLineOption} mode={chartMode} height={280} />
```

---

## Bar Chart

```tsx
const barOption: EChartsOption = {
  ...baseOption,
  color: [c1],
  xAxis: { ...baseOption.xAxis, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  series: [{
    type: 'bar',
    data: [120, 200, 150, 80, 210],
    barWidth: '40%',
    itemStyle: { color: c1, borderRadius: [3, 3, 0, 0] },
  }],
}

<EChartWrapper option={barOption} mode={chartMode} height={280} />
```

---

## Stacked Bar Chart

```tsx
const stackedBarOption: EChartsOption = {
  ...baseOption,
  color: [c1, c2, c3],
  legend: {
    top: 0, right: 0,
    textStyle: { color: fontSecondary, fontSize: 11 },
  },
  xAxis: { ...baseOption.xAxis, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  series: [
    {
      name: 'Series A', type: 'bar', stack: 'total',
      data: [120, 200, 150, 80, 210],
      barWidth: '40%',
      itemStyle: { color: c1 },
    },
    {
      name: 'Series B', type: 'bar', stack: 'total',
      data: [60, 100, 80, 50, 90],
      itemStyle: { color: c2 },
    },
  ],
}

<EChartWrapper option={stackedBarOption} mode={chartMode} height={280} />
```

---

## Horizontal Bar Chart

```tsx
const hBarOption: EChartsOption = {
  backgroundColor: 'transparent',
  grid: { left: 100, right: 24, top: 12, bottom: 12, containLabel: false },
  textStyle: { fontFamily: 'Inter, sans-serif', fontSize: 12, color: fontSecondary },
  tooltip: {
    trigger: 'axis',
    backgroundColor: bgSecondary, borderColor: borderPrimary, borderWidth: 1,
    textStyle: { color: fontPrimary, fontSize: 12 },
  },
  xAxis: {
    type: 'value',
    axisLine: { show: false }, axisTick: { show: false },
    axisLabel: { color: fontSecondary, fontSize: 11 },
    splitLine: { lineStyle: { color: borderPrimary, type: 'dashed' } },
  },
  yAxis: {
    type: 'category',
    data: ['Label A', 'Label B', 'Label C', 'Label D', 'Label E'],
    axisLine: { lineStyle: { color: borderPrimary } },
    axisTick: { show: false },
    axisLabel: { color: fontSecondary, fontSize: 11 },
  },
  series: [{
    type: 'bar',
    data: [210, 180, 150, 120, 80],
    barWidth: '50%',
    itemStyle: { color: c1, borderRadius: [0, 3, 3, 0] },
  }],
}

<EChartWrapper option={hBarOption} mode={chartMode} height={240} />
```

---

## Pie / Donut Chart

```tsx
const pieOption: EChartsOption = {
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'item',
    backgroundColor: bgSecondary,
    borderColor: borderPrimary,
    borderWidth: 1,
    textStyle: { color: fontPrimary, fontSize: 12 },
  },
  legend: {
    bottom: 0,
    textStyle: { color: fontSecondary, fontSize: 11 },
  },
  series: [{
    type: 'pie',
    radius: ['45%', '70%'],   // set inner to '0%' for full pie
    center: ['50%', '45%'],
    avoidLabelOverlap: false,
    label: { show: false },
    emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
    labelLine: { show: false },
    color: [c1, c2, c3],
    data: [
      { value: 40, name: 'Category A' },
      { value: 30, name: 'Category B' },
      { value: 30, name: 'Category C' },
    ],
  }],
}

<EChartWrapper option={pieOption} mode={chartMode} height={300} />
```

---

## Gauge Chart

```tsx
const gaugeOption: EChartsOption = {
  backgroundColor: 'transparent',
  series: [{
    type: 'gauge',
    radius: '85%',
    startAngle: 200, endAngle: -20,
    min: 0, max: 100,
    axisLine: {
      lineStyle: {
        width: 12,
        color: [
          [0.3, '#22c55e'],   // success
          [0.7, '#f59e0b'],   // warning
          [1,   '#ef4444'],   // error
        ],
      },
    },
    pointer: { itemStyle: { color: 'auto' } },
    axisTick: { show: false },
    splitLine: { show: false },
    axisLabel: { color: fontSecondary, fontSize: 10 },
    detail: {
      valueAnimation: true,
      fontSize: 28, fontWeight: 'bold',
      color: fontPrimary,
      formatter: '{value}%',
    },
    data: [{ value: 65, name: 'Utilization' }],
  }],
}

<EChartWrapper option={gaugeOption} mode={chartMode} height={280} />
```

---

## Radar Chart

```tsx
const radarOption: EChartsOption = {
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'item',
    backgroundColor: bgSecondary, borderColor: borderPrimary, borderWidth: 1,
    textStyle: { color: fontPrimary, fontSize: 12 },
  },
  radar: {
    indicator: [
      { name: 'Metric A', max: 100 },
      { name: 'Metric B', max: 100 },
      { name: 'Metric C', max: 100 },
      { name: 'Metric D', max: 100 },
      { name: 'Metric E', max: 100 },
    ],
    axisLine: { lineStyle: { color: borderPrimary } },
    splitLine: { lineStyle: { color: borderPrimary } },
    splitArea: { show: false },
    axisName: { color: fontSecondary, fontSize: 11 },
  },
  series: [{
    type: 'radar',
    data: [{
      value: [80, 60, 75, 90, 55],
      name: 'Score',
      lineStyle: { color: c1, width: 2 },
      areaStyle: { color: alpha(c1, 0.2) },
      itemStyle: { color: c1 },
    }],
  }],
}

<EChartWrapper option={radarOption} mode={chartMode} height={300} />
```

---

## With Loading State

```tsx
const { data, isLoading } = useQuery(...)

<EChartWrapper
  option={buildOption(data)}
  mode={chartMode}
  loading={isLoading}
  height={320}
/>
```

## Accessing the Chart Instance

```tsx
import { useRef } from 'react'
import type * as echarts from 'echarts'

const chartRef = useRef<echarts.ECharts | null>(null)

<EChartWrapper
  option={option}
  mode={chartMode}
  onChartReady={(instance) => { chartRef.current = instance }}
/>

chartRef.current?.dispatchAction({ type: 'highlight', seriesIndex: 0 })
```

## Responsive Height

```tsx
<EChartWrapper option={option} mode={chartMode} height={400} width="100%" />
<EChartWrapper option={option} mode={chartMode} height="50vh" />
```

---

## Mini Charts (Metric Cards)

Mini charts live inside KPI/metric cards. Use small fixed height (48–80px), no axes, no legend — pure visual indicator.

### Color helpers for mini charts

```tsx
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'

const dark = useDarkMode()
// c1 = chart series primary, e.g. '#60C8F0' (tactical) — annotate with token name
// alpha helper:
function alpha(color: string, a: number) {
  return color.replace('rgb(', 'rgba(').replace(')', `, ${a})`)
}
```

---

### Sparkline (trend line, no axes)

```tsx
const sparklineOption: EChartsOption = {
  backgroundColor: 'transparent',
  grid: { left: 0, right: 0, top: 4, bottom: 4 },
  xAxis: { type: 'category', show: false, data: ['M','T','W','T','F','S','S'] },
  yAxis: { type: 'value', show: false },
  series: [{
    type: 'line',
    data: [30, 55, 42, 70, 60, 85, 78],
    smooth: true,
    symbol: 'none',
    lineStyle: { width: 2, color: c1 },
  }],
}

<EChartWrapper option={sparklineOption} mode={chartMode} height={48} width={120} />
```

---

### Mini Area (trend with fill)

```tsx
const miniAreaOption: EChartsOption = {
  backgroundColor: 'transparent',
  grid: { left: 0, right: 0, top: 4, bottom: 4 },
  xAxis: { type: 'category', show: false, data: ['1','2','3','4','5','6','7'] },
  yAxis: { type: 'value', show: false },
  series: [{
    type: 'line',
    data: [120, 200, 150, 240, 180, 280, 210],
    smooth: true,
    symbol: 'none',
    lineStyle: { width: 2, color: c1 },
    areaStyle: {
      color: {
        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: alpha(c1, 0.33) },
          { offset: 1, color: alpha(c1, 0) },
        ],
      },
    },
  }],
}

<EChartWrapper option={miniAreaOption} mode={chartMode} height={60} width={160} />
```

---

### Mini Bar (distribution inside card)

```tsx
const miniBarOption: EChartsOption = {
  backgroundColor: 'transparent',
  grid: { left: 0, right: 0, top: 4, bottom: 4 },
  xAxis: { type: 'category', show: false, data: ['M','T','W','T','F','S','S'] },
  yAxis: { type: 'value', show: false },
  series: [{
    type: 'bar',
    data: [
      { value: 40, itemStyle: { color: c1 } },
      { value: 65, itemStyle: { color: c1 } },
      { value: 55, itemStyle: { color: c1 } },
      { value: 80, itemStyle: { color: alpha(c1, 0.9) } }, // highlight peak
      { value: 70, itemStyle: { color: c1 } },
      { value: 45, itemStyle: { color: c1 } },
      { value: 60, itemStyle: { color: c1 } },
    ],
    barWidth: '55%',
    barCategoryGap: '20%',
    itemStyle: { borderRadius: [2, 2, 0, 0] },
  }],
}

<EChartWrapper option={miniBarOption} mode={chartMode} height={60} width={120} />
```

---

### Mini Donut (completion / share ratio)

```tsx
const miniDonutOption: EChartsOption = {
  backgroundColor: 'transparent',
  series: [{
    type: 'pie',
    radius: ['60%', '85%'],
    center: ['50%', '50%'],
    silent: true,
    label: { show: false },
    labelLine: { show: false },
    data: [
      { value: 72, itemStyle: { color: c1 } },
      { value: 28, itemStyle: { color: alpha(c1, 0.13) } },
    ],
  }],
}

// Pair with centered label overlay
<div className="relative" style={{ width: 80, height: 80 }}>
  <EChartWrapper option={miniDonutOption} mode={chartMode} height={80} width={80} />
  <span className="absolute inset-0 flex items-center justify-center text-[13px] font-bold text-foreground">
    72%
  </span>
</div>
```

---

### Progress Ring (circular gauge)

```tsx
const progressRingOption: EChartsOption = {
  backgroundColor: 'transparent',
  series: [{
    type: 'gauge',
    radius: '90%',
    startAngle: 90,
    endAngle: -270,
    min: 0, max: 100,
    progress: { show: true, width: 8, itemStyle: { color: c1 } },
    axisLine: { lineStyle: { width: 8, color: [[1, alpha(c1, 0.13)]] } },
    axisTick: { show: false },
    splitLine: { show: false },
    axisLabel: { show: false },
    pointer: { show: false },
    detail: {
      valueAnimation: true,
      offsetCenter: [0, 0],
      fontSize: 14,
      fontWeight: 'bold',
      color: fontPrimary,
      formatter: '{value}%',
    },
    data: [{ value: 68 }],
  }],
}

<EChartWrapper option={progressRingOption} mode={chartMode} height={80} width={80} />
```

---

### Bullet Bar (target vs actual)

```tsx
const bulletBarOption: EChartsOption = {
  backgroundColor: 'transparent',
  grid: { left: 0, right: 0, top: 8, bottom: 8 },
  xAxis: { type: 'value', show: false, max: 100 },
  yAxis: { type: 'category', show: false, data: [''] },
  series: [
    {
      type: 'bar', data: [100], barWidth: 8,
      itemStyle: { color: alpha(c1, 0.13), borderRadius: 4 },
      silent: true, z: 1,
    },
    {
      type: 'bar', data: [73], barWidth: 8,
      itemStyle: { color: c1, borderRadius: 4 },
      z: 2,
    },
    {
      // target marker
      type: 'scatter', data: [[85, 0]],
      symbol: 'rect', symbolSize: [3, 16],
      itemStyle: { color: '#f59e0b' }, // warning-500
      z: 3,
    },
  ],
}

<EChartWrapper option={bulletBarOption} mode={chartMode} height={40} width={200} />
```

---

### Mini Chart in a Metric Card (full example)

```tsx
function MetricCard() {
  const dark = useDarkMode()
  const c1 = '#60C8F0' // chart-series-1 tactical token
  const alpha = (color: string, a: number) => color.replace('rgb(', 'rgba(').replace(')', `, ${a})`)

  const sparklineOption: EChartsOption = {
    backgroundColor: 'transparent',
    grid: { left: 0, right: 0, top: 4, bottom: 4 },
    xAxis: { type: 'category', show: false, data: ['M','T','W','T','F','S','S'] },
    yAxis: { type: 'value', show: false },
    series: [{
      type: 'line',
      data: [30, 55, 42, 70, 60, 85, 78],
      smooth: true, symbol: 'none',
      lineStyle: { width: 2, color: c1 },
      areaStyle: {
        color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [{ offset: 0, color: alpha(c1, 0.25) }, { offset: 1, color: alpha(c1, 0) }] },
      },
    }],
  }

  return (
    <div className="flex items-end justify-between p-4 rounded-lg border border-border bg-card">
      <div>
        <p className="text-xs text-muted-foreground">Total Revenue</p>
        <p className="mt-1 text-2xl font-bold text-foreground">$48,250</p>
        <p className="mt-1 text-[11px] text-green-500">↑ 12.4% vs last month</p>
      </div>
      <EChartWrapper option={sparklineOption} mode={chartMode} height={48} width={120} />
    </div>
  )
}
```

---

### Mini Chart Sizing Reference

| Width | Height | Type |
|-------|--------|------|
| 80–120px | 48px | Sparkline, mini area |
| 80×80px | square | Mini donut, progress ring |
| 120–160px | 56–72px | Mini bar |
| 180–240px | 40px | Bullet bar |
