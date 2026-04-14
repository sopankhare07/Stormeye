import { useWeather } from '../context/WeatherContext';

export default function HourlyForecast() {
  const { hourly, convertTemp, tempSymbol } = useWeather();

  return (
    <div className="section-card">
      <div className="section-title">Hourly Forecast</div>
      <div className="hourly-list">
        {hourly.map((h, i) => (
          <div className="hourly-item" key={i}>
            <div className="hourly-time">{h.time}</div>
            <div className="hourly-icon">
              <img src={`https://openweathermap.org/img/wn/${h.icon}.png`} alt={h.desc} />
            </div>
            <div className="hourly-temp">
              {convertTemp(h.tempRaw ?? h.temp)}<span className="deg-sym">°{tempSymbol}</span>
            </div>
            {h.pop > 0 && <div className="hourly-pop">💧{h.pop}%</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
