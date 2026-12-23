import type { RequestHandler } from "express";

import { AppError } from "./error-handler.js";

const windowMs = 10 * 60 * 1000;
const limits = { ip: 30, email: 5, ipEmail: 3 } as const;
const attempts = new Map<string, number[]>();
const resetSubmissions = new Map<string, number[]>();
let lastPrunedAt = 0;

function pruneExpired(now: number): void {
  if (now - lastPrunedAt < 60_000) return;
  lastPrunedAt = now;
  for (const [key, timestamps] of attempts) {
    if (!timestamps.some((timestamp) => timestamp > now - windowMs)) attempts.delete(key);
  }
  for (const [key, timestamps] of resetSubmissions) {
    if (!timestamps.some((timestamp) => timestamp > now - windowMs)) resetSubmissions.delete(key);
  }
}

function getClientIp(request: Parameters<RequestHandler>[0]): string {
  const address = request.socket.remoteAddress ?? "unknown";
  return address.startsWith("::ffff:") ? address.slice("::ffff:".length) : address;
}

function activeSubmissions(key: string, now: number): number[] {
  const values = (resetSubmissions.get(key) ?? []).filter((timestamp) => timestamp > now - windowMs);
  if (values.length === 0) resetSubmissions.delete(key);
  else resetSubmissions.set(key, values);
  return values;
}

function getEmail(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const email = value.trim().toLowerCase();
  return email.length > 0 && email.length <= 320 ? email : undefined;
}

function active(key: string, now: number): number[] {
  const values = (attempts.get(key) ?? []).filter((timestamp) => timestamp > now - windowMs);
  if (values.length === 0) attempts.delete(key);
  else attempts.set(key, values);
  return values;
}

export const passwordResetRateLimit: RequestHandler = (request, response, next) => {
  const now = Date.now();
  pruneExpired(now);
  const ip = getClientIp(request);
  const email = getEmail(request.body?.email);
  const checks: Array<{ key: string; limit: number }> = [{ key: `ip:${ip}`, limit: limits.ip }];

  if (email) {
    checks.push(
      { key: `email:${email}`, limit: limits.email },
      { key: `ip-email:${ip}:${email}`, limit: limits.ipEmail },
    );
  }

  const blocked = checks.find(({ key, limit }) => active(key, now).length >= limit);
  if (blocked) {
    const oldest = active(blocked.key, now)[0] ?? now;
    response.setHeader("Retry-After", String(Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))));
    next(new AppError(429, "PASSWORD_RESET_RATE_LIMITED", "Too many password reset requests"));
    return;
  }

  for (const { key } of checks) {
    const values = active(key, now);
    if (!attempts.has(key) && attempts.size >= 10_000) continue;
    attempts.set(key, [...values, now]);
  }

  next();
};

export const passwordResetSubmitRateLimit: RequestHandler = (request, response, next) => {
  const now = Date.now();
  pruneExpired(now);
  const key = `reset:${getClientIp(request)}`;
  const values = activeSubmissions(key, now);
  const limit = 20;

  if (values.length >= limit) {
    const oldest = values[0] ?? now;
    response.setHeader("Retry-After", String(Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))));
    next(new AppError(429, "PASSWORD_RESET_RATE_LIMITED", "Too many password reset attempts"));
    return;
  }

  if (!resetSubmissions.has(key) && resetSubmissions.size >= 10_000) {
    next();
    return;
  }

  resetSubmissions.set(key, [...values, now]);
  next();
};
