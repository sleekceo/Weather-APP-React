import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import "./App.css";
import Search from "./components/Search";
import WeatherData from "./components/WeatherData";

function App() {
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (city = "London") => {
    const apiKey = "ebb4c25f6edab333d4500c49d6337678";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather({
        city: data.name,
        temp: data.main.temp,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
      });

    } catch (error) {
      console.error("Error fetching weather data:", error);
      setWeather(null);
    }
    
  };

    // Initial load with default resource (London,uk)
  useEffect(() => {
    fetchWeather("London");
  }, []);

  return (
    <div id="App">
      <NavBar />
      <div id="app-content">
        <WeatherData weather={weather} />
        <Search onSearch={fetchWeather} />
      </div>
    </div>
  );
}

export default App;