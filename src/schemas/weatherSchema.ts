// schemas/weatherSchema.ts
import { z } from "zod";

export const WeatherConditionSchema = z.object({
  id: z.number(),
  main: z.string(),
  description: z.string(),
  icon: z.string(),
});

const rainSnow = () => z.object({ "1h": z.number().optional() }).optional();

// --- CURRENT endpoint: /onecall/current ---
export const CurrentDataSchema = z.object({
  dt: z.number(),
  sunrise: z.number().optional(),
  sunset: z.number().optional(),
  temp: z.number(),
  feels_like: z.number(),
  pressure: z.number(),
  humidity: z.number(),
  dew_point: z.number(),
  clouds: z.number(),
  uvi: z.number(),
  visibility: z.number().optional(),
  wind_speed: z.number(),
  wind_gust: z.number().optional(),
  wind_deg: z.number(),
  rain: rainSnow(),
  snow: rainSnow(),
  weather: z.array(WeatherConditionSchema),
  alerts: z.array(z.union([z.string(), z.number()])).optional(),
});

export const currentWeatherSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),
  data: CurrentDataSchema, // <-- single object, not array
});

// --- HOURLY endpoint: /onecall/1h ---
export const HourlyDataSchema = z.object({
  dt: z.number(),
  temp: z.number(),
  feels_like: z.number(),
  pressure: z.number(),
  humidity: z.number(),
  dew_point: z.number(),
  uvi: z.number(),
  clouds: z.number(),
  visibility: z.number().optional(),
  wind_speed: z.number(),
  wind_gust: z.number().optional(),
  wind_deg: z.number(),
  pop: z.number(),
  rain: rainSnow(),
  snow: rainSnow(),
  weather: z.array(WeatherConditionSchema),
  alerts: z.array(z.union([z.string(), z.number()])).optional(),
});

export const hourlyWeatherSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),
  data: z.array(HourlyDataSchema),
  next: z.string().optional(),
  prev: z.string().optional(),
});

// --- DAILY endpoint: /onecall/1d ---
export const DailyDataSchema = z.object({
  dt: z.number(),
  sunrise: z.number(),
  sunset: z.number(),
  moonrise: z.number().optional(),
  moonset: z.number().optional(),
  moon_phase: z.number().optional(),
  temp: z.object({
    morn: z.number(),
    day: z.number(),
    eve: z.number(),
    night: z.number(),
    min: z.number(),
    max: z.number(),
  }),
  feels_like: z.object({
    morn: z.number(),
    day: z.number(),
    eve: z.number(),
    night: z.number(),
  }),
  pressure: z.number(),
  humidity: z.number(),
  dew_point: z.number(),
  wind_speed: z.number(),
  wind_gust: z.number().optional(),
  wind_deg: z.number(),
  clouds: z.number(),
  uvi: z.number(),
  pop: z.number(),
  rain: z.number().optional(),
  snow: z.number().optional(),
  weather: z.array(WeatherConditionSchema),
  alerts: z.array(z.union([z.string(), z.number()])).optional(),
});

export const dailyWeatherSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),
  data: z.array(DailyDataSchema),
  next: z.string().optional(),
  prev: z.string().optional(),
});

// --- MINUTELY endpoint: /onecall/1m ---
export const minutelyWeatherSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),
  data: z.array(
    z.object({
      dt: z.number(),
      precipitation: z.number(),
      alerts: z.array(z.union([z.string(), z.number()])).optional(),
    }),
  ),
});

// --- ALERT DETAIL endpoint: /onecall/alert/{alert_id} ---
export const alertDetailSchema = z.object({
  id: z.union([z.string(), z.number()]),
  sender_name: z.string(),
  event: z.string(),
  start: z.number(),
  end: z.number(),
  description: z.string(),
});

export type CurrentWeather = z.infer<typeof currentWeatherSchema>;
export type HourlyWeather = z.infer<typeof hourlyWeatherSchema>;
export type DailyWeather = z.infer<typeof dailyWeatherSchema>;
