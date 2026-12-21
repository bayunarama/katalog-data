import { useEffect } from 'react'
import { useInfraHealthStore } from '@/stores/useInfraHealthStore'
import { InfraMetricCard } from './cards/InfraMetricCard'
import { ResourceAllocationChart } from './charts/ResourceAllocationChart'
import { SystemLoadHeatmap } from './charts/SystemLoadHeatmap'

export function InfraHealthFeature() {
  const { data, loading, error, fetch } = useInfraHealthStore()

  useEffect(() => { fetch() }, [fetch])

  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 px-6 py-6">
      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-h4 font-bold text-font-primary">Infrastructure &amp; Dev Health</h1>
        <p className="text-body-lg font-regular text-font-secondary">
          System metrics, resource allocation, and CI/CD health monitoring
        </p>
      </div>

      {loading && (
        <div className="flex items-center justify-center h-64 text-font-secondary text-label-md">
          Loading…
        </div>
      )}
      {error && (
        <div className="flex items-center justify-center h-64 text-error text-label-md">
          {error}
        </div>
      )}

      {!loading && !error && data && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            <InfraMetricCard
              label="Avg Latency (Internal)"
              value={data.metrics.avgLatencyMs}
              unit="ms"
              delta={data.metrics.latencyDelta}
              deltaLabel="ms"
              icon="⚡"
            />
            <InfraMetricCard
              label="Resource Slack"
              value={data.metrics.resourceSlackPct}
              unit="%"
              delta={data.metrics.slackDelta}
              deltaLabel="%"
              icon="📦"
            />
            <InfraMetricCard
              label="MTTR"
              value={data.metrics.mttrMinutes}
              unit="min"
              delta={data.metrics.mttrDelta}
              deltaLabel="min"
              icon="🔁"
            />
            <InfraMetricCard
              label="Build Success Rate"
              value={data.metrics.buildSuccessRate}
              unit="%"
              delta={data.metrics.buildDelta}
              deltaLabel="%"
              icon="🔨"
            />
          </div>

          <ResourceAllocationChart data={data.resourceAllocation} />
          <SystemLoadHeatmap data={data.systemLoad} />
        </>
      )}
    </div>
  )
}
