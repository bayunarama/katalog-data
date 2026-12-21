import type { TWeather, TWeatherForecast } from '@/types/construction-analytics'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { useDarkMode } from '@/hooks/use-dark-mode'
import { cssVar } from '@/components/wrappers/useChartTheme'

interface Props {
  weather: TWeather
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']

function WeatherIcon({ icon, temp }: { icon: TWeatherForecast['icon']; temp: number }) {
  const emoji = icon === 'sun' ? '☀️' : icon === 'cloud' ? '⛅' : '🌧️'
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-lg leading-none">{emoji}</span>
      <span className="text-[10px] text-foreground font-medium">{temp}°</span>
    </div>
  )
}

export function WeatherImpactCard({ weather }: Props) {
  const dark = useDarkMode()

  const barOption = {
    grid: { top: 4, bottom: 16, left: 20, right: 4 },
    xAxis: {
      type: 'category' as const,
      data: MONTHS,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { fontSize: 9, color: cssVar('--color-muted-foreground') },
    },
    yAxis: { type: 'value' as const, show: false },
    series: [{
      type: 'bar' as const,
      data: weather.monthlyRainDays,
      itemStyle: { color: cssVar('--color-info'), borderRadius: [2, 2, 0, 0] },
      barMaxWidth: 16,
    }],
  }

  return (
    <div className="bg-card text-card-foreground border border-border-primary p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-info text-lg">⬡</span>
          <span className="text-sm font-semibold text-foreground">Weather Impact Factor</span>
        </div>
        <span className="text-xs px-2 py-0.5 bg-info-light text-info-bold rounded">Bandung</span>
      </div>

      <div className="flex items-end gap-2">
        <span className="text-4xl font-bold text-foreground">{weather.lostDays}</span>
        <span className="text-sm text-muted-foreground pb-1">hari kerja hilang</span>
      </div>

      <div className="flex items-start gap-2 p-2 bg-warning-light border border-warning-soft rounded">
        <span className="text-warning text-sm mt-0.5">⚠</span>
        <div>
          <p className="text-xs font-semibold text-warning-bold">Geser Jadwal +{weather.deliveryShift} hari</p>
          <p className="text-[10px] text-muted-foreground">{weather.originalDate} → {weather.revisedDate}</p>
        </div>
      </div>

      <div>
        <p className="text-xs text-muted-foreground mb-1">Hari Hujan per Bulan</p>
        <EChartWrapper option={barOption} mode={dark ? 'dark' : 'light'} height={100} />
      </div>

      <div>
        <p className="text-xs text-muted-foreground mb-2">Prakiraan 5 Hari</p>
        <div className="grid grid-cols-5 gap-1">
          {weather.forecast.map((f) => (
            <div key={f.day} className="flex flex-col items-center gap-1 bg-background rounded p-1">
              <span className="text-[10px] text-muted-foreground">{f.day}</span>
              <WeatherIcon icon={f.icon} temp={f.temp} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
