import { useWeather } from '../context/WeatherContext';

export default function FavoritesBar() {
  const { favorites, search, toggleFavorite, cityName } = useWeather();
  if (!favorites.length) return null;

  return (
    <div className="favorites-bar">
      <span className="fav-label">⭐ Saved</span>
      <div className="fav-list">
        {favorites.map(city => (
          <div key={city} className={`fav-chip ${city === cityName ? 'active' : ''}`}>
            <button className="fav-chip-name" onClick={() => search(city)}>{city}</button>
            <button className="fav-remove" onClick={() => toggleFavorite(city)} title="Remove">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}
