import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL  = 'https://api.openweathermap.org/geo/1.0';
const API_KEY  = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function fetchWeather(city) {
  const geoRes = await axios.get(`${GEO_URL}/direct`, {
    params: { q: city, limit: 1, appid: API_KEY },
  });
  if (!geoRes.data.length) throw new Error('City not found');
  const { lat, lon, name, country } = geoRes.data[0];

  // Always fetch in metric; conversion happens in context
  const [current, forecast] = await Promise.all([
    axios.get(`${BASE_URL}/weather`,  { params: { lat, lon, appid: API_KEY, units: 'metric' } }),
    axios.get(`${BASE_URL}/forecast`, { params: { lat, lon, appid: API_KEY, units: 'metric', cnt: 40 } }),
  ]);

  return { current: current.data, forecast: forecast.data, cityName: name, country };
}

// Raw values are always °C; UI converts on display
export function parseHourly(forecastData) {
  return forecastData.list.slice(0, 8).map((item) => ({
    time:    new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    tempRaw: item.main.temp,          // °C
    temp:    Math.round(item.main.temp),
    icon:    item.weather[0].icon,
    desc:    item.weather[0].description,
    pop:     Math.round((item.pop || 0) * 100),
  }));
}

export function parseDaily(forecastData) {
  const days = {};
  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const key  = date.toDateString();
    if (!days[key]) {
      days[key] = {
        day:   date.toLocaleDateString([], { weekday: 'short' }),
        date:  date.toLocaleDateString([], { month: 'short', day: 'numeric' }),
        temps: [],
        icons: [],
        pop:   [],
        desc:  item.weather[0].description,
      };
    }
    days[key].temps.push(item.main.temp);
    days[key].icons.push(item.weather[0].icon);
    days[key].pop.push(item.pop || 0);
  });

  return Object.values(days).slice(0, 7).map((d) => ({
    day:    d.day,
    date:   d.date,
    highRaw: Math.max(...d.temps),     // °C
    lowRaw:  Math.min(...d.temps),     // °C
    high:   Math.round(Math.max(...d.temps)),
    low:    Math.round(Math.min(...d.temps)),
    icon:   d.icons[Math.floor(d.icons.length / 2)],
    pop:    Math.round(Math.max(...d.pop) * 100),
    desc:   d.desc,
  }));
}
