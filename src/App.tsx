import { useQuery } from "@tanstack/react-query";
import { getCurrentWeather, getHourlyWeather, getDailyWeather } from "./api";
import Card from "./components/Cards/Card";

const coords = { lat: 40.7128, lon: 74.006 };
const sharedOptions = {
  staleTime: 10 * 60 * 1000,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
};

function App() {
  const current = useQuery({
    queryKey: ["weather", "current"],
    queryFn: () => getCurrentWeather(coords),
    ...sharedOptions,
  });

  const hourly = useQuery({
    queryKey: ["weather", "hourly"],
    queryFn: () => getHourlyWeather(coords),
    ...sharedOptions,
  });

  const daily = useQuery({
    queryKey: ["weather", "daily"],
    queryFn: () => getDailyWeather(coords),
    ...sharedOptions,
  });

  return (
    <div className="flex flex-col gap-2.5 text-black flex-wrap">
      {/* CURRENT WEATHER */}
      <Card title="Current Weather">
        {current.isLoading && <p>Loading...</p>}
        {current.data && (
          <div className="flex flex-col gap-1 p-2">
            <div className="flex justify-between">
              <span>Temp:</span>
              <span className="font-bold">{current.data.data.temp}°C</span>
            </div>
            <div className="flex justify-between">
              <span>Feels like:</span>
              <span className="font-bold">
                {current.data.data.feels_like}°C
              </span>
            </div>
            <div className="flex justify-between">
              <span>Humidity:</span>
              <span className="font-bold">{current.data.data.humidity}%</span>
            </div>
            <div className="flex justify-between">
              <span>Condition:</span>
              <span className="font-bold capitalize">
                {current.data.data.weather[0]?.description}
              </span>
            </div>
          </div>
        )}
      </Card>

      {/* HOURLY FORECAST (48h) */}
      <Card title="Hourly Forecast (48h)">
        {hourly.isLoading && <p>Loading...</p>}
        <div className="flex gap-3 overflow-x-auto p-2">
          {hourly.data?.data.map((hour) => (
            <div
              key={hour.dt}
              className="flex flex-col items-center min-w-16 text-xs"
            >
              <span>{new Date(hour.dt * 1000).getHours()}:00</span>
              <span className="font-bold">{Math.round(hour.temp)}°C</span>
              <span>{hour.weather[0]?.main}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* DAILY FORECAST */}
      <Card title="Daily Forecast">
        {daily.isLoading && <p>Loading...</p>}
        <div className="flex flex-col gap-2 p-2">
          {daily.data?.data.map((day) => (
            <div key={day.dt} className="flex justify-between items-center">
              <span>
                {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                  weekday: "short",
                })}
              </span>
              <span>{day.weather[0]?.main}</span>
              <span className="font-mono">
                {Math.round(day.temp.max)}° / {Math.round(day.temp.min)}°
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default App;
