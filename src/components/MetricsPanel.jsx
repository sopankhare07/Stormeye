import { useWeather } from '../context/WeatherContext';

export default function MetricsPanel() {
  const { current } = useWeather();
  if (!current) return null;
  const { main, wind, visibility } = current;

  const metrics = [
    { label: '💧 Humidity',    value: main.humidity,                        unit: '%',    bar: main.humidity,                           color: '#4fc3f7' },
    { label: '💨 Wind',        value: Math.round(wind.speed * 3.6),         unit: 'km/h', bar: Math.min(wind.speed * 3.6 / 120 * 100, 100), color: '#00d4ff' },
    { label: '🌡 Pressure',    value: main.pressure,                        unit: 'hPa',  bar: Math.max(0, Math.min(((main.pressure - 980) / 60) * 100, 100)), color: '#a78bfa' },
    { label: '👁 Visibility',  value: visibility ? (visibility/1000).toFixed(1) : 'N/A', unit: 'km', bar: visibility ? Math.min(visibility/10000*100, 100) : 0, color: '#34d399' },
  ];

  return (
    <div className="section-card">
      <div className="section-title">Conditions</div>
      <div className="metrics-grid">
        {metrics.map((m, i) => (
          <div className="metric-item" key={i}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
            <div className="metric-unit">{m.unit}</div>
            <div className="metric-bar-wrap">
              <div className="metric-bar" style={{ width: `${Math.max(0, Math.min(100, m.bar))}%`, background: m.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
