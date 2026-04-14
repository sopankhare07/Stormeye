import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { fetchWeather, parseHourly, parseDaily } from '../services/weatherAPI';
import { generateAlerts } from '../utils/alerts';

const WeatherContext = createContext(null);

const EMPTY_STATE = {
  current: null, hourly: [], daily: [], alerts: [],
  cityName: '', country: '', loading: false, error: null, lastUpdated: null,
};

export function WeatherProvider({ children }) {
  const [state, setState] = useState(EMPTY_STATE);
  const [unit, setUnit]   = useState(() => localStorage.getItem('se_unit') || 'metric');
  const [theme, setTheme] = useState(() => localStorage.getItem('se_theme') || 'dark');
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('se_favorites') || '[]'); } catch { return []; }
  });
  const [activeView,      setActiveView]      = useState('weather');
  const [alertsPanelOpen, setAlertsPanelOpen] = useState(false);
  const [settingsOpen,    setSettingsOpen]    = useState(false);
  const [aboutOpen,       setAboutOpen]       = useState(false);
  const [notifications,   setNotifications]   = useState(false);
  const autoRefreshRef = useRef(null);
  const lastCityRef    = useRef('');

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('se_theme', theme);
  }, [theme]);

  // Persist unit
  useEffect(() => {
    localStorage.setItem('se_unit', unit);
  }, [unit]);

  const toggleTheme = useCallback(() => setTheme(t => t === 'dark' ? 'light' : 'dark'), []);

  const search = useCallback(async (city, silent = false) => {
    if (!silent) setState(s => ({ ...s, loading: true, error: null }));
    try {
      const { current, forecast, cityName, country } = await fetchWeather(city);
      const alerts = generateAlerts(current);

      if (notifications && alerts.some(a => a.level === 'extreme') && Notification.permission === 'granted') {
        const ext = alerts.find(a => a.level === 'extreme');
        new Notification(`StormEye: ${ext.type}`, { body: ext.message });
      }

      setState({
        current, alerts, cityName, country,
        hourly: parseHourly(forecast),
        daily:  parseDaily(forecast),
        loading: false, error: null,
        lastUpdated: new Date(),
      });
      lastCityRef.current = city;
      // Persist last searched city across page refreshes
      sessionStorage.setItem('se_last_city', city);
    } catch (e) {
      setState(s => ({ ...s, loading: false, error: e.message }));
    }
  }, [notifications]);

  // On mount: restore last city from sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem('se_last_city');
    if (saved) search(saved);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Re-fetch when unit changes
  useEffect(() => {
    if (lastCityRef.current) search(lastCityRef.current, true);
  }, [unit]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto refresh every 10 min
  useEffect(() => {
    if (autoRefreshRef.current) clearInterval(autoRefreshRef.current);
    autoRefreshRef.current = setInterval(() => {
      if (lastCityRef.current) search(lastCityRef.current, true);
    }, 10 * 60 * 1000);
    return () => clearInterval(autoRefreshRef.current);
  }, [search]);

  const resetHome = useCallback(() => {
    setState(EMPTY_STATE);
    lastCityRef.current = '';
    sessionStorage.removeItem('se_last_city');
    setActiveView('weather');
    setAlertsPanelOpen(false);
    setSettingsOpen(false);
    setAboutOpen(false);
  }, []);

  const toggleFavorite = useCallback((city) => {
    setFavorites(prev => {
      const next = prev.includes(city) ? prev.filter(c => c !== city) : [...prev, city];
      localStorage.setItem('se_favorites', JSON.stringify(next));
      return next;
    });
  }, []);

  const convertTemp = useCallback((tempC) => {
    if (unit === 'imperial') return Math.round(tempC * 9 / 5 + 32);
    return Math.round(tempC);
  }, [unit]);

  const tempSymbol = unit === 'imperial' ? 'F' : 'C';

  return (
    <WeatherContext.Provider value={{
      ...state,
      search, resetHome,
      unit, setUnit,
      favorites, toggleFavorite,
      activeView, setActiveView,
      alertsPanelOpen, setAlertsPanelOpen,
      settingsOpen,    setSettingsOpen,
      aboutOpen,       setAboutOpen,
      notifications,   setNotifications,
      convertTemp, tempSymbol,
      theme, toggleTheme,
    }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  return useContext(WeatherContext);
}
