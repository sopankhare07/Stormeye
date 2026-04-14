import { useWeather } from '../context/WeatherContext';

export default function WeeklyForecast() {
  const { daily, convertTemp, tempSymbol } = useWeather();

  return (
    <div className="section-card" style={{ animationDelay: '0.2s' }}>
      <div className="section-title">7-Day Forecast</div>
      <div className="weekly-list">
        {daily.map((d, i) => (
          <div className="weekly-item" key={i}>
            <div className="weekly-day">
              <div style={{ fontWeight: 600, color: 'var(--text)' }}>{d.day}</div>
              <div style={{ fontSize: '0.68rem', marginTop: 2, color: 'var(--text3)' }}>{d.date}</div>
            </div>
            <div className="weekly-icon">
              <img src={`https://openweathermap.org/img/wn/${d.icon}.png`} alt={d.desc} />
            </div>
            <div className="weekly-desc">{d.desc}</div>
            {d.pop > 0 && <div className="weekly-pop">💧 {d.pop}%</div>}
            <div className="weekly-temps">
              <span className="weekly-high">{convertTemp(d.highRaw ?? d.high)}<span className="deg-sym">°{tempSymbol}</span></span>
              <span className="weekly-low">{convertTemp(d.lowRaw ?? d.low)}<span className="deg-sym">°{tempSymbol}</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
