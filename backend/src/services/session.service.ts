import { createHash, randomBytes } from "node:crypto";

import type { Request } from "express";

import { prisma } from "../lib/prisma.js";
import { env } from "../lib/env.js";

const sessionTouchIntervalMs = 5 * 60 * 1000;

const sessionTtlMs = env.SESSION_TTL_DAYS * 24 * 60 * 60 * 1000;

// В базе хранится SHA-256 токена, а не значение из cookie.
function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function createSessionToken(): string {
  return randomBytes(32).toString("base64url");
}

export async function createSession(userId: string, request?: Request) {
  // Один вход создаёт отдельную сессию для конкретного устройства.
  const token = createSessionToken();
  await prisma.session.create({
    data: {
      userId,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + sessionTtlMs),
      userAgent: request?.get("user-agent") ?? null,
      ipAddress: request?.ip ?? null,
    },
  });
  return token;
}

export async function getSessionByToken(token: string) {
  // Сессия действительна только до истечения срока и отзыва.
  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          birthDay: true,
          createdAt: true,
          updatedAt: true,
          password: false,
        },
      },
    },
  });

  if (!session || session.revokedAt || session.expiresAt <= new Date()) {
    return null;
  }

  if (!session.lastUsedAt || session.lastUsedAt.getTime() <= Date.now() - sessionTouchIntervalMs) {
    await prisma.session.update({
      where: { id: session.id },
      data: { lastUsedAt: new Date() },
    });
  }

  return session;
}

export async function revokeSession(token: string): Promise<void> {
  // Отзыв сохраняется в БД, поэтому старый cookie-токен больше не работает.
  await prisma.session.updateMany({
    where: { tokenHash: hashToken(token), revokedAt: null },
    data: { revokedAt: new Date() },
  });
}
