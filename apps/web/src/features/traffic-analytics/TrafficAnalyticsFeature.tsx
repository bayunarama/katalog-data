import { useEffect, useState } from 'react'
import { useTrafficAnalyticsStore } from '@/stores/useTrafficAnalyticsStore'
import { CongestionIndexCard } from './cards/CongestionIndexCard'
import { AvgNetworkSpeedCard } from './cards/AvgNetworkSpeedCard'
import { ActiveIncidentsCard } from './cards/ActiveIncidentsCard'
import { TravelTimeIndexCard } from './cards/TravelTimeIndexCard'
import { RouteReliabilityCard } from './cards/RouteReliabilityCard'
import { BottleneckSeverityCard } from './cards/BottleneckSeverityCard'
import { InflowOutflowCard } from './cards/InflowOutflowCard'
import { PeakLoadHourCard } from './cards/PeakLoadHourCard'
import { VehicleCompositionCard } from './cards/VehicleCompositionCard'

function useFreshness() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])
  if (seconds < 60) return `${seconds}s ago`
  return `${Math.floor(seconds / 60)}m ago`
}

export function TrafficAnalyticsFeature() {
  const { data, loading, error, fetch } = useTrafficAnalyticsStore()
  const freshness = useFreshness()

  useEffect(() => { fetch() }, [fetch])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-label-md text-font-secondary animate-pulse">Memuat data traffic…</p>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-label-md text-error">{error ?? 'Data tidak tersedia'}</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 px-6 py-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-h4 font-bold text-font-primary">Traffic Analytics</h1>
        <p className="text-body-lg font-regular text-font-secondary">
          High-precision metric cards — monitoring lalu lintas secara real-time
        </p>
      </div>

      {/* Section 1 — Real-Time Status */}
      <section>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-5 bg-primary" />
          <h2 className="text-h6 font-semibold text-font-primary">Real-Time Status Metrics</h2>
          <span className="text-label-sm text-font-secondary font-regular">Operational KPI</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CongestionIndexCard data={data.realTimeStatus.congestionIndex} freshness={freshness} />
          <AvgNetworkSpeedCard data={data.realTimeStatus.averageNetworkSpeed} freshness={freshness} />
          <ActiveIncidentsCard data={data.realTimeStatus.activeIncidents} freshness={freshness} />
        </div>
      </section>

      {/* Section 2 — Efficiency & Travel Time */}
      <section>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-5 bg-secondary" />
          <h2 className="text-h6 font-semibold text-font-primary">Efficiency & Travel Time Metrics</h2>
          <span className="text-label-sm text-font-secondary font-regular">Analysis KPI</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TravelTimeIndexCard data={data.efficiency.travelTimeIndex} freshness={freshness} />
          <RouteReliabilityCard data={data.efficiency.routeReliabilityScore} freshness={freshness} />
          <BottleneckSeverityCard data={data.efficiency.bottleneckSeverityScore} freshness={freshness} />
        </div>
      </section>

      {/* Section 3 — Volume & Capacity */}
      <section>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-5 bg-tertiary" />
          <h2 className="text-h6 font-semibold text-font-primary">Volume & Capacity Metrics</h2>
          <span className="text-label-sm text-font-secondary font-regular">Demand KPI</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InflowOutflowCard data={data.volumeCapacity.inflowOutflow} freshness={freshness} />
          <PeakLoadHourCard data={data.volumeCapacity.peakLoadHour} freshness={freshness} />
          <VehicleCompositionCard data={data.volumeCapacity.vehicleComposition} freshness={freshness} />
        </div>
      </section>
    </div>
  )
}
