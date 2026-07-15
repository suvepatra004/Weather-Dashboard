import { z } from "zod";

const WeatherConditionSchema = z.object({
  id: z.number(),
  main: z.string(),
  description: z.string(),
  icon: z.string(),
});

const DataPointSchema = z.object({
  dt: z.number(),
  sunrise: z.number(),
  sunset: z.number(),

  temp: z.number(),
  feels_like: z.number(),

  pressure: z.number(),
  humidity: z.number(),
  dew_point: z.number(),
  uvi: z.number(),

  clouds: z.number(),
  visibility: z.number(),

  wind_speed: z.number(),
  wind_deg: z.number(),
  wind_gust: z.number().optional(),

  weather: z.array(WeatherConditionSchema),

  rain: z
    .object({
      "1h": z.number(),
    })
    .optional(),

  snow: z
    .object({
      "1h": z.number(),
    })
    .optional(),
});

export const weatherSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),

  data: z.array(DataPointSchema),
});

export type WeatherSchema = z.infer<typeof weatherSchema>;
