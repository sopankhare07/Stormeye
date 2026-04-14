import { WeatherProvider } from './context/WeatherContext';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import AlertBanner from './components/AlertBanner';
import WeatherHero from './components/WeatherHero';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import MetricsPanel from './components/MetricsPanel';
import FavoritesBar from './components/FavoritesBar';
import AlertsView from './components/AlertsView';
import EmptyState from './components/EmptyState';
import AboutModal from './components/AboutModal';
import { useWeather } from './context/WeatherContext';
import './index.css';

function AppContent() {
  const { current, loading, error, activeView } = useWeather();

  return (
    <div className="app">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />
      <a href="#main-content" className="skip-link">Skip to content</a>

      <header role="banner">
        <Navbar />
      </header>

      <main id="main-content" className="main" role="main">
        <SearchBar />
        <FavoritesBar />

        {error && (
          <div className="error-msg" role="alert">
            <span aria-hidden="true">⚠</span>
            {error} — check your API key or try another city name.
          </div>
        )}

        <div className={`loading-slot ${loading ? 'loading-slot--active' : ''}`} aria-live="polite" aria-label="Loading weather data">
          {loading && (
            <div className="loading">
              <div className="radar-ring" aria-hidden="true" />
              <div className="radar-ring r2" aria-hidden="true" />
              <div className="radar-ring r3" aria-hidden="true" />
              <p>Scanning atmosphere...</p>
            </div>
          )}
        </div>

        {!current && !loading && !error && <EmptyState />}

        {current && (
          <div className={`content-panel ${loading ? 'content-panel--fading' : 'content-panel--visible'}`}>
            <div className="alert-slot">
              <AlertBanner />
            </div>

            {activeView === 'weather' && (
              <>
                <WeatherHero />
                <div className="grid-layout">
                  <HourlyForecast />
                  <MetricsPanel />
                </div>
                <WeeklyForecast />
              </>
            )}

            {activeView === 'forecast' && (
              <>
                <WeatherHero />
                <WeeklyForecast />
                <HourlyForecast />
              </>
            )}

            {activeView === 'alerts' && (
              <>
                <WeatherHero />
                <AlertsView />
              </>
            )}
          </div>
        )}
      </main>

      <footer role="contentinfo" className="site-footer">
        <p>© {new Date().getFullYear()} StormEye · Weather data by{' '}
          <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer">OpenWeatherMap</a>
        </p>
      </footer>

      {/* About modal — rendered outside main so it overlays everything */}
      <AboutModal />
    </div>
  );
}

export default function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
}
