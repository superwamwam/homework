import React from 'react';
import type { City, WeatherData } from '../types';

interface WeatherWidgetProps {
  selectedCity: City | null;
  weatherData: WeatherData | null;
  allCities: City[];
  widgetPosition: { top: number; left: number };
  onCityChange: (cityName: string) => void;
  onDragStart: (e: React.MouseEvent) => void;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({
  selectedCity,
  weatherData,
  allCities,
  widgetPosition,
  onCityChange,
  onDragStart,
}) => {
  return (
    <div
      className="weather-widget"
      style={{
        top: `${widgetPosition.top}px`,
        left: `${widgetPosition.left}px`,
      }}
      onMouseDown={onDragStart}
    >
      <h3>实时天气信息</h3>

      <div className="form-group">
        <label htmlFor="city-select">选择城市:</label>
        <select
          id="city-select"
          onChange={(e) => onCityChange(e.target.value)}
          value={selectedCity?.name || ""}
        >
          <option value="">-- 请选择城市 --</option>
          {allCities.map((city) => (
            <option key={city.name} value={city.name}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      {selectedCity && (
        <div className="city-header">
          <div className="city-info-row">
            <span>
              <strong>{selectedCity.name}</strong>
            </span>
            <span>
              经度: {selectedCity.lon} 纬度: {selectedCity.lat}
            </span>
          </div>
        </div>
      )}

      {weatherData && (
        <div className="weather-content">
          <div className="weather-left">
            <img
              className="weather-icon"
              src={weatherData.weatherIcon}
              alt={weatherData.weatherDescription}
            />
            <div className="weather-temp-group">
              <div className="weather-temp">
                {Math.round(weatherData.temp)}°C
              </div>
              <div className="weather-desc">
                {weatherData.weatherDescription}
              </div>
            </div>
          </div>

          <div className="weather-right">
            <div className="weather-extra-item">
              <svg viewBox="0 0 24 24">
                <path d="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z" />
              </svg>
              <span>湿度: {weatherData.humidity}%</span>
            </div>
            <div className="weather-extra-item">
              <svg viewBox="0 0 24 24">
                <path d="M13,5.5C13,3.57 11.43,2 9.5,2C7.57,2 6,3.57 6,5.5C6,7.12 7.34,8.44 9.15,8.69L10.65,18.3C10.68,18.53 10.8,18.74 11,18.88C11.19,19 11.43,19.08 11.66,19.03C11.89,18.97 12.09,18.82 12.19,18.6C12.3,18.38 12.3,18.12 12.19,17.9L10.5,13.74L13,11.3V5.5M12,3.5C12.83,3.5 13.5,4.17 13.5,5C13.5,5.83 12.83,6.5 12,6.5C11.17,6.5 10.5,5.83 10.5,5C10.5,4.17 11.17,3.5 12,3.5Z" />
              </svg>
              <span>风速: {weatherData.windSpeed} m/s</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;