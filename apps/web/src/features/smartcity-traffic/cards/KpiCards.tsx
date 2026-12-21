import { useMemo } from 'react'
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts'

interface SparkProps {
  data: number[]
  color: string
}

function Spark({ data, color }: SparkProps) {
  const chartData = data.map((v, i) => ({ i, v }))
  const gradId = `grad-${color.replace(/[^a-zA-Z0-9]/g, '')}-${data[0]}`
  return (
    <div className="flex-shrink-0" style={{ width: 100, height: 56 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '3 3' }}
            content={({ active, payload }) =>
              active && payload?.length ? (
                <div className="bg-background-secondary border border-border-primary px-2 py-1 text-label-sm font-medium text-font-primary">
                  {(payload[0].value as number)}
                </div>
              ) : null
            }
          />
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            fill={`url(#${gradId})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function KpiCards() {
  const cards = useMemo(() => [
    {
      label: 'Congestion Index',
      value: '72',
      unit: '/100',
      trend: '+8 vs avg',
      trendIcon: 'ph-trend-up',
      trendColor: 'text-quaternary-base',
      badgeClass: 'bg-warning-light text-warning-base',
      badgeText: 'High',
      barColor: 'bg-quaternary-base',
      barWidth: '72%',
      sparkColor: 'var(--chart-4, #f59e0b)',
      sparkData: [55, 60, 68, 72, 70, 75, 72],
    },
    {
      label: 'Avg Commute',
      value: '48',
      unit: ' min',
      trend: '+12 min vs norm',
      trendIcon: 'ph-trend-up',
      trendColor: 'text-error-base',
      badgeClass: 'bg-error-light text-error-base',
      badgeText: 'Delayed',
      barColor: 'bg-primary-base',
      barWidth: '60%',
      sparkColor: 'var(--error-base, #ef4444)',
      sparkData: [32, 36, 40, 44, 46, 50, 48],
    },
    {
      label: 'Transport Load',
      value: '84',
      unit: '%',
      trend: 'Near capacity',
      trendIcon: 'ph-users',
      trendColor: 'text-tertiary-base',
      badgeClass: 'bg-warning-light text-warning-base',
      badgeText: 'Alert',
      barColor: 'bg-secondary-base',
      barWidth: '84%',
      sparkColor: 'var(--chart-2, #22c55e)',
      sparkData: [65, 70, 75, 80, 82, 84, 84],
    },
    {
      label: 'CO₂ Today',
      value: '3.2',
      unit: ' kt',
      trend: '−5% vs yesterday',
      trendIcon: 'ph-trend-down',
      trendColor: 'text-success-base',
      badgeClass: 'bg-success-light text-success-base',
      badgeText: 'Good',
      barColor: 'bg-tertiary-base',
      barWidth: '45%',
      sparkColor: 'var(--chart-3, #3b82f6)',
      sparkData: [3.8, 3.6, 3.5, 3.4, 3.3, 3.25, 3.2],
    },
  ], [])

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-border-primary ">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className={`p-4 ${i < cards.length - 1 ? 'border-r border-border-primary' : ''}`}
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-label-sm text-font-secondary uppercase tracking-widest">{card.label}</p>
              <p className="text-h4 font-bold text-font-primary mt-1">
                {card.value}
                <span className="text-body-md font-normal text-font-secondary">{card.unit}</span>
              </p>
              <div className="flex items-center gap-1 mt-1">
                <i className={`ph-bold ${card.trendIcon} text-label-sm ${card.trendColor}`} />
                <span className={`text-label-sm ${card.trendColor}`}>{card.trend}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-label-sm px-1.5 py-0.5 uppercase tracking-wide ${card.badgeClass}`}>
                {card.badgeText}
              </span>
              <Spark data={card.sparkData} color={card.sparkColor} />
            </div>
          </div>
          <div className="w-full h-1.5 bg-background-secondary">
            <div className={`h-1.5 ${card.barColor}`} style={{ width: card.barWidth }} />
          </div>
        </div>
      ))}
    </div>
  )
}
