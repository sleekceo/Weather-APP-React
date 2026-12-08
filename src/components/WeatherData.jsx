/* eslint-disable react/prop-types */
function WeatherData({weather}) {
  return (
    <div id="weather-container">
      {weather ? (
        <>
          <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt={weather.description} />
          <div id="weather-details">
            <h1>{weather.city}</h1>
            <h2>{weather.temp} °c</h2>
            <h3 className="description">{weather.description}</h3>
          </div>
        </>
      ) : (<p> No weather details available. Search a real city</p>)}

    </div>
  );
}

export default WeatherData;