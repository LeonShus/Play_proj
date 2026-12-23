import type { RequestHandler } from "express";

import { AppError } from "./error-handler.js";

const windowMs = 10 * 60 * 1000;
const limits = {
  ip: 300,
  email: 60,
  ipEmail: 20,
} as const;

type Bucket = keyof typeof limits;

const failures = new Map<string, number[]>();
let lastPrunedAt = 0;

function pruneExpired(now: number): void {
  if (now - lastPrunedAt < 60_000) return;
  lastPrunedAt = now;
  for (const [key, timestamps] of failures) {
    if (!timestamps.some((timestamp) => timestamp > now - windowMs)) failures.delete(key);
  }
}

function clientIp(request: Parameters<RequestHandler>[0]): string {
  // Пока backend не стоит за reverse proxy, socket address нельзя подменить заголовком.
  const address = request.socket.remoteAddress ?? "unknown";
  return address.startsWith("::ffff:") ? address.slice("::ffff:".length) : address;
}

function normalizedEmail(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const email = value.trim().toLowerCase();
  return email.length > 0 && email.length <= 320 ? email : undefined;
}

function activeFailures(key: string, now: number): number[] {
  const active = (failures.get(key) ?? []).filter((timestamp) => timestamp > now - windowMs);
  if (active.length === 0) failures.delete(key);
  else failures.set(key, active);
  return active;
}

function retryAfterSeconds(key: string, now: number): number {
  const active = activeFailures(key, now);
  const oldest = active[0] ?? now;
  return Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
}

function isBlocked(key: string, bucket: Bucket, now: number): boolean {
  return activeFailures(key, now).length >= limits[bucket];
}

function recordFailure(key: string, now: number): void {
  const active = activeFailures(key, now);

  // Не позволяем атакующему заполнить память бесконечным числом уникальных ключей.
  if (!failures.has(key) && failures.size >= 10_000) return;
  failures.set(key, [...active, now]);
}

function clearCredentialFailures(email: string, ip: string): void {
  failures.delete(`email:${email}`);
  failures.delete(`ip-email:${ip}:${email}`);
}

export const loginRateLimit: RequestHandler = (request, response, next) => {
  const now = Date.now();
  pruneExpired(now);
  const ip = clientIp(request);
  const email = normalizedEmail(request.body?.email);
  const checks: Array<{ key: string; bucket: Bucket }> = [{ key: `ip:${ip}`, bucket: "ip" }];

  if (email) {
    checks.push(
      { key: `email:${email}`, bucket: "email" },
      { key: `ip-email:${ip}:${email}`, bucket: "ipEmail" },
    );
  }

  const blocked = checks.find(({ key, bucket }) => isBlocked(key, bucket, now));
  if (blocked) {
    response.setHeader("Retry-After", String(retryAfterSeconds(blocked.key, now)));
    next(new AppError(429, "LOGIN_RATE_LIMITED", "Too many failed login attempts"));
    return;
  }

  response.once("finish", () => {
    if (response.statusCode === 401) {
      for (const { key } of checks) recordFailure(key, Date.now());
    } else if (response.statusCode >= 200 && response.statusCode < 300 && email) {
      clearCredentialFailures(email, ip);
    }
  });

  next();
};

