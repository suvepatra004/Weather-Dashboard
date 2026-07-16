import { z } from "zod";

export const WeatherConditionSchema = z.object({
  id: z.number(),
  main: z.string(),
  description: z.string(),
  icon: z.string(),
});

export const DataPointSchema = z.object({
  dt: z.number(),
  sunrise: z.number().optional(), // Only in daily/current
  sunset: z.number().optional(), // Only in daily/current
  temp: z.union([
    z.number(),
    z.object({
      day: z.number(),
      min: z.number(),
      max: z.number(),
      night: z.number(),
      eve: z.number(),
      morn: z.number(),
    }),
  ]), // Can be a single number (hourly) or an object (daily)
  feels_like: z
    .union([
      z.number(),
      z.object({
        day: z.number(),
        night: z.number(),
        eve: z.number(),
        morn: z.number(),
      }),
    ])
    .optional(),
  pressure: z.number(),
  humidity: z.number(),
  dew_point: z.number(),
  uvi: z.number(),
  visibility: z.number().optional(),
  wind_speed: z.number(),
  wind_deg: z.number(),
  wind_gust: z.number().optional(),
  weather: z.array(WeatherConditionSchema),
  rain: z.object({ "1h": z.number() }).optional(),
  snow: z.object({ "1h": z.number() }).optional(),
  pop: z.number().optional(), // Probability of precipitation
});

export const AlertSchema = z.object({
  sender_name: z.string(),
  event: z.string(),
  start: z.number(),
  end: z.number(),
  description: z.string(),
  tags: z.array(z.string()),
});

export const weatherSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),
  current: DataPointSchema.optional(),
  minutely: z.array(DataPointSchema).optional(),
  hourly: z.array(DataPointSchema).optional(),
  daily: z.array(DataPointSchema).optional(),
  alerts: z.array(AlertSchema).optional(),
});

export type WeatherSchema = z.infer<typeof weatherSchema>;
