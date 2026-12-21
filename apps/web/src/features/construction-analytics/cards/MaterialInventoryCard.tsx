import type { TMaterial } from '@/types/construction-analytics'

interface Props {
  materials: TMaterial[]
}

function statusConfig(status: TMaterial['status']) {
  if (status === 'reorder') return {
    rowCls: 'border border-error-soft bg-error-light/30',
    badgeCls: 'bg-error-light text-error-bold animate-pulse',
    label: 'RE-ORDER',
  }
  if (status === 'low') return {
    rowCls: 'border border-warning-soft bg-warning-light/30',
    badgeCls: 'bg-warning-light text-warning-bold',
    label: 'LOW',
  }
  return {
    rowCls: 'border border-transparent',
    badgeCls: 'bg-success-light text-success-bold',
    label: 'Aman',
  }
}

export function MaterialInventoryCard({ materials }: Props) {
  return (
    <div className="bg-card text-card-foreground border border-border-primary p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-info text-lg">⬡</span>
          <span className="text-sm font-semibold text-foreground">Material Inventory</span>
        </div>
        <span className="text-xs px-2 py-0.5 bg-warning-light text-warning-bold rounded">2 Reorder</span>
      </div>

      <div className="flex flex-col gap-2">
        {materials.map((mat) => {
          const cfg = statusConfig(mat.status)
          return (
            <div key={mat.id} className={`flex items-center justify-between px-2 py-1.5 rounded ${cfg.rowCls}`}>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-medium text-foreground">{mat.name}</span>
                <span className="text-[10px] text-muted-foreground">
                  Stok: {mat.stock} {mat.unit} / Min: {mat.min} {mat.unit}
                </span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${cfg.badgeCls}`}>
                {cfg.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
