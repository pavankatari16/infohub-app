import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    const res = await fetch(`http://localhost:5000/api/weather?city=${city}`);
    const json = await res.json();
    setData(json);
  };

  return (
    <div>
      <h2>Weather</h2>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>
      {data && data.main ? (
        <div>
          <p>Temp: {data.main.temp} °C</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Condition: {data.weather[0].description}</p>
        </div>
      ) : (
        data && <p>{data.message}</p>
      )}
    </div>
  );
}

export default Weather;
