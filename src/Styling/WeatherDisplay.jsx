import React, { useState, useEffect } from "react";
import axios from "axios";

const WeatherDisplay = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const API_KEY = "eae7e6e0a4b7d66b9cc69098773b24a4"; // ← Replace with your OpenWeatherMap API Key
  // Sta Ana Pampanga coordinates
  const LAT = 15.1199571;
  const LON = 120.728356;

  useEffect(() => {
    const fetchWeather = async () => {
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${LAT}&lon=${LON}&appid=${API_KEY}&units=metric`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${LAT}&lon=${LON}&appid=${API_KEY}&units=metric`;

      try {
        const [weatherRes, forecastRes] = await Promise.all([
          axios.get(weatherUrl),
          axios.get(forecastUrl),
        ]);

        setWeather(weatherRes.data);
        setForecast(forecastRes.data.list.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch weather data:", error);
      }
    };

    fetchWeather();
  }, []);

  if (!weather) return <div>Loading weather...</div>;

  const partsOfDay = ["Morning", "Day", "Evening", "Night"];

  return (
    <div className="p-4 bg-gradient-to-b from-purple-50 to-white">
      {/* Title and subtitle */}
      <div className="max-w-4xl mx-auto mb-6 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          San Roque Sta. Ana Pampanga Weather Center
        </h1>
        <p className="text-emerald-700 font-semibold uppercase tracking-wide">
          Stay Ahead of the Elements with the Latest Weather Updates
        </p>
      </div>

      {/* Main content */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left: Windy Cloud Map */}
        <div className="flex-1 rounded-xl overflow-hidden shadow-xl">
          <iframe
            title="Windy Map - Luzon"
            width="100%"
            height="100%"
            className="min-h-[400px] rounded-xl shadow-lg"
            src="https://embed.windy.com/embed2.html?lat=16.3&lon=121.0&zoom=6&level=surface&overlay=clouds&product=ecmwf&menu=&marker=true&type=map&location=coordinates&metricWind=default&metricTemp=default"
            frameBorder="0"
          />
        </div>

        {/* Right: Weather Forecast Panel */}
        <div className="w-full md:w-[300px] bg-emerald-600 text-white rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold">Sta Ana Pampanga</h3>
          <p className="text-3xl font-bold mb-1">{Math.round(weather.main.temp)}°C</p>
          <p className="mb-2 capitalize">{weather.weather[0].description}</p>
          <p className="text-sm">Pressure: {weather.main.pressure} mmHg</p>
          <p className="text-sm">Humidity: {weather.main.humidity}%</p>
          <p className="text-sm mb-4">
            Wind: {weather.wind.speed} m/s, {weather.wind.deg}°
          </p>

          <div className="space-y-2">
            {forecast.map((entry, idx) => (
              <div
                key={entry.dt}
                className="flex justify-between items-center bg-emerald-500 px-3 py-2 rounded"
              >
                <span>{partsOfDay[idx]}</span>
                <span>{Math.round(entry.main.temp)}°C</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
