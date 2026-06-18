import { getWeatherByCity, getForecastByCity, getCurrentAqi , getDailyTemperature  } from "../services/weatherService.js";

export const fetchWeather = async (req, res) => {
  console.log('[Controller] fetchWeather called with city:', req.query.city);
  try {
    const city = req.query.city || "Ahmedabad";

    const data = await getWeatherByCity(city);
    // console.log("RAW API DATA:", data.sys);
console.log("RAW SUNRISE:", data.sys.sunrise);
console.log("RAW SUNSET:", data.sys.sunset);

  console.log('[Controller] fetchWeather received data:', data);



    const options = { hour: '2-digit', minute: '2-digit' };

    const cleanedData = {
      city: data.name,
      temp: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      visibility: data.visibility,
      condition: data.weather[0].main,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      lat : data.coord.lat,
      lon : data.coord.lon,
    };

    res.json(cleanedData);
    console.log('[Controller] fetchWeather sent cleaned data:', cleanedData);
  } catch (error) {
    console.log("ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
};

//  filter next 24 hours
const filterNext24Hours = (forecastData) => {
  const now = Date.now();

  return forecastData.list.filter((item) => {
    const time = item.dt * 1000;
    return time >= now && time <= now + 24 * 60 * 60 * 1000;
  });
};

//  forecast controller
export const fetchForecast = async (req, res) => {
  console.log('[Controller] fetchForecast called with city:', req.query.city);
  try {
    const city = req.query.city || "Ahmedabad";

    const data = await getForecastByCity(city);
  console.log('[Controller] fetchForecast received data length:', data?.list?.length);

    const next24Hours = filterNext24Hours(data);

    res.json(next24Hours);
    console.log('[Controller] fetchForecast sent filtered data:', next24Hours);
  } catch (error) {
  console.log("FORECAST ERROR:", error.response?.data || error.message);
  res.status(500).json({ error: "Failed to fetch forecast" });
}
};

export const fetchCurrAqi = async (req,res) => {
  console.log('[Controller] fetchCurrAqi called with city:', req.query.city);
  try {
    const city = req.query.city || "Ahmedabad";

    const data = await getCurrentAqi(city);
  console.log('[Controller] fetchCurrAqi received data:', data);

    res.json(data);
    console.log('[Controller] fetchCurrAqi sent data:', data);
  } catch (error) {
    console.log("FORECAST ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch Current Aqi" });
  }
}

export const fetchDailyTemperature = async (req,res) => {
  console.log('[Controller] fetchDailyTemperature called with city:', req.query.city);
  try {
    const city = req.query.city || "Ahmedabad";

    const data = await getDailyTemperature(city);
  console.log('[Controller] fetchDailyTemperature received data:', data);

    res.json(data);
    console.log('[Controller] fetchDailyTemperature sent data:', data); 
  } catch (error) {
    // Isse Render ke logs mein pura error object dikhega
    console.log("FULL ERROR DETAILS:", error.response?.data || error); 
    res.status(500).json({ 
      error: "Failed to fetch weather",
      details: error.response?.data?.message || error.message // Client ko bhi message milega
    });
  }
}
