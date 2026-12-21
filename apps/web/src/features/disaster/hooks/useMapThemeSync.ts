import { useEffect } from 'react'
import { useDisasterMapStore } from '../stores/useMapStore'
import type { MapStyleKey } from '@/config/map/map-styles.config'

const LIGHT_FALLBACK: MapStyleKey = 'satellite-streets'

export function useDisasterMapThemeSync() {
  const activeStyle = useDisasterMapStore((s) => s.activeStyle)
  const setActiveStyle = useDisasterMapStore((s) => s.setActiveStyle)

  useEffect(() => {
    function syncFromDom() {
      const isDark = document.documentElement.classList.contains('dark')
      setActiveStyle(isDark ? 'dark' : LIGHT_FALLBACK)
    }

    syncFromDom()

    const observer = new MutationObserver(syncFromDom)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (activeStyle !== 'dark') return
    document.documentElement.classList.remove('light')
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  }, [activeStyle])
}
