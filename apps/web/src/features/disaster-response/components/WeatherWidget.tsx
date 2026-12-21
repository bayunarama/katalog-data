const MOCK_WEATHER = {
  windSpeed: 28,
  windDir: 'TL',
  rainfall: 142,
  rainfallTrend: [20, 38, 55, 80, 110, 130, 142],
  riverLevel: 8.2,
  riverMax: 10,
  humidity: 94,
  temp: 27,
}

export function WeatherWidget() {
  const w = MOCK_WEATHER
  const maxBar = Math.max(...w.rainfallTrend)

  return (
    <div className="absolute bottom-16 left-4 z-10 w-[220px] rounded-lg border border-border-primary bg-card backdrop-blur-md shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border-primary">
        <i className="ph-fill ph-cloud-rain text-info text-base" />
        <span className="text-label-sm font-semibold text-font-primary uppercase tracking-widest">Cuaca & Bahaya</span>
      </div>

      <div className="px-3 py-2 space-y-2">
        {/* Wind */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <i className="ph ph-wind text-font-secondary text-sm" />
            <span className="text-label-sm text-font-secondary">Angin</span>
          </div>
          <span className="text-label-sm font-semibold text-font-primary">{w.windSpeed} km/h {w.windDir}</span>
        </div>

        {/* Temp & Humidity */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <i className="ph ph-thermometer text-font-secondary text-sm" />
            <span className="text-label-sm text-font-secondary">{w.temp}°C / {w.humidity}%</span>
          </div>
          <i className="ph-fill ph-drop text-info text-sm" />
        </div>

        {/* River level */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-label-sm text-font-secondary">Debit Sungai</span>
            <span className="text-label-sm font-semibold text-warning">{w.riverLevel}m / {w.riverMax}m</span>
          </div>
          <div className="h-1.5 rounded-full bg-background-primary overflow-hidden">
            <div
              className="h-full rounded-full bg-warning transition-all"
              style={{ width: `${(w.riverLevel / w.riverMax) * 100}%` }}
            />
          </div>
        </div>

        {/* Rainfall trend mini bar chart */}
        <div>
          <span className="text-label-sm text-font-secondary block mb-1">Curah Hujan (mm/jam)</span>
          <div className="flex items-end gap-0.5 h-8">
            {w.rainfallTrend.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-info/60 transition-all"
                style={{ height: `${(v / maxBar) * 100}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-0.5">
            <span className="text-label-sm text-font-disabled">-6h</span>
            <span className="text-label-sm text-font-primary font-semibold">{w.rainfall}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
