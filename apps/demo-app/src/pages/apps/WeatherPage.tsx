import { lazy, Suspense, useEffect, useMemo, useState, type FC, type FormEvent } from 'react';
import { useSEO } from '../../contexts/SEOContext';
import { useWeather } from '../../hooks/useWeather';
import WeatherCard from '../../sections/WeatherCard';
import { sanitizeInput } from '../../utils/sanitize';

const WeatherMap = lazy(() =>
  import('../../sections/WeatherMap').then(m => ({ default: m.WeatherMap }))
);

/**
 * Renders the weather search app with map selection.
 *
 * @returns Weather app page
 */
const WeatherPage: FC = (): React.JSX.Element => {
  const { setSEO } = useSEO();
  const { weatherResults, recentSearches, loading, error, searchCity } = useWeather();
  const [query, setQuery] = useState('');
  const [selectedCityName, setSelectedCityName] = useState<string | null>(null);

  const selectedCity = useMemo(() => {
    if (weatherResults.length === 0) {
      return null;
    }

    const matchedCity = selectedCityName
      ? weatherResults.find(result => result.city_name === selectedCityName)
      : weatherResults[0];
    const activeCity = matchedCity ?? weatherResults[0];

    return {
      lat: activeCity.coordinates.lat,
      lon: activeCity.coordinates.lon,
      name: activeCity.city_name,
    };
  }, [weatherResults, selectedCityName]);

  useEffect(() => {
    setSEO({
      title: 'Weather Forecast - TailwindSpark',
      description: 'Search weather by city with interactive maps and recent searches.',
    });
  }, [setSEO]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      searchCity(query.trim());
      setQuery('');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-text mb-2 text-3xl font-bold">Weather Forecast</h1>
        <p className="text-text-muted">Search weather by city — powered by WebSpark</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSubmit} className="mx-auto mb-8 flex max-w-md gap-2">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(sanitizeInput(e.target.value))}
          placeholder="Enter city name..."
          className="border-border bg-surface text-text placeholder:text-text-muted focus:border-brand focus:ring-brand/30 flex-1 rounded-lg border px-4 py-2.5 focus:ring-2 focus:outline-none"
          aria-label="City name"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="bg-brand hover:bg-brand/90 rounded-lg px-5 py-2.5 font-medium text-white transition disabled:opacity-50"
        >
          {loading ? '...' : 'Search'}
        </button>
      </form>

      {/* Recent searches */}
      {recentSearches.length > 0 && (
        <div className="mx-auto mb-8 flex max-w-md flex-wrap items-center gap-2">
          <span className="text-text-muted text-sm">Recent:</span>
          {recentSearches.map(s => (
            <button
              key={s.city_name}
              onClick={() => searchCity(s.city_name)}
              className="bg-surface-alt text-text-muted hover:bg-brand/10 hover:text-brand rounded-full px-3 py-1 text-sm transition"
            >
              {s.city_name}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div className="border-destructive/30 bg-destructive/5 text-destructive mx-auto mb-6 max-w-md rounded-lg border p-4 text-sm">
          {error}
        </div>
      )}

      {/* Results */}
      {weatherResults.length === 0 && !loading ? (
        <p className="text-text-muted py-12 text-center">
          {error ? 'No results. Try another city.' : 'Loading default cities...'}
        </p>
      ) : (
        <>
          {/* Map */}
          {selectedCity && (
            <div className="mb-8">
              <Suspense fallback={<div className="bg-surface-alt h-64 animate-pulse rounded-lg" />}>
                <WeatherMap
                  lat={selectedCity.lat}
                  lon={selectedCity.lon}
                  cityName={selectedCity.name}
                />
              </Suspense>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {weatherResults.map(w => (
              <button
                key={w.city_name}
                className="text-left"
                onClick={() => setSelectedCityName(w.city_name)}
              >
                <WeatherCard data={w} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherPage;
