import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { TTreemapSegment } from '@/types/media-analytics'
import type { EChartsOption } from 'echarts'

interface Props {
  data: TTreemapSegment[]
}

const deviceColors: Record<string, string> = {
  mobile: '#60C8F0',
  desktop: '#8E44AD',
  'smart-tv': '#FFB81F',
}

export function DemographicsTreemapChart({ data }: Props) {
  const dark = useDarkMode()
  const chartRef = useRef<echarts.ECharts | null>(null)

  const option = useMemo<EChartsOption>(() => ({
    backgroundColor: 'transparent',
    tooltip: {
      formatter: (params: unknown) => {
        const p = params as {
          name: string
          value: number
          data: { ageGroup: string; gender: string; dominantDevice: string }
        }
        return [
          `<b>${p.name}</b>`,
          `Age: ${p.data.ageGroup}`,
          `Gender: ${p.data.gender}`,
          `Device: ${p.data.dominantDevice}`,
          `Share: ${p.value}%`,
        ].join('<br/>')
      },
    },
    series: [
      {
        type: 'treemap',
        data: data.map((seg) => ({
          name: seg.name,
          value: seg.value,
          ageGroup: seg.ageGroup,
          gender: seg.gender,
          dominantDevice: seg.dominantDevice,
          itemStyle: {
            color: deviceColors[seg.dominantDevice] ?? '#60C8F0',
            opacity: seg.gender === 'female' ? 0.7 : 1,
            borderColor: '#0D1117',
            borderWidth: 2,
            gapWidth: 2,
          },
          label: {
            show: true,
            formatter: `{b}\n{c}%`,
            color: '#E5E7EB',
            fontSize: 12,
          },
        })),
        roam: false,
        breadcrumb: { show: false },
        emphasis: { itemStyle: { opacity: 1 } },
      },
    ],
  }), [data, dark])

  const legend = (
    <div className="flex items-center gap-4 text-label-sm font-medium text-font-secondary">
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 bg-[#60C8F0] inline-block" /> Mobile
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 bg-[#8E44AD] inline-block" /> Desktop
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 bg-[#FFB81F] inline-block" /> Smart TV
      </span>
    </div>
  )

  return (
    <ChartCardShell
      title="Audience Demographics &amp; Device Affinity"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="demographics-treemap"
      legend={legend}
      maximizeContent={<EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height="100%" />}
    >
      <EChartWrapper
        option={option}
        mode={dark ? 'dark' : 'light'}
        height={300}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
