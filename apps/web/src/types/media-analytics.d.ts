// KPI Cards
export interface TAudienceRetention {
  retentionPercent: number
  industryBenchmarkDiff: number // e.g. +14.2
  categoryLabel: string // e.g. "Architecture Tour"
  recentVideoTrend: number[] // 5 values for mini line chart
}

export interface TCTRVelocity {
  ctrPercent: number
  impressions: number // raw number e.g. 1200000
  velocityDirection: 'up' | 'down' | 'stable'
  velocityPercent: number // e.g. +23.4 change in 24h
}

export interface TSubscriberGrowth {
  netFollowers: number // e.g. 3450
  conversionRate: number // percent e.g. 4.5
  milestoneTarget: number // monthly target
  milestoneProgress: number // current progress toward target
}

export interface TEngagementIndex {
  engagementScore: number // percent e.g. 11.2
  topInteractionType: string // e.g. "Shares via WhatsApp/Story"
  topInteractionPercent: number // e.g. 62
  isViral: boolean // pulse dot trigger
}

// Chart data
export interface TRetentionDropOff {
  timeLabels: string[] // ["0:00","0:15","0:30",...]
  retentionValues: number[] // percent audience remaining
  heatmapValues: number[] // 0=skip/dropout, 1=normal, 2=rewatch
}

export interface TBubbleVideo {
  id: string
  title: string
  productionCost: number // x axis
  totalViews: number // y axis
  revenue: number // bubble size
  category: 'product-review' | 'house-tour' | 'tech-tutorial'
}

export interface TCTRImpression {
  hours: number[] // 1-48
  ctrValues: number[] // percent
  impressionValues: number[] // impressions per hour
}

export interface TSunburstNode {
  name: string
  value?: number
  retentionScore?: number // 0-100, drives color
  children?: TSunburstNode[]
}

export interface TTreemapSegment {
  name: string
  value: number
  ageGroup: string
  gender: 'male' | 'female' | 'mixed'
  dominantDevice: 'mobile' | 'desktop' | 'smart-tv'
}

export interface TRadarContent {
  criteria: string[] // 5 axis labels
  latestValues: number[] // 5 values 0-100
  avgValues: number[] // 5 values 0-100
}

export interface TMediaAnalytics {
  audienceRetention: TAudienceRetention
  ctrVelocity: TCTRVelocity
  subscriberGrowth: TSubscriberGrowth
  engagementIndex: TEngagementIndex
  retentionDropOff: TRetentionDropOff
  contentMatrix: TBubbleVideo[]
  ctrImpression: TCTRImpression
  trafficSources: TSunburstNode
  demographics: TTreemapSegment[]
  contentRadar: TRadarContent
}
