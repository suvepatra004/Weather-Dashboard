import {
  currentWeatherSchema,
  hourlyWeatherSchema,
  dailyWeatherSchema,
} from "./schemas/weatherSchema";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE = "https://api.openweathermap.org/data/4.0/onecall";

type Coords = { lat: number; lon: number };

export async function getCurrentWeather({ lat, lon }: Coords) {
  const res = await fetch(
    `${BASE}/current?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
  );
  const data = await res.json();
  return currentWeatherSchema.parse(data);
}

export async function getHourlyWeather({ lat, lon }: Coords) {
  const res = await fetch(
    `${BASE}/timeline/1h?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
  );
  const data = await res.json();
  return hourlyWeatherSchema.parse(data);
}

export async function getDailyWeather({ lat, lon }: Coords) {
  const res = await fetch(
    `${BASE}/timeline/1day?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
  );
  const data = await res.json();
  return dailyWeatherSchema.parse(data);
}
