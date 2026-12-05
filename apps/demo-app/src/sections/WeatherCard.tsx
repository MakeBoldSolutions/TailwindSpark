import React from 'react';
import type { WeatherData, WeatherIconCode } from '../types/weather-api';
import { TemperatureUtils, WEATHER_ICONS } from '../types/weather-api';

interface WeatherCardProps {
  data: WeatherData;
}

/**
 * Displays current weather details for a city.
 *
 * @param props - Component props
 * @param props.data - Weather data to present
 * @returns Weather card element
 */
const WeatherCard: React.FC<WeatherCardProps> = (props): React.JSX.Element => {
  const { data } = props;
  const iconInfo = WEATHER_ICONS[data.weather.icon as WeatherIconCode];
  const emoji = iconInfo?.emoji ?? '🌡️';

  return (
    <div className="rounded-panel border-border shadow-card border bg-[var(--card-bg)] p-6 transition hover:shadow-lg">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-text text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            {data.city_name}
            {data.country_code ? `, ${data.country_code}` : ''}
          </h2>
          <p className="text-text-muted text-sm capitalize">{data.weather.description}</p>
        </div>
        <span className="text-4xl" role="img" aria-label={data.weather.description}>
          {emoji}
        </span>
      </div>

      <div className="text-brand mb-4 text-4xl font-bold">
        {TemperatureUtils.formatTemperature(data.temperature)}
      </div>

      <div className="text-text-muted grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="text-text font-medium">Feels like:</span>{' '}
          {TemperatureUtils.formatTemperature(data.feels_like)}
        </div>
        <div>
          <span className="text-text font-medium">Humidity:</span> {data.humidity}%
        </div>
        <div>
          <span className="text-text font-medium">Wind:</span> {Math.round(data.wind_speed)} mph
        </div>
        <div>
          <span className="text-text font-medium">Clouds:</span> {data.clouds}%
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
