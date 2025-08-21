import { Rectangle } from "cesium";

// Cesium的access token
export const DEFAULT_ION_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJlNGM4ZmU3Yi1jYjlmLTRmNDgtYmYwMy0wNTYyYjY4MDkyNmIiLCJpZCI6MTMxODAwLCJpYXQiOjE2ODA0OTEyNDR9.JSfvjd2UcGmyfqWk7y4SrCs_oZnemb1_XssdlOGTOms";

// OpenWeather API Key
export const OPEN_WEATHER_API_KEY = "a5c556b864861f0d26048a628630e596";
export const OPEN_WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// 默认视角为祖国上空
export const DEFAULT_VIEW_RECTANGLE = Rectangle.fromDegrees(
  70.0,
  -20.0,
  140.0,
  90.0
);