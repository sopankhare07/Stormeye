import { useState, useRef, useEffect, useCallback } from 'react';
import { useWeather } from '../context/WeatherContext';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const QUICK_CITIES = ['New York', 'London', 'Tokyo', 'Mumbai', 'Sydney', 'Dubai'];

export default function SearchBar() {
  // Restore last city name in input on refresh
  const [value, setValue] = useState(() => sessionStorage.getItem('se_last_city') || '');
  const [suggestions,      setSuggestions]      = useState([]);
  const [showSuggestions,  setShowSuggestions]  = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [fetching,         setFetching]         = useState(false);
  const { search, loading, cityName, toggleFavorite, favorites } = useWeather();
  const debounceRef = useRef(null);
  const wrapRef     = useRef(null);

  // Keep input in sync when city changes (e.g. from favorites bar)
  useEffect(() => {
    if (cityName) setValue(cityName);
  }, [cityName]);

  const fetchSuggestions = useCallback(async (query) => {
    if (!query || query.length < 2) { setSuggestions([]); return; }
    setFetching(true);
    try {
      const res  = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=6&appid=${API_KEY}`);
      const data = await res.json();
      setSuggestions(data.map(c => ({
        name: c.name, country: c.country, state: c.state || '',
        display: [c.name, c.state, c.country].filter(Boolean).join(', '),
      })));
      setShowSuggestions(true);
      setActiveSuggestion(-1);
    } catch {
      setSuggestions([]);
    } finally {
      setFetching(false);
    }
  }, []);

  const handleChange = (e) => {
    const v = e.target.value;
    setValue(v);
    clearTimeout(debounceRef.current);
    if (v.trim().length >= 2) {
      debounceRef.current = setTimeout(() => fetchSuggestions(v.trim()), 350);
    } else {
      setSuggestions([]); setShowSuggestions(false);
    }
  };

  const selectSuggestion = (city) => {
    setValue(city.display);
    setSuggestions([]); setShowSuggestions(false);
    search(city.name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    setSuggestions([]); setShowSuggestions(false);
    if (activeSuggestion >= 0 && suggestions[activeSuggestion]) {
      selectSuggestion(suggestions[activeSuggestion]);
    } else {
      search(value.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || !suggestions.length) return;
    if (e.key === 'ArrowDown')  { e.preventDefault(); setActiveSuggestion(i => Math.min(i + 1, suggestions.length - 1)); }
    else if (e.key === 'ArrowUp')    { e.preventDefault(); setActiveSuggestion(i => Math.max(i - 1, -1)); }
    else if (e.key === 'Escape')     { setShowSuggestions(false); setActiveSuggestion(-1); }
  };

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleQuickCity = (city) => { setValue(city); setSuggestions([]); setShowSuggestions(false); search(city); };

  const isFav = cityName && favorites.includes(cityName);

  return (
    <div className="search-wrap" ref={wrapRef}>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          placeholder="Search city... e.g. Lucknow, Mumbai, London"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length && setShowSuggestions(true)}
          disabled={loading}
          autoComplete="off"
          aria-label="Search for a city"
          aria-autocomplete="list"
        />
        {fetching && <span className="search-spinner" aria-hidden="true">◌</span>}
        {cityName && (
          <button
            type="button"
            className="fav-toggle-btn"
            onClick={() => toggleFavorite(cityName)}
            title={isFav ? `Remove ${cityName} from favourites` : `Save ${cityName} to favourites`}
            aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
          >
            {isFav ? '★' : '☆'}
          </button>
        )}
        <button className="search-btn" type="submit" disabled={loading} aria-label="Search">
          {loading ? '...' : '🔍 SEARCH'}
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-dropdown" role="listbox" aria-label="City suggestions">
          {suggestions.map((city, i) => (
            <div
              key={i}
              className={`suggestion-item ${i === activeSuggestion ? 'active' : ''}`}
              onMouseDown={() => selectSuggestion(city)}
              role="option"
              aria-selected={i === activeSuggestion}
            >
              <span className="suggestion-pin" aria-hidden="true">📍</span>
              <div className="suggestion-text">
                <span className="suggestion-name">{city.name}</span>
                {city.state && <span className="suggestion-state">{city.state}</span>}
                <span className="suggestion-country">{city.country}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="quick-cities">
        <span className="quick-label">QUICK:</span>
        {QUICK_CITIES.map(city => (
          <button key={city} className="quick-city" onClick={() => handleQuickCity(city)} type="button">
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
