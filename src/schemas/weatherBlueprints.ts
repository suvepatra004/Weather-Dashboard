import { z } from "zod";

// Shared weather conditions object (e.g., id, main, description, icon)
export const WeatherConditionSchema = z.object({
  id: z.number(),
  main: z.string(),
  description: z.string(),
  icon: z.string(),
});

// Wind object including speed, direction, and optional gusts
export const WindSchema = z.object({
  speed: z.number(),
  deg: z.number(),
  gust: z.number().optional(),
});

// Precipitation metrics (only appears if rain/snow is actively falling)
export const PrecipitationVolumeSchema = z.object({
  "1h": z.number().optional(),
});
