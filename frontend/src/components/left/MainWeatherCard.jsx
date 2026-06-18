import { useState } from "react";

export default function MainWeatherCard({ weather }) {

  const [unit, setUnit] = useState("C");

  const tempC = weather?.temp || 0;
  const tempF = (tempC * 9) / 5 + 32;

  const displayTemp =
    unit === "C"
      ? Math.round(tempC)
      : Math.round(tempF);

    const condition = weather?.condition || "";
  const city = weather?.city || "";
  const wind = Math.round((weather?.windSpeed || 0) * 3.6);
  const humidity = weather?.humidity || 0;
  const formatTime = (ts) =>
    new Date(ts * 1000).toLocaleTimeString([], {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
  const sunriseStr = weather?.sunrise
    ? typeof weather.sunrise === "number"
      ? formatTime(weather.sunrise)
      : weather.sunrise
    : "-";
  const sunsetStr = weather?.sunset
    ? typeof weather.sunset === "number"
      ? formatTime(weather.sunset)
      : weather.sunset
    : "-";

  return (
    <div style={{
      height: "230px",
      background: "#1e1e1e",
      padding: "14px",
      borderRadius: "20px",
      color: "white",
    }}>

      

      <div style={{ fontSize: "32px", marginBottom: "6px" }}>
        <p style={{fontSize: "32px", color: "white", marginTop: "4px", marginBottom: "8px" }}>
        ☁️ {city}
      </p>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>

        <h1 style={{
          fontSize: "62px",
          margin: 0,
          fontWeight: "600"
        }}>
          {displayTemp}°{unit}
        </h1>

        {/* 🔥 Toggle */}
        <div style={{
          display: "flex",
          border: "1px solid #333",
          borderRadius: "8px",
          overflow: "hidden",
          cursor: "pointer"
        }}>
          <span
            onClick={() => setUnit("C")}
            style={{
              background: unit === "C" ? "#f59e0b" : "transparent",
              padding: "4px 8px",
              color: unit === "C" ? "black" : "#aaa",
              fontWeight: "500"
            }}
          >
            °C
          </span>

          <span
            onClick={() => setUnit("F")}
            style={{
              background: unit === "F" ? "#f59e0b" : "transparent",
              padding: "4px 8px",
              color: unit === "F" ? "black" : "#aaa"
            }}
          >
            °F
          </span>
        </div>

      </div>

      <p style={{ marginTop: "6px", color: "#aaa" }}>
        {condition}
      </p>


      <div style={{
        height: "1px",
        background: "#333",
        margin: "10px 0"
      }} />

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: "13px",
        marginTop: "20px",
        color: "#aaa"
      }}>
        <span>Wind {wind} km/h</span>
        <span>Hum {humidity}%</span>
      </div>

    </div>
  );
}