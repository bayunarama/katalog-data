import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/cn'

const SESSION_DOTS = [0.6, 0.4, 0.8, 0.5, 0.7, 0.3, 0.9, 0.6, 0.4, 0.75, 0.5, 0.85, 0.6, 0.7, 0.45]

interface CullingEfficiencyCardProps {
  className?: string
  efficiencyRatio?: number
  storageWasteGB?: number
}

export function CullingEfficiencyCard({
  className,
  efficiencyRatio = 8.5,
  storageWasteGB = 42.1,
}: CullingEfficiencyCardProps) {
  const isIdeal = efficiencyRatio >= 5 && efficiencyRatio <= 12

  return (
    <Card className={cn('bg-card border border-border-primary', className)}>
      <CardHeader className="px-5 py-4 border-b border-border-primary">
        <div className="flex items-center justify-between">
          <span className="text-label-md font-medium text-font-secondary">Culling Efficiency Index</span>
          <Badge className="bg-info-light text-info font-medium text-label-sm px-1.5 py-0.5">Photography</Badge>
        </div>
      </CardHeader>
      <CardContent className="px-5 py-4 flex flex-col gap-4">
        {/* Main value */}
        <div className="flex flex-col gap-1">
          <span
            className={cn(
              'text-h2 font-bold leading-tight',
              isIdeal ? 'text-primary' : 'text-tertiary',
            )}
          >
            {efficiencyRatio.toFixed(1)}%
          </span>
          <span className="text-label-sm font-regular text-font-secondary">
            Files saved vs. RAW captured
          </span>
        </div>

        {/* Sub-metric */}
        <div className="flex items-center justify-between border-t border-border-primary pt-3">
          <span className="text-label-sm font-regular text-font-secondary">Storage Waste</span>
          <span className="text-label-md font-semibold text-font-primary">{storageWasteGB} GB RAW</span>
        </div>

        {/* Dot plot micro-visual */}
        <div className="flex flex-col gap-2">
          <span className="text-label-sm font-regular text-font-secondary">Focus consistency (15 sessions)</span>
          <div className="flex items-end gap-1 h-8">
            {SESSION_DOTS.map((val, i) => (
              <div
                key={i}
                className={cn(
                  'flex-1',
                  val >= 0.7
                    ? 'bg-primary'
                    : val >= 0.5
                    ? 'bg-primary-soft'
                    : 'bg-border-primary',
                )}
                style={{ height: `${Math.round(val * 100)}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between">
            <span className="text-label-sm font-regular text-font-secondary">Session 1</span>
            <span className="text-label-sm font-regular text-font-secondary">Session 15</span>
          </div>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2">
          <div className={cn('w-1.5 h-1.5', isIdeal ? 'bg-primary' : 'bg-tertiary')} />
          <span className="text-label-sm font-regular text-font-secondary">
            {isIdeal ? 'Ideal cull ratio (5–12%)' : 'High retention — review duplicates'}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
