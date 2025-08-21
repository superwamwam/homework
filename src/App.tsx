import { useRef, useEffect, useState } from "react";
import { Viewer, Ion, Camera, Entity, Color, Cartesian3, ScreenSpaceEventHandler, ScreenSpaceEventType, defined } from "cesium";
import {
  DEFAULT_ION_TOKEN,
  DEFAULT_VIEW_RECTANGLE,
  OPEN_WEATHER_API_KEY,
  OPEN_WEATHER_BASE_URL,
} from "./config/config";
import "./App.css";
import axios from "axios";

// 导入类型和组件
import type { City, WeatherData, PointStyle } from "./types";
import WeatherWidget from "./components/WeatherWidget";
import WeatherPopup from "./components/WeatherPopup";
import SettingsModal from "./components/SettingsModal";
import { useCities } from "./hooks/useCities";

function App() {
  const container = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const allCities = useCities();
  const [showSettings, setShowSettings] = useState(false);
  const [showWeatherWidget, setShowWeatherWidget] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const [currentStyleType, setCurrentStyleType] = useState<'default' | 'highlighted'>('default');
  const [pointStyle, setPointStyle] = useState<PointStyle>({
    default: {
      color: "#ffffff",
      size: 5,
      outlineColor: "#000000",
      outlineWidth: 1,
    },
    highlighted: {
      color: "#ffff00",
      size: 8,
      outlineColor: "#000000",
      outlineWidth: 1,
    },
  });
  const [widgetPosition, setWidgetPosition] = useState({ top: 20, left: 20 });
  const weatherWidgetRef = useRef<HTMLDivElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);

  const toggleWeatherWidget = () => {
    setShowWeatherWidget(!showWeatherWidget);
  };

  const handleDragStart = (e: React.MouseEvent) => {
    const initialX = e.clientX;
    const initialY = e.clientY;
    const initialTop = widgetPosition.top;
    const initialLeft = widgetPosition.left;

    const handleDragMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - initialX;
      const deltaY = moveEvent.clientY - initialY;

      setWidgetPosition({
        top: initialTop + deltaY,
        left: initialLeft + deltaX,
      });
    };

    const handleDragEnd = () => {
      document.removeEventListener("mousemove", handleDragMove);
      document.removeEventListener("mouseup", handleDragEnd);
    };

    document.addEventListener("mousemove", handleDragMove);
    document.addEventListener("mouseup", handleDragEnd);
  };

  const updateAllPoints = () => {
    if (!viewerRef.current) return;
    
    viewerRef.current.entities.removeAll();
    
    allCities.forEach((city) => {
      const isSelected = selectedCity?.name === city.name;
      const style = isSelected ? pointStyle.highlighted : pointStyle.default;
      
      viewerRef.current?.entities.add({
        name: city.name,
        position: Cartesian3.fromDegrees(
          parseFloat(city.lon),
          parseFloat(city.lat)
        ),
        point: {
          pixelSize: style.size,
          color: Color.fromCssColorString(style.color),
          outlineColor: Color.fromCssColorString(style.outlineColor),
          outlineWidth: style.outlineWidth,
          disableDepthTestDistance: Number.POSITIVE_INFINITY,
        },
      });
    });
  };

  useEffect(() => {
    if (!container.current) return;

    const viewer = new Viewer(container.current, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      geocoder: false,
      homeButton: false,
      sceneModePicker: false,
      timeline: false,
      navigationHelpButton: false,
      selectionIndicator: false,
    });

    viewerRef.current = viewer;

    if (viewer) {
      viewer.cesiumWidget.creditContainer.style.display = "none";
    }

    Ion.defaultAccessToken = DEFAULT_ION_TOKEN;
    Camera.DEFAULT_VIEW_RECTANGLE = DEFAULT_VIEW_RECTANGLE;

    const handler = new ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction((movement: any) => {
      const pickedObject = viewer.scene.pick(movement.position);
      if (defined(pickedObject)) {
        const entity = pickedObject.id;
        if (entity && entity.name) {
          const city = allCities.find(c => c.name === entity.name);
          if (city) {
            handleCityClick(city, movement.position);
          }
        }
      }
    }, ScreenSpaceEventType.LEFT_CLICK);

    return () => {
      handler.destroy();
      if (viewer && !viewer.isDestroyed()) {
        viewer.destroy();
      }
    };
  }, [allCities]);

  useEffect(() => {
    if (allCities.length > 0) {
      updateAllPoints();
    }
  }, [allCities, pointStyle, selectedCity]);

  const fetchWeatherData = async (city: City) => {
    try {
      const response = await axios.get(OPEN_WEATHER_BASE_URL, {
        params: {
          lat: city.lat,
          lon: city.lon,
          appid: OPEN_WEATHER_API_KEY,
          units: "metric",
          lang: "zh_cn",
        },
      });

      const data = response.data;
      setWeatherData({
        temp: data.main.temp,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        weatherIcon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
        weatherDescription: data.weather[0].description,
      });
    } catch (error) {
      console.error("获取天气数据失败:", error);
      setWeatherData(null);
    }
  };

  const handleCityClick = (city: City, clickPosition?: any) => {
    setSelectedCity(city);
    fetchWeatherData(city);

    if (viewerRef.current) {
      viewerRef.current.camera.flyTo({
        destination: Cartesian3.fromDegrees(
          parseFloat(city.lon),
          parseFloat(city.lat),
          5000
        ),
      });
    }

    if (!showWeatherWidget && clickPosition) {
      setPopupPosition({
        left: clickPosition.x,
        top: clickPosition.y,
      });
      setShowPopup(true);
    }
  };

  const handleCityChange = (cityName: string) => {
    const city = allCities.find((c) => c.name === cityName);
    if (city) {
      handleCityClick(city);
    }
  };

  const handleStyleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPointStyle((prev) => ({
      ...prev,
      [currentStyleType]: {
        ...prev[currentStyleType],
        [name]: name.includes("Size") || name.includes("Width") ? Number(value) : value,
      },
    }));
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      <div ref={container} className="container"></div>

      <button 
        className="toggle-widget-button" 
        onClick={toggleWeatherWidget}
      >
        {showWeatherWidget ? "隐藏天气" : "显示天气"}
      </button>

      {showWeatherWidget && (
        <WeatherWidget
          selectedCity={selectedCity}
          weatherData={weatherData}
          allCities={allCities}
          widgetPosition={widgetPosition}
          onCityChange={handleCityChange}
          onDragStart={handleDragStart}
        />
      )}

      <WeatherPopup
        showPopup={showPopup}
        popupPosition={popupPosition}
        selectedCity={selectedCity}
        weatherData={weatherData}
        onClose={closePopup}
      />

      <button className="settings-button" onClick={() => setShowSettings(true)}>
        ⚙️ 设置
      </button>

      <SettingsModal
        showSettings={showSettings}
        currentStyleType={currentStyleType}
        pointStyle={pointStyle}
        onClose={() => setShowSettings(false)}
        onStyleTypeChange={setCurrentStyleType}
        onStyleChange={handleStyleChange}
      />
    </>
  );
}

export default App;