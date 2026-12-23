import dotenv from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";

dotenv.config({
  path: resolve(dirname(fileURLToPath(import.meta.url)), "../../../.env"),
});

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().min(1).default("127.0.0.1"),
  PORT: z.coerce.number().int().min(1).max(65_535).default(3000),
  DATABASE_URL: z.string().url(),
  CORS_ORIGIN: z.string().url().default("http://localhost:5173"),
  FRONTEND_URL: z.string().url().default("http://localhost:5173"),
  SESSION_COOKIE_NAME: z.string().min(1).default("session_token"),
  SESSION_TTL_DAYS: z.coerce.number().int().min(1).max(365).default(7),
  EMAIL_PROVIDER: z.enum(["smtp"]).default("smtp"),
  EMAIL_FROM: z.string().email().default("no-reply@localhost.com"),
  SMTP_HOST: z.string().min(1).default("127.0.0.1"),
  SMTP_PORT: z.coerce.number().int().min(1).max(65_535).default(1025),
  SMTP_SECURE: z.enum(["true", "false"]).default("false").transform((value) => value === "true"),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
});

export const env = envSchema.parse(process.env);

if (env.NODE_ENV === "production") {
  if (!env.CORS_ORIGIN.startsWith("https://") || !env.FRONTEND_URL.startsWith("https://")) {
    throw new Error("Production CORS_ORIGIN and FRONTEND_URL must use HTTPS");
  }
  if (!env.SMTP_SECURE || !env.SMTP_USER || !env.SMTP_PASSWORD) {
    throw new Error("Production SMTP requires secure transport and credentials");
  }
  if (env.EMAIL_FROM.endsWith("@localhost.com")) {
    throw new Error("Production EMAIL_FROM must use a real sender domain");
  }
}
