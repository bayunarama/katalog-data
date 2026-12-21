import { useEffect } from 'react'
import { useMediaAnalyticsStore } from '@/stores/useMediaAnalyticsStore'
import { Skeleton } from '@/components/ui/skeleton'

import { AudienceRetentionCard } from './cards/AudienceRetentionCard'
import { CTRVelocityCard } from './cards/CTRVelocityCard'
import { SubscriberGrowthCard } from './cards/SubscriberGrowthCard'
import { EngagementIndexCard } from './cards/EngagementIndexCard'

import { RetentionDropOffChart } from './charts/RetentionDropOffChart'
import { CTRImpressionChart } from './charts/CTRImpressionChart'
import { ContentMatrixChart } from './charts/ContentMatrixChart'
import { TrafficSunburstChart } from './charts/TrafficSunburstChart'
import { DemographicsTreemapChart } from './charts/DemographicsTreemapChart'
import { ContentRadarChart } from './charts/ContentRadarChart'

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-label-md font-semibold text-font-secondary uppercase tracking-normal">
        {label}
      </span>
      <div className="flex-1 h-px bg-border-primary" />
    </div>
  )
}

export function MediaAnalyticsFeature() {
  const { data, loading, error, fetch } = useMediaAnalyticsStore()

  useEffect(() => {
    fetch()
  }, [fetch])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto w-full px-6 py-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48 rounded-none bg-card border border-border-primary" />
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-80 rounded-none bg-card border border-border-primary" />
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-96 rounded-none bg-card border border-border-primary" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto w-full px-6 py-8">
        <div className="bg-error-light border border-error-soft p-4 flex items-center gap-3">
          <i className="ph ph-warning-circle text-error" style={{ fontSize: 20 }} />
          <div>
            <p className="text-body-sm font-semibold text-error">Gagal memuat data analitik</p>
            <p className="text-body-sm font-regular text-font-secondary">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-8 flex flex-col gap-6">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-h4 font-bold text-font-primary">Media Analytics</h1>
          <p className="text-body-sm font-regular text-font-secondary">
            Content Performance Intelligence — Audience &amp; Engagement
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-label-sm font-medium px-1.5 py-0.5 bg-primary text-font-on-accent">
            LIVE
          </span>
          <span className="text-label-sm font-regular text-font-secondary">Weekly Report</span>
        </div>
      </div>

      {/* Section: KPI Cards */}
      <SectionDivider label="KPI Overview" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <AudienceRetentionCard data={data.audienceRetention} />
        <CTRVelocityCard data={data.ctrVelocity} />
        <SubscriberGrowthCard data={data.subscriberGrowth} />
        <EngagementIndexCard data={data.engagementIndex} />
      </div>

      {/* Section: Charts row 1 */}
      <SectionDivider label="Video Performance Analysis" />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <RetentionDropOffChart data={data.retentionDropOff} />
        <CTRImpressionChart data={data.ctrImpression} />
      </div>

      {/* Section: Charts row 2 */}
      <SectionDivider label="Content & Audience Intelligence" />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ContentMatrixChart data={data.contentMatrix} />
        <TrafficSunburstChart data={data.trafficSources} />
      </div>

      {/* Section: Charts row 3 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <DemographicsTreemapChart data={data.demographics} />
        <ContentRadarChart data={data.contentRadar} />
      </div>
    </div>
  )
}
