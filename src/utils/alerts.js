export function generateAlerts(weatherData) {
  if (!weatherData) return [];
  const alerts = [];
  const { wind, main, weather, visibility, rain, snow } = weatherData;
  const condition = weather[0]?.main?.toLowerCase();
  const desc = weather[0]?.description?.toLowerCase();

  if (wind?.speed > 28) {
    alerts.push({
      id: 'hurricane',
      level: 'extreme',
      type: 'Hurricane Warning',
      icon: '🌀',
      message: `Extreme winds at ${Math.round(wind.speed * 3.6)} km/h. Seek shelter immediately.`,
      expires: getExpiryTime(6),
    });
  } else if (wind?.speed > 17) {
    alerts.push({
      id: 'highwind',
      level: 'severe',
      type: 'High Wind Warning',
      icon: '💨',
      message: `Strong winds at ${Math.round(wind.speed * 3.6)} km/h. Secure loose objects outdoors.`,
      expires: getExpiryTime(4),
    });
  }

  if (condition === 'thunderstorm') {
    alerts.push({
      id: 'thunder',
      level: 'severe',
      type: 'Severe Thunderstorm Warning',
      icon: '⛈️',
      message: `${capitalize(desc)}. Lightning risk is high. Avoid open areas.`,
      expires: getExpiryTime(3),
    });
  }

  if (rain?.['1h'] > 50) {
    alerts.push({
      id: 'flood',
      level: 'extreme',
      type: 'Flash Flood Emergency',
      icon: '🌊',
      message: `Heavy rainfall of ${rain['1h']}mm/h detected. Move to higher ground immediately.`,
      expires: getExpiryTime(2),
    });
  } else if (rain?.['1h'] > 20) {
    alerts.push({
      id: 'floodwatch',
      level: 'watch',
      type: 'Flood Watch',
      icon: '🌧️',
      message: `Significant rainfall detected (${rain['1h']}mm/h). Monitor local waterways.`,
      expires: getExpiryTime(4),
    });
  }

  if (main?.temp > 42) {
    alerts.push({
      id: 'heatwave',
      level: 'extreme',
      type: 'Extreme Heat Warning',
      icon: '🔥',
      message: `Temperature at ${Math.round(main.temp)}°C. Heat emergency in effect. Stay hydrated and indoors.`,
      expires: getExpiryTime(12),
    });
  } else if (main?.temp > 38) {
    alerts.push({
      id: 'heat',
      level: 'severe',
      type: 'Heat Advisory',
      icon: '☀️',
      message: `High temperature of ${Math.round(main.temp)}°C. Limit outdoor activity.`,
      expires: getExpiryTime(8),
    });
  }

  if (main?.temp < -10) {
    alerts.push({
      id: 'blizzard',
      level: 'severe',
      type: 'Blizzard Warning',
      icon: '🌨️',
      message: `Freezing conditions at ${Math.round(main.temp)}°C with heavy snow. Travel not advised.`,
      expires: getExpiryTime(24),
    });
  }

  if (visibility !== undefined && visibility < 200) {
    alerts.push({
      id: 'fog',
      level: 'advisory',
      type: 'Dense Fog Advisory',
      icon: '🌫️',
      message: `Visibility reduced to ${visibility}m. Drive slowly with fog lights on.`,
      expires: getExpiryTime(3),
    });
  }

  if (condition === 'tornado') {
    alerts.push({
      id: 'tornado',
      level: 'extreme',
      type: 'Tornado Warning',
      icon: '🌪️',
      message: 'Tornado detected. Take cover in a basement or interior room immediately.',
      expires: getExpiryTime(1),
    });
  }

  return alerts;
}

export const ALERT_CONFIG = {
  extreme: { color: '#ff2d2d', bg: 'rgba(255,45,45,0.12)', border: '#ff2d2d', label: 'EXTREME' },
  severe:  { color: '#ff8c00', bg: 'rgba(255,140,0,0.12)',  border: '#ff8c00', label: 'SEVERE'  },
  watch:   { color: '#ffd700', bg: 'rgba(255,215,0,0.12)',  border: '#ffd700', label: 'WATCH'   },
  advisory:{ color: '#4fc3f7', bg: 'rgba(79,195,247,0.12)', border: '#4fc3f7', label: 'ADVISORY'},
};

function getExpiryTime(hoursFromNow) {
  const d = new Date();
  d.setHours(d.getHours() + hoursFromNow);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
