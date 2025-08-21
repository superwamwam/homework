export interface City {
  name: string;
  lon: string;
  lat: string;
  children?: City[];
}

export interface WeatherData {
  temp: number;
  humidity: number;
  windSpeed: number;
  weatherIcon: string;
  weatherDescription: string;
}

export interface PointStyle {
  default: {
    color: string;
    size: number;
    outlineColor: string;
    outlineWidth: number;
  };
  highlighted: {
    color: string;
    size: number;
    outlineColor: string;
    outlineWidth: number;
  };
}

export interface WidgetPosition {
  top: number;
  left: number;
}