import { useWeather } from '../context/WeatherContext';
import { ALERT_CONFIG } from '../utils/alerts';

export default function AlertsView() {
  const { alerts, cityName, lastUpdated } = useWeather();

  const formatUpdated = (d) => d ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

  return (
    <div className="section-card alerts-view">
      <div className="section-title">
        Disaster Alert Center
        {cityName && <span style={{ color: 'var(--text2)', fontWeight: 400, marginLeft: 8 }}>— {cityName}</span>}
      </div>

      {alerts.length === 0 ? (
        <div className="alerts-all-clear">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
          <div className="all-clear-title">ALL CLEAR</div>
          <p className="all-clear-sub">No active alerts for this location. Weather conditions are within normal range.</p>
          {lastUpdated && <p className="all-clear-time">Last scanned: {formatUpdated(lastUpdated)}</p>}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {alerts.map(alert => {
            const cfg = ALERT_CONFIG[alert.level];
            return (
              <div key={alert.id} className="alert-full-item" style={{ borderColor: cfg.border, background: cfg.bg }}>
                <div className="afi-left">
                  <span style={{ fontSize: '2.5rem' }}>{alert.icon}</span>
                  <span className="afi-badge" style={{ color: cfg.color, borderColor: cfg.color, background: 'transparent' }}>
                    {cfg.label}
                  </span>
                </div>
                <div className="afi-body">
                  <div className="afi-type" style={{ color: cfg.color }}>{alert.type}</div>
                  <p className="afi-msg">{alert.message}</p>
                  <div className="afi-footer">
                    <span style={{ color: 'var(--text3)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                      ⏱ Expires: {alert.expires}
                    </span>
                    <span className="afi-pulse" style={{ background: cfg.color, boxShadow: `0 0 8px ${cfg.color}` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--surface2)', borderRadius: '8px', fontSize: '0.78rem', color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
        ℹ Alerts are auto-generated from live weather data. Auto-refreshes every 10 minutes.
      </div>
    </div>
  );
}
