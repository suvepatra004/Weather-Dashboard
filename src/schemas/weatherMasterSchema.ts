import { z } from "zod";
// Import the shared blueprints from File 1
import {
  WeatherConditionSchema,
  WindSchema,
  PrecipitationVolumeSchema,
} from "./weatherBlueprints";

export const OneCallMasterSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),

  next: z.string().url().optional(),
  prev: z.string().url().optional(),

  // CURRENT TIMELINE DATASET
  current: z.object({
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
    wind: WindSchema, // Used here
    rain: PrecipitationVolumeSchema.optional(), // Used here
    snow: PrecipitationVolumeSchema.optional(), // Used here
    weather: z.array(WeatherConditionSchema), // Used here
  }),

  // HOURLY TIMELINE DATASET
  hourly: z.array(
    z.object({
      dt: z.number(),
      temp: z.number(),
      feels_like: z.number(),
      pressure: z.number(),
      humidity: z.number(),
      dew_point: z.number(),
      uvi: z.number(),
      clouds: z.number(),
      visibility: z.number(),
      wind: WindSchema,
      pop: z.number(),
      rain: PrecipitationVolumeSchema.optional(),
      snow: PrecipitationVolumeSchema.optional(),
      weather: z.array(WeatherConditionSchema),
    }),
  ),

  // DAILY TIMELINE DATASET
  daily: z.array(
    z.object({
      dt: z.number(),
      sunrise: z.number(),
      sunset: z.number(),
      summary: z.string(),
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
      wind: WindSchema,
      clouds: z.number(),
      uvi: z.number(),
      pop: z.number(),
      rain: z.number().optional(),
      snow: z.number().optional(),
      weather: z.array(WeatherConditionSchema),
    }),
  ),
});

// Export the derived TypeScript type
export type WeatherDashboardData = z.infer<typeof OneCallMasterSchema>;
