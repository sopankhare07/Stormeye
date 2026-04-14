import { useWeather } from '../context/WeatherContext';

const EMOJI_MAP = {
  '01d':'☀️','01n':'🌙','02d':'⛅','02n':'⛅',
  '03d':'☁️','03n':'☁️','04d':'☁️','04n':'☁️',
  '09d':'🌧️','09n':'🌧️','10d':'🌦️','10n':'🌧️',
  '11d':'⛈️','11n':'⛈️','13d':'❄️','13n':'❄️',
  '50d':'🌫️','50n':'🌫️',
};

// Returns formatted temperature string with proper degree symbol e.g. "32°C" or "89°F"
function T({ val, sym }) {
  return <>{val}<span className="deg-sym">°{sym}</span></>;
}

export default function WeatherHero() {
  const { current, cityName, country, convertTemp, tempSymbol } = useWeather();
  if (!current) return null;

  const { main, weather } = current;
  const icon = weather[0]?.icon;
  const now = new Date();
  const dateStr = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="weather-hero">
      <div className="hero-left">
        <div className="hero-location">📍 {cityName}, {country}</div>
        <div className="hero-temp">
          <T val={convertTemp(main.temp)} sym={tempSymbol} />
        </div>
        <div className="hero-desc">{weather[0]?.description}</div>
        <div className="hero-feels">
          Feels like <T val={convertTemp(main.feels_like)} sym={tempSymbol} />
          &nbsp;·&nbsp;
          Low <T val={convertTemp(main.temp_min)} sym={tempSymbol} />
          &nbsp;/&nbsp;
          High <T val={convertTemp(main.temp_max)} sym={tempSymbol} />
        </div>
      </div>
      <div className="hero-right">
        <div className="hero-weather-icon">
          <img
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={weather[0]?.description}
            onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }}
          />
          <span style={{ display:'none', fontSize:'clamp(3rem,10vw,5rem)' }}>
            {EMOJI_MAP[icon] || '🌡️'}
          </span>
        </div>
        <div className="hero-date">{dateStr} · {timeStr}</div>
      </div>
    </div>
  );
}
