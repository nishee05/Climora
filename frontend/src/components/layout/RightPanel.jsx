import StatCard from "../cards/StatCard";
import WeeklyForecast from "../forecast/WeeklyForecast";
import WindCard from "../cards/WindCard"
import UVCard from "../cards/UvCard";
import HumidityCard from "../cards/HumidityCard";
import FeelsLikeCard from "../cards/FeelsLIkeCard";
import VisibilityCard from "../cards/VisibilityCard";
import CurrAqiCard from "../cards/CurrAqiCard";



export default function RightPanel({ weather, forecast, city, onOpenOverlay }) {
  const windData = forecast?.slice(0, 20).map((item) =>
    Math.round((item?.wind?.speed || 0) * 3.6)
  );

  const windLabels = forecast?.slice(0, 20).map((item) => {
    const d = new Date(item?.dt_txt);
    return d.toLocaleTimeString([], {
      hour: "numeric",
      hour12: true,
    });
  });

console.log("typeof sunrise:", typeof weather?.sunrise);
console.log("sunrise value:", weather?.sunrise);

const sunriseDate = new Date(weather?.sunrise * 1000);
const sunsetDate = new Date(weather?.sunset * 1000);

console.log("sunriseDate:", sunriseDate);
console.log("sunsetDate:", sunsetDate);

console.log("weather object:", weather);
console.log("weather.sunrise:", weather?.sunrise);
console.log("weather.sunset:", weather?.sunset);

  return (
    <div style={{ width: "70%", padding: "20px", background: "#111" }}>
      <WeeklyForecast city={city} onOpenOverlay={onOpenOverlay} />

      <h2 style={{ color: "white" }}>Today’s Overview</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "15px",
          marginTop: "20px",
          alignItems: "stretch",
        }}
      >
        {weather && (
          <>
            <WindCard windData={windData} windLabels={windLabels} forecast={forecast} onOpenOverlay={onOpenOverlay} />
            <UVCard city={city} onOpenOverlay={onOpenOverlay} lat={weather?.lat} lon={weather?.lon}/>
            <StatCard sunrise={weather?.sunrise} sunset={weather?.sunset} />
            <HumidityCard value={weather?.humidity} temp={weather?.temp} />
            <VisibilityCard value={weather?.visibility} />
            <FeelsLikeCard temp={weather?.temp} feelsLike={weather?.feelsLike}/>
          </>
        )}
      </div>

      <CurrAqiCard city={city} onOpenOverlay={onOpenOverlay} />
    </div>
  );
}