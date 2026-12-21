import { lazy, Suspense } from 'react'
import { RouteObject } from 'react-router-dom'
import AppLayout from '@/components/layouts/AppLayout'
import TopLayout from '@/components/layouts/TopLayout'
import BlankLayout from '@/components/layouts/BlankLayout'

const Dashboard = lazy(() => import('@/pages/dashboard/DashboardPage'))
const MediaAnalytics = lazy(() => import('@/pages/media-analytics/MediaAnalyticsPage'))
const KpiDashboard = lazy(() => import('@/pages/kpi-dashboard/KpiDashboardPage'))
const PrecisionAgriculture = lazy(() => import('@/pages/precision-agriculture/PrecisionAgriculturePage'))
const Inventory = lazy(() => import('@/pages/inventory/InventoryPage'))
const InfraHealth = lazy(() => import('@/pages/infra-health/InfraHealthPage'))
const TrafficAnalytics = lazy(() => import('@/pages/traffic-analytics/TrafficAnalyticsPage'))
const DisasterResponse = lazy(() => import('@/pages/disaster-response/DisasterResponsePage'))
const MaritimeFleet = lazy(() => import('@/pages/maritime-fleet/MaritimeFleetPage'))
const ConstructionAnalytics = lazy(() => import('@/pages/construction-analytics/ConstructionAnalyticsPage'))
const SmartcityTraffic = lazy(() => import('@/pages/smartcity-traffic/SmartcityTrafficPage'))
const CulturalCommandCenter = lazy(() => import('@/pages/cultural-command-center/CulturalCommandCenterPage'))
const Agent = lazy(() => import('@/pages/agent/AgentPage'))
const AgentSource = lazy(() => import('@/pages/agent/AgentSourcePage'))

const mainRoutes: RouteObject[] = [
  {
    path: '/',
    children: [
      {
        element: <BlankLayout />,
        children: [
          { path: 'cultural-command-center', element: <Suspense><CulturalCommandCenter /></Suspense> },
        ],
      },
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <Suspense><Dashboard /></Suspense> },
          { path: 'media-analytics', element: <Suspense><MediaAnalytics /></Suspense> },
          { path: 'kpi-dashboard', element: <Suspense><KpiDashboard /></Suspense> },
          { path: 'inventory', element: <Suspense><Inventory /></Suspense> },
          { path: 'infra-health', element: <Suspense><InfraHealth /></Suspense> },
          { path: 'traffic-analytics', element: <Suspense><TrafficAnalytics /></Suspense> },
          { path: 'disaster-response', element: <Suspense><DisasterResponse /></Suspense> },
          { path: 'maritime-fleet', element: <Suspense><MaritimeFleet /></Suspense> },
          { path: 'construction-analytics', element: <Suspense><ConstructionAnalytics /></Suspense> },
          { path: 'smartcity-traffic', element: <Suspense><SmartcityTraffic /></Suspense> },
          { path: 'agent', element: <Suspense><Agent /></Suspense> },
          { path: 'agent/source', element: <Suspense><AgentSource /></Suspense> },
        ],
      },
      {
        element: <TopLayout />,
        children: [
          { path: 'precision-agriculture', element: <Suspense><PrecisionAgriculture /></Suspense> },
        ],
      },
    ],
  },
]

export default mainRoutes
