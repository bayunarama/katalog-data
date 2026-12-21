export interface TProjectInfo {
  name: string
  unit: string
  overallProgress: number
  target: number
}

export interface TMilestone {
  id: string
  label: string
  pct: number
  status: 'done' | 'active' | 'pending'
}

export interface TBudgetBreakdown {
  name: string
  value: number
}

export interface TBudget {
  actual: number
  planned: number
  rab: number
  deviation: number
  actualPct: number
  plannedPct: number
  breakdown: TBudgetBreakdown[]
}

export interface TMaterial {
  id: string
  name: string
  stock: number
  unit: string
  min: number
  status: 'ok' | 'low' | 'reorder'
}

export interface TWorkforceRole {
  name: string
  count: number
  pct: number
}

export interface TWorkforce {
  active: number
  planned: number
  manhours: number
  manhourTarget: number
  efficiency: number
  weeklyActual: number[]
  weeklyPlan: number[]
  roles: TWorkforceRole[]
}

export interface TWeatherForecast {
  day: string
  icon: 'cloud-rain' | 'sun' | 'cloud'
  temp: number
}

export interface TWeather {
  lostDays: number
  deliveryShift: number
  originalDate: string
  revisedDate: string
  monthlyRainDays: number[]
  forecast: TWeatherForecast[]
}

export interface TCostTrend {
  months: string[]
  actual: number[]
  planned: number[]
}

export interface TConstructionAnalyticsData {
  project: TProjectInfo
  milestones: TMilestone[]
  progressTrend: number[]
  budget: TBudget
  materials: TMaterial[]
  workforce: TWorkforce
  weather: TWeather
  costTrend: TCostTrend
}

export interface TConstructionAnalyticsPayload {
  metaData: { status: boolean; title: string }
  data: TConstructionAnalyticsData
}
