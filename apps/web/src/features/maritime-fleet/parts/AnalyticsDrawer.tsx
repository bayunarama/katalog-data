import PerfectScrollbar from 'react-perfect-scrollbar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useMaritimeFleetStore } from '../stores/useMaritimeFleetStore'
import { FuelSpeedChart } from '../charts/FuelSpeedChart'

export function AnalyticsDrawer() {
  const { data, drawerOpen, toggleDrawer } = useMaritimeFleetStore()

  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-10 transition-transform duration-250"
      style={{
        height: 300,
        transform: drawerOpen ? 'translateY(0)' : 'translateY(calc(100% - 44px))',
      }}
    >
      {/* Handle / title bar */}
      <Button
        variant="ghost"
        onClick={toggleDrawer}
        className="w-full h-11 rounded-none flex items-center justify-between px-4 border-t border-border-primary bg-background-primary backdrop-blur-sm hover:bg-background-primary"
      >
        <div className="flex items-center gap-2">
          <i className="ph ph-chart-scatter text-primary-base" style={{ fontSize: 14 }} />
          <span className="text-label-md font-semibold text-font-primary">Fuel vs Speed Efficiency Analysis</span>
          <Badge className="px-1.5 py-0.5 text-label-sm bg-primary-light text-primary-base font-medium border-0 rounded-none">
            MT OCEAN GUARDIAN
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-body-sm text-font-secondary">Last 30 days</span>
          <i
            className={`ph text-font-secondary ${drawerOpen ? 'ph-caret-down' : 'ph-caret-up'}`}
            style={{ fontSize: 13 }}
          />
        </div>
      </Button>

      {/* Chart area */}
      <div
        className="flex gap-4 px-4 pb-3 bg-background-primary backdrop-blur-sm border-t border-border-primary"
        style={{ height: 'calc(100% - 44px)' }}
      >
        <div className="flex-1 min-w-0">
          <p className="text-label-sm font-semibold text-font-secondary py-2">
            FUEL CONSUMPTION (t/day) vs VESSEL SPEED (kn)
          </p>
          {data && <FuelSpeedChart data={data.fuelSpeedData} />}
        </div>

        <PerfectScrollbar className="shrink-0 h-full overflow-hidden pt-8" style={{ width: 192 }}>
          <div className="flex flex-col gap-2">
            <div className="bg-background-primary border border-border-primary p-3">
              <p className="text-body-sm text-font-secondary">Avg Speed (30d)</p>
              <p className="text-h5 font-bold text-font-primary">
                13.2 <span className="text-label-md font-medium text-font-secondary">kn</span>
              </p>
              <p className="text-body-sm text-warning-base">▲ 0.7 kn above eco target</p>
            </div>
            <div className="bg-background-primary border border-border-primary p-3">
              <p className="text-body-sm text-font-secondary">Avg Fuel Rate</p>
              <p className="text-h5 font-bold text-error-base">
                84.3 <span className="text-label-md font-medium text-font-secondary">t/day</span>
              </p>
              <p className="text-body-sm text-error-base">▲ 11% above optimal</p>
            </div>
            <div className="bg-background-primary border border-border-primary p-3">
              <p className="text-body-sm text-font-secondary">Eco-Speed Target</p>
              <p className="text-h5 font-bold text-secondary-base">
                12.5 <span className="text-label-md font-medium text-font-secondary">kn</span>
              </p>
              <p className="text-body-sm text-font-secondary">Saves ~18% fuel</p>
            </div>
          </div>
        </PerfectScrollbar>
      </div>
    </div>
  )
}
