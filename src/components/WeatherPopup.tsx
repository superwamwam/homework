import React from 'react';
import type { City, WeatherData } from '../types';

interface WeatherPopupProps {
  showPopup: boolean;
  popupPosition: { top: number; left: number };
  selectedCity: City | null;
  weatherData: WeatherData | null;
  onClose: () => void;
}

const WeatherPopup: React.FC<WeatherPopupProps> = ({
  showPopup,
  popupPosition,
  selectedCity,
  weatherData,
  onClose,
}) => {
  if (!showPopup || !weatherData || !selectedCity) return null;

  return (
    <div
      className="weather-popup"
      style={{
        top: `${popupPosition.top}px`,
        left: `${popupPosition.left}px`,
      }}
    >
      <button className="popup-close" onClick={onClose}>
        ×
      </button>
      <h3>{selectedCity.name}</h3>
      <div className="popup-content">
        <div className="popup-weather-main">
          <img
            className="weather-icon"
            src={weatherData.weatherIcon}
            alt={weatherData.weatherDescription}
          />
          <div className="popup-weather-temp">
            {Math.round(weatherData.temp)}°C
          </div>
        </div>
        <div className="popup-weather-desc">
          {weatherData.weatherDescription}
        </div>
        <div className="popup-weather-extra">
          <div>
            <span>湿度: {weatherData.humidity}%</span>
          </div>
          <div>
            <span>风速: {weatherData.windSpeed} m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherPopup;