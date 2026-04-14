import { useWeather } from '../context/WeatherContext';
import { ALERT_CONFIG } from '../utils/alerts';

export default function AlertBanner() {
  const { alerts } = useWeather();
  if (!alerts.length) return null;

  return (
    <div className="alert-stack">
      {alerts.map((alert) => {
        const cfg = ALERT_CONFIG[alert.level];
        return (
          <div
            key={alert.id}
            className="alert-item"
            style={{
              background: cfg.bg,
              borderColor: cfg.border,
            }}
          >
            <div
              className="alert-pulse"
              style={{ background: cfg.color, boxShadow: `0 0 8px ${cfg.color}` }}
            />
            <span className="alert-icon">{alert.icon}</span>
            <div className="alert-body">
              <div className="alert-header">
                <span
                  className="alert-level-badge"
                  style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}` }}
                >
                  {cfg.label}
                </span>
                <span className="alert-type" style={{ color: cfg.color }}>
                  {alert.type}
                </span>
              </div>
              <p className="alert-message">{alert.message}</p>
            </div>
            <span className="alert-expires">Exp. {alert.expires}</span>
          </div>
        );
      })}
    </div>
  );
}
