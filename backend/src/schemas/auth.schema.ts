import { z } from "zod";

const birthDaySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "birthDay must use YYYY-MM-DD format")
  .nullable()
  .optional();

export const registerSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().toLowerCase(),
  birthDay: birthDaySchema,
  password: z.string().min(12).max(128),
});

export const signInSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1).max(128),
});

export const userParamsSchema = z.object({ id: z.string().uuid() });

export type RegisterInput = z.infer<typeof registerSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
