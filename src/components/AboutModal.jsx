import { useEffect } from 'react';
import { useWeather } from '../context/WeatherContext';

export default function AboutModal() {
  const { aboutOpen, setAboutOpen } = useWeather();

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setAboutOpen(false); };
    if (aboutOpen) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [aboutOpen, setAboutOpen]);

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = aboutOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [aboutOpen]);

  if (!aboutOpen) return null;

  return (
    <div className="modal-backdrop" onClick={() => setAboutOpen(false)} role="dialog" aria-modal="true" aria-label="About StormEye">
      <div className="modal-box" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="modal-header">
          <div className="modal-logo">
            <span className="modal-logo-icon">🌪️</span>
            <span className="modal-logo-text">STORM<span>EYE</span></span>
          </div>
          <button className="modal-close" onClick={() => setAboutOpen(false)} aria-label="Close">✕</button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <p className="modal-tagline">Your early warning system for the skies.</p>

          <div className="modal-section">
            <h3 className="modal-section-title">What is StormEye?</h3>
            <p className="modal-text">
              StormEye is a real-time weather intelligence app built to keep you one step
              ahead of nature. It combines live weather data with smart disaster detection
              — giving you instant alerts for tornadoes, hurricanes, floods, heatwaves,
              blizzards, and more, for any city in the world.
            </p>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Features</h3>
            <ul className="modal-features">
              <li><span className="feat-icon">🌡️</span> Live temperature, humidity, wind & pressure</li>
              <li><span className="feat-icon">⏱️</span> 8-hour hourly & 7-day daily forecasts</li>
              <li><span className="feat-icon">🚨</span> Smart early disaster alerts with severity levels</li>
              <li><span className="feat-icon">🔔</span> Browser push notifications for extreme warnings</li>
              <li><span className="feat-icon">⭐</span> Save favourite cities for quick access</li>
              <li><span className="feat-icon">🌙</span> Dark & light mode with smooth transitions</li>
              <li><span className="feat-icon">🌐</span> Works for any city worldwide</li>
            </ul>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Powered By</h3>
            <div className="modal-powered">
              <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer" className="powered-chip">
                🌤 OpenWeatherMap API
              </a>
              <span className="powered-chip powered-chip--static">⚛️ React + Vite</span>
              <span className="powered-chip powered-chip--static">💅 Pure CSS</span>
            </div>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Disaster Alert Levels</h3>
            <div className="modal-alert-levels">
              <div className="alert-level-row" style={{ '--clr': '#ff2d2d' }}>
                <span className="alr-dot" />
                <strong>EXTREME</strong>
                <span>Tornado, Flash Flood, Hurricane, Extreme Heat</span>
              </div>
              <div className="alert-level-row" style={{ '--clr': '#ff8c00' }}>
                <span className="alr-dot" />
                <strong>SEVERE</strong>
                <span>Thunderstorm, Blizzard, High Wind</span>
              </div>
              <div className="alert-level-row" style={{ '--clr': '#ffd700' }}>
                <span className="alr-dot" />
                <strong>WATCH</strong>
                <span>Flood Watch, Storm Watch</span>
              </div>
              <div className="alert-level-row" style={{ '--clr': '#4fc3f7' }}>
                <span className="alr-dot" />
                <strong>ADVISORY</strong>
                <span>Dense Fog, Air Quality</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with socials */}
        <div className="modal-footer">
          <span className="modal-footer-label">Find us online</span>
          <div className="modal-socials">
            <a
              href="https://instagram.com/sopann_k/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn social-btn--insta"
              aria-label="Instagram"
              title="Follow on Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
              Instagram
            </a>
            <a
              href="https://github.com/sopankhare07/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn social-btn--github"
              aria-label="GitHub"
              title="View source on GitHub"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </a>
          </div>
          <p className="modal-version">v3.0 · Built with ❤️ using React &amp; OpenWeatherMap</p>
        </div>

      </div>
    </div>
  );
}
