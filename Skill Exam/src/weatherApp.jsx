import React, { useState } from "react";
import "./App.css";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const fetchWeather = async () => {
    const apiKey = "32649SKILLEXAM_APIKEY";
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();
    setWeather({
      temperature: data.main.temp,
      humidity: data.main.humidity,
      condition: data.weather[0].main,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };
  return (
    <div className="weather-app">
      <h1>Weather App 🌦️</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Get Weather</button>
      </form>
      {weather && (
        <div className="weather-details">
          <div className="weather-info">
            <p className="temperature">{Math.round(weather.temperature)}°C</p>
            <p className="condition">{weather.condition}</p>
            <p className="humidity">Humidity: {weather.humidity}%</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;