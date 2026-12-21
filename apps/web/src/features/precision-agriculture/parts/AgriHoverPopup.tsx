import { useEffect, useRef } from 'react'
import { useAgriMapStore } from '@/features/precision-agriculture/stores/useAgriMapStore'

export function AgriHoverPopup() {
  const hovered = useAgriMapStore((s) => s.hoveredFeature)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hovered || !ref.current) return
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return
      ref.current.style.left = `${e.clientX + 14}px`
      ref.current.style.top = `${e.clientY + 14}px`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [hovered])

  if (!hovered) return null

  return (
    <div
      ref={ref}
      className="fixed z-50 pointer-events-none bg-card border border-border-primary px-3 py-2 flex flex-col gap-1 min-w-36 max-w-52 shadow-lg"
    >
      {Object.entries(hovered.data).map(([key, val]) => (
        <div key={key} className="flex items-center justify-between gap-3">
          <span className="text-label-sm text-font-secondary whitespace-nowrap">{key}</span>
          <span className="text-label-sm text-font-primary font-semibold">{String(val)}</span>
        </div>
      ))}
    </div>
  )
}
