import { useAgriMapStore } from '@/features/precision-agriculture/stores/useAgriMapStore'

export function AgriMapModal() {
  const clicked = useAgriMapStore((s) => s.clickedFeature)
  const closeModal = useAgriMapStore((s) => s.closeModal)

  if (!clicked) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background-primary/60 backdrop-blur-sm"
      onClick={closeModal}
    >
      <div
        className="bg-card border border-border-primary w-80 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-primary">
          <span className="text-h6 font-semibold text-font-primary">
            {String(clicked.data.name ?? clicked.id)}
          </span>
          <button
            onClick={closeModal}
            className="flex items-center justify-center w-6 h-6 text-font-secondary hover:text-font-primary transition-colors"
          >
            <i className="ph ph-x text-sm" />
          </button>
        </div>

        {/* Body */}
        <div className="px-4 py-3 flex flex-col gap-2">
          {Object.entries(clicked.data)
            .filter(([k]) => k !== 'name')
            .map(([key, val]) => (
              <div key={key} className="flex items-start justify-between gap-4">
                <span className="text-label-sm text-font-secondary capitalize whitespace-nowrap">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className="text-label-sm text-font-primary font-semibold text-right">
                  {String(val)}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
