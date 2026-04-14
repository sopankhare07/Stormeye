import { useState } from 'react';
import { useWeather } from '../context/WeatherContext';

export default function Navbar() {
  const {
    alerts, alertsPanelOpen, setAlertsPanelOpen,
    settingsOpen, setSettingsOpen,
    aboutOpen,    setAboutOpen,
    unit, setUnit,
    notifications, setNotifications,
    cityName, lastUpdated,
    activeView, setActiveView,
    theme, toggleTheme,
    resetHome,
  } = useWeather();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const extremeCount = alerts.filter(a => a.level === 'extreme').length;
  const totalAlerts  = alerts.length;

  const requestNotifPermission = () => {
    if (!notifications && Notification.permission === 'default') {
      Notification.requestPermission().then(p => { if (p === 'granted') setNotifications(true); });
    } else {
      setNotifications(prev => !prev);
    }
  };

  const formatUpdated = (d) =>
    d ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : null;

  const navTo = (view) => {
    setActiveView(view);
    setAlertsPanelOpen(false);
    setSettingsOpen(false);
    setAboutOpen(false);
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    resetHome();
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        {/* ── Logo — click to go home ── */}
        <button
          className="nav-logo nav-logo-btn"
          onClick={handleLogoClick}
          title="Go to homepage"
          aria-label="StormEye — go to homepage"
        >
          <div className="nav-logo-icon" aria-hidden="true">🌪️</div>
          <span className="nav-logo-text">STORM<span>EYE</span></span>
        </button>

        {/* ── Desktop nav links ── */}
        <div className="nav-links">
          <button className={`nav-link ${activeView === 'weather'  ? 'active' : ''}`} onClick={() => navTo('weather')}>
            🌡 Weather
          </button>
          <button className={`nav-link ${activeView === 'forecast' ? 'active' : ''}`} onClick={() => navTo('forecast')}>
            📅 Forecast
          </button>
          <button className={`nav-link ${activeView === 'alerts'   ? 'active' : ''}`} onClick={() => navTo('alerts')}>
            🚨 Alerts
            {totalAlerts > 0 && (
              <span className={`nav-alert-dot ${extremeCount > 0 ? 'extreme' : 'mild'}`}>{totalAlerts}</span>
            )}
          </button>
          <button
            className={`nav-link ${aboutOpen ? 'active' : ''}`}
            onClick={() => { setAboutOpen(o => !o); setAlertsPanelOpen(false); setSettingsOpen(false); setMobileMenuOpen(false); }}
          >
            💡 About
          </button>
        </div>

        {/* ── Right controls ── */}
        <div className="nav-right">
          {lastUpdated && (
            <span className="nav-updated" title={`Last refreshed at ${formatUpdated(lastUpdated)}`}>
              ↻ {formatUpdated(lastUpdated)}
            </span>
          )}

          {/* °C / °F */}
          <button
            className="nav-unit-toggle"
            onClick={() => setUnit(u => u === 'metric' ? 'imperial' : 'metric')}
            title="Toggle °C / °F"
            aria-label="Toggle temperature unit"
          >
            <span className={unit === 'metric'   ? 'active-unit' : ''}>°C</span>
            <span className="unit-divider">|</span>
            <span className={unit === 'imperial' ? 'active-unit' : ''}>°F</span>
          </button>

          {/* Theme */}
          <button
            className="nav-icon-btn"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {/* Instagram */}
          <a
            href="https://instagram.com/sopann_k/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-social-btn nav-social-btn--insta"
            title="Follow on Instagram"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/sopankhare07/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-social-btn nav-social-btn--github"
            title="View on GitHub"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
          </a>

          {/* Live Alerts */}
          <button
            className={`nav-alerts-btn ${totalAlerts > 0 ? (extremeCount > 0 ? 'has-extreme' : 'has-alerts') : ''} ${alertsPanelOpen ? 'btn-open' : ''}`}
            onClick={() => { setAlertsPanelOpen(o => !o); setSettingsOpen(false); setAboutOpen(false); setMobileMenuOpen(false); }}
            title="Live disaster alerts"
            aria-label={`Live alerts: ${totalAlerts} active`}
          >
            {extremeCount > 0 && <span className="btn-pulse" aria-hidden="true" />}
            🔔 LIVE ALERTS
            {totalAlerts > 0 && <span className="alerts-count" aria-label={`${totalAlerts} alerts`}>{totalAlerts}</span>}
          </button>

          {/* Settings */}
          <button
            className={`nav-icon-btn ${settingsOpen ? 'active' : ''}`}
            onClick={() => { setSettingsOpen(o => !o); setAlertsPanelOpen(false); setAboutOpen(false); setMobileMenuOpen(false); }}
            title="Settings"
            aria-label="Settings"
          >
            ⚙️
          </button>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => { setMobileMenuOpen(o => !o); setAlertsPanelOpen(false); setSettingsOpen(false); setAboutOpen(false); }}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      {mobileMenuOpen && (
        <div className="mobile-menu" role="navigation" aria-label="Mobile navigation">
          {[['weather','🌡 Weather'],['forecast','📅 Forecast'],['alerts','🚨 Alerts'],].map(([view, label]) => (
            <button
              key={view}
              className={`nav-link mobile-nav-link ${activeView === view ? 'active' : ''}`}
              onClick={() => navTo(view)}
            >
              {label}
              {view === 'alerts' && totalAlerts > 0 && (
                <span className={`nav-alert-dot ${extremeCount > 0 ? 'extreme' : 'mild'}`}>{totalAlerts}</span>
              )}
            </button>
          ))}
          <button
            className={`nav-link mobile-nav-link ${aboutOpen ? 'active' : ''}`}
            onClick={() => { setAboutOpen(o => !o); setMobileMenuOpen(false); }}
          >
            💡 About
          </button>
          <div className="mobile-menu-socials">
            <a href="https://instagram.com/YOUR_INSTAGRAM" target="_blank" rel="noopener noreferrer" className="social-btn social-btn--insta">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
              Instagram
            </a>
            <a href="https://github.com/YOUR_GITHUB" target="_blank" rel="noopener noreferrer" className="social-btn social-btn--github">
              <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      )}

      {/* ── Alerts panel ── */}
      {alertsPanelOpen && (
        <div className="alerts-panel" role="region" aria-label="Active weather alerts">
          <div className="alerts-panel-header">
            <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
              {extremeCount > 0 && <span className="panel-live-dot" aria-hidden="true" />}
              <span className="alerts-panel-title">🚨 ACTIVE DISASTER ALERTS</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'10px', flexWrap:'wrap' }}>
              {cityName && <span className="alerts-panel-city">📍 {cityName}</span>}
              <button className="panel-close" onClick={() => setAlertsPanelOpen(false)} aria-label="Close alerts panel">✕</button>
            </div>
          </div>
          {alerts.length === 0 ? (
            <div className="alerts-panel-empty">
              <span style={{ fontSize:'2rem' }}>✅</span>
              <p>No active alerts. Conditions are normal.</p>
            </div>
          ) : (
            <div className="alerts-panel-list">
              {alerts.map(alert => <AlertPanelItem key={alert.id} alert={alert} />)}
            </div>
          )}
          <div className="alerts-panel-footer">
            <span>Auto-refreshes every 10 min · Powered by OpenWeatherMap</span>
            {lastUpdated && <span>Last updated: {formatUpdated(lastUpdated)}</span>}
          </div>
        </div>
      )}

      {/* ── Settings panel ── */}
      {settingsOpen && (
        <div className="settings-panel" role="dialog" aria-label="Settings">
          <div className="settings-header">
            <span>⚙️ SETTINGS</span>
            <button className="panel-close" onClick={() => setSettingsOpen(false)} aria-label="Close settings">✕</button>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-label">Temperature Unit</div>
              <div className="settings-sub">Switch between Celsius and Fahrenheit</div>
            </div>
            <div className="settings-toggle-group">
              <button className={`toggle-opt ${unit === 'metric'   ? 'on' : ''}`} onClick={() => setUnit('metric')}   aria-pressed={unit === 'metric'}>°C</button>
              <button className={`toggle-opt ${unit === 'imperial' ? 'on' : ''}`} onClick={() => setUnit('imperial')} aria-pressed={unit === 'imperial'}>°F</button>
            </div>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-label">Theme</div>
              <div className="settings-sub">Toggle dark or light appearance</div>
            </div>
            <div className="settings-toggle-group">
              <button className={`toggle-opt ${theme === 'dark'  ? 'on' : ''}`} onClick={() => theme !== 'dark'  && toggleTheme()} aria-pressed={theme === 'dark'}>🌙 Dark</button>
              <button className={`toggle-opt ${theme === 'light' ? 'on' : ''}`} onClick={() => theme !== 'light' && toggleTheme()} aria-pressed={theme === 'light'}>☀️ Light</button>
            </div>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-label">Push Notifications</div>
              <div className="settings-sub">
                {Notification.permission === 'denied'
                  ? '⚠ Blocked by browser — enable in site settings'
                  : 'Browser alerts for extreme warnings'}
              </div>
            </div>
            <button
              className={`settings-switch ${notifications ? 'on' : ''}`}
              onClick={requestNotifPermission}
              disabled={Notification.permission === 'denied'}
              aria-pressed={notifications}
              aria-label="Toggle push notifications"
            >
              <span className="switch-knob" />
            </button>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-label">Auto Refresh</div>
              <div className="settings-sub">Weather data updates every 10 minutes</div>
            </div>
            <span className="settings-badge">ON</span>
          </div>
          <div className="settings-row">
            <div>
              <div className="settings-label">Alert Severity</div>
              <div className="settings-sub">🔴 Extreme · 🟠 Severe · 🟡 Watch · 🔵 Advisory</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AlertPanelItem({ alert }) {
  const colors = {
    extreme:  { color:'#ff2d2d', bg:'rgba(255,45,45,0.08)',   label:'EXTREME'  },
    severe:   { color:'#ff8c00', bg:'rgba(255,140,0,0.08)',   label:'SEVERE'   },
    watch:    { color:'#ffd700', bg:'rgba(255,215,0,0.08)',   label:'WATCH'    },
    advisory: { color:'#4fc3f7', bg:'rgba(79,195,247,0.08)', label:'ADVISORY' },
  };
  const cfg = colors[alert.level];
  return (
    <div className="ap-item" style={{ borderColor: cfg.color, background: cfg.bg }}>
      <div className="ap-icon">{alert.icon}</div>
      <div className="ap-body">
        <div className="ap-header">
          <span className="ap-badge" style={{ color: cfg.color, borderColor: cfg.color }}>{cfg.label}</span>
          <span className="ap-type"  style={{ color: cfg.color }}>{alert.type}</span>
        </div>
        <p className="ap-msg">{alert.message}</p>
        <span className="ap-exp">⏱ Expires: {alert.expires}</span>
      </div>
    </div>
  );
}
