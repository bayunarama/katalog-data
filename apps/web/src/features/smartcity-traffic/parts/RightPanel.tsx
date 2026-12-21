import PerfectScrollbar from 'react-perfect-scrollbar'
import { ModeDistributionChart } from '../charts/ModeDistributionChart'

const INCIDENTS = [
  {
    icon: 'ph-bold ph-warning-circle',
    iconClass: 'text-error-base',
    borderClass: 'border-error-soft',
    title: 'Traffic Accident',
    time: '02:14',
    timeClass: 'text-error-base',
    location: 'Jl. Gatot Subroto KM 5.2',
    statusLabel: '● Critical',
    statusClass: 'text-error-base',
    note: '· Police dispatched',
  },
  {
    icon: 'ph-bold ph-construction',
    iconClass: 'text-warning-base',
    borderClass: 'border-warning-soft',
    title: 'Road Works',
    time: '06:00',
    timeClass: 'text-warning-base',
    location: 'Jl. HR Rasuna Said',
    statusLabel: '● Active',
    statusClass: 'text-warning-base',
    note: '· 3 lanes closed',
  },
  {
    icon: 'ph-bold ph-lightning',
    iconClass: 'text-warning-base',
    borderClass: 'border-warning-soft',
    title: 'Power Outage',
    time: '01:37',
    timeClass: 'text-warning-base',
    location: 'Kemayoran District',
    statusLabel: '● Resolving',
    statusClass: 'text-warning-base',
    note: '· PLN en route',
  },
  {
    icon: 'ph ph-check-circle',
    iconClass: 'text-success-base',
    borderClass: 'border-border-primary',
    title: 'Flood Alert',
    time: '08:22',
    timeClass: 'text-font-placeholder',
    location: 'Jl. Casablanca underpass',
    statusLabel: '● Resolved',
    statusClass: 'text-success-base',
    note: '',
  },
]

const ARRIVALS = [
  { badge: '1', badgeClass: 'bg-secondary-bold', route: 'Blok M — Kota', line: 'TransJakarta Koridor 1', time: '3 min', timeClass: 'text-primary-base' },
  { badge: 'M', badgeClass: 'bg-primary-bold', route: 'Bundaran HI', line: 'MRT Lebak Bulus line', time: '1 min', timeClass: 'text-success-base' },
  { badge: 'K', badgeClass: 'bg-tertiary-bold', route: 'Manggarai Sta.', line: 'KRL Bogor line', time: '8 min', timeClass: 'text-warning-base' },
  { badge: '2', badgeClass: 'bg-quaternary-bold', route: 'Pulo Gadung', line: 'TransJakarta Koridor 2', time: '11 min', timeClass: 'text-primary-base' },
]

export function RightPanel() {
  return (
    <div className="w-[280px] flex flex-col bg-card shrink-0">
      {/* Incident Radar */}
      <div className="border-b border-border-primary p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-body-md font-semibold text-font-primary">Incident Radar</p>
          <span className="text-label-sm px-1.5 py-0.5 bg-error-light text-error-base animate-pulse">
            3 Active
          </span>
        </div>
        <PerfectScrollbar style={{ maxHeight: 200 }} className="flex flex-col gap-2">
          {INCIDENTS.map((inc) => (
            <div key={inc.title + inc.time} className={`p-2.5 bg-background-primary border ${inc.borderClass}`}>
              <div className="flex items-start gap-2">
                <i className={`${inc.icon} text-body-md ${inc.iconClass} mt-0.5`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-label-sm font-semibold text-font-primary">{inc.title}</p>
                    <span className={`text-label-sm font-mono ${inc.timeClass}`}>{inc.time}</span>
                  </div>
                  <p className="text-label-sm text-font-secondary truncate">{inc.location}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className={`text-label-sm ${inc.statusClass}`}>{inc.statusLabel}</span>
                    {inc.note && <span className="text-label-sm text-font-placeholder">{inc.note}</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </PerfectScrollbar>
      </div>

      {/* Next Arrivals */}
      <div className="border-b border-border-primary p-4">
        <p className="text-body-md font-semibold text-font-primary mb-3">Next Arrivals</p>
        <div className="flex flex-col gap-0">
          {ARRIVALS.map((a, i) => (
            <div key={a.route} className={`flex items-center gap-2 py-2 ${i < ARRIVALS.length - 1 ? 'border-b border-border-primary' : ''}`}>
              <span className={`w-6 h-6 flex items-center justify-center text-label-sm text-font-on-accent font-semibold shrink-0 ${a.badgeClass}`}>
                {a.badge}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-label-sm text-font-primary font-medium truncate">{a.route}</p>
                <p className="text-label-sm text-font-secondary">{a.line}</p>
              </div>
              <span className={`text-label-sm font-semibold shrink-0 ${a.timeClass}`}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mode Distribution */}
      <div className="p-4 flex-1">
        <ModeDistributionChart />
      </div>
    </div>
  )
}
