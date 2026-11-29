import { z } from "zod";

export const healthResponseSchema = z
  .object({
    status: z.literal("ok"),
    service: z.literal("backend"),
  })
  .meta({ id: "HealthResponse" });

export const readyResponseSchema = z
  .object({
    status: z.literal("ok"),
    database: z.literal("up"),
  })
  .meta({ id: "ReadyResponse" });

export type HealthResponse = z.infer<typeof healthResponseSchema>;
export type ReadyResponse = z.infer<typeof readyResponseSchema>;
