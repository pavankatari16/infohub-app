import React, { useState, useEffect } from "react";
import "./App.css";

// InfoHub Project – React + Vite
// Features: Weather API, Currency Converter, and Random Quote Generator
// Developed by: Pavan Katari

export default function App() {
  const [tab, setTab] = useState("weather");
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState("Keep learning and never give up.");
  const [author, setAuthor] = useState("");
  const [conversionResult, setConversionResult] = useState("");

  const getWeatherIcon = (desc) => {
    desc = desc.toLowerCase();
    if (desc.includes("sun") || desc.includes("clear")) return "☀️";
    if (desc.includes("cloud")) return "☁️";
    if (desc.includes("rain")) return "🌧️";
    if (desc.includes("snow")) return "❄️";
    if (desc.includes("thunder")) return "⛈️";
    if (desc.includes("mist") || desc.includes("fog")) return "🌫️";
    return "🌍";
  };

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setError("");
    setWeather(null);
    setLoading(true);

    try {
      const res = await fetch(`https://wttr.in/${city}?format=j1`);
      const data = await res.json();
      if (data && data.current_condition && data.current_condition.length > 0) {
        const condition = data.current_condition[0];
        setWeather({
          name: city,
          temp: condition.temp_C,
          desc: condition.weatherDesc[0].value,
          icon: getWeatherIcon(condition.weatherDesc[0].value),
        });
      } else {
        setError("City not found! Please check spelling.");
      }
    } catch {
      setError("⚠️ Unable to fetch weather. Please try again later.");
    }
    setLoading(false);
  };

  const convertCurrency = async () => {
    const amount = parseFloat(document.getElementById("amount").value);
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if (!amount || amount <= 0) {
      setConversionResult("Enter valid amount");
      return;
    }

    try {
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`
      );
      const data = await res.json();
      const result = `${amount} ${from} = ${data.rates[to].toFixed(2)} ${to}`;
      setConversionResult(result);
    } catch {
      setConversionResult("⚠️ Unable to fetch conversion. Try again later.");
    }
  };

  const fetchQuote = () => {
    const localQuotes = [
      { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
      { text: "Your limitation—it’s only your imagination.", author: "" },
      { text: "Push yourself, because no one else is going to do it for you.", author: "" },
      { text: "Sometimes later becomes never. Do it now.", author: "" },
      { text: "Great things never come from comfort zones.", author: "" },
      { text: "Dream it. Wish it. Do it.", author: "" },
      { text: "Success doesn’t just find you. You have to go out and get it.", author: "" },
      { text: "Keep learning and never give up.", author: "" },
    ];
    const random = localQuotes[Math.floor(Math.random() * localQuotes.length)];
    setQuote(random.text);
    setAuthor(random.author);
  };

  return (
    <div className="center-page">
      <div className="infohub-box">
        <h1>🌐 InfoHub</h1>

        <div className="nav">
          <button className={tab === "weather" ? "active" : ""} onClick={() => setTab("weather")}>
            Weather
          </button>
          <button className={tab === "currency" ? "active" : ""} onClick={() => setTab("currency")}>
            Currency
          </button>
          <button className={tab === "quote" ? "active" : ""} onClick={() => setTab("quote")}>
            Quote
          </button>
        </div>

        {tab === "weather" && (
          <div className="weather">
            <h2>Weather</h2>
            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={getWeather}>Get Weather</button>

            {loading && <p>🌤️ Fetching weather...</p>}
            {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
            {weather && (
              <div style={{ marginTop: "20px" }}>
                <h3>
                  {weather.icon} {weather.name}
                </h3>
                <p>🌡️ {weather.temp}°C</p>
                <p>{weather.desc}</p>
              </div>
            )}
          </div>
        )}

        {tab === "currency" && (
          <div className="currency">
            <h2>Currency Converter</h2>
            <div className="converter-box">
              <input type="number" id="amount" placeholder="Amount" />
              <select id="from">
                <option value="USD">USD</option>
                <option value="INR">INR</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
              ➡️
              <select id="to">
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
              <button onClick={convertCurrency}>Convert</button>
            </div>
            {conversionResult && (
              <p style={{ marginTop: "15px", fontWeight: "bold" }}>{conversionResult}</p>
            )}
          </div>
        )}

        {tab === "quote" && (
          <div className="quote">
            <h2>Quote</h2>
            <p>"{quote}"</p>
            {author && <p>- {author}</p>}
            <button onClick={fetchQuote}>New Quote</button>
          </div>
        )}

        <footer style={{ marginTop: "25px", fontSize: "12px", color: "#555" }}>
          © {new Date().getFullYear()} InfoHub by Pavan Katari
        </footer>
      </div>
    </div>
  );
}
