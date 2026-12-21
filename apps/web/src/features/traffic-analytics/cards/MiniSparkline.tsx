import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts'

interface MiniSparklineProps {
  data: number[]
  color?: string
  height?: number | string
}

interface TooltipPayload {
  value: number
}

function SparkTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-background-secondary border border-border-primary px-2 py-1">
      <span className="text-label-sm font-medium text-font-primary">{payload[0].value}</span>
    </div>
  )
}

export function MiniSparkline({ data, color = '#60C8F0', height = 50 }: MiniSparklineProps) {
  const chartData = data.map((v, i) => ({ i, v }))
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
        <defs>
          <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#grad-${color.replace('#', '')})`}
          dot={false}
          isAnimationActive={false}
        />
        <Tooltip content={<SparkTooltip />} cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '3 3' }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
