import type { RequestHandler } from "express";

import { clearSessionCookie, getSessionToken } from "../lib/session-cookie.js";
import { AppError } from "./error-handler.js";
import { getSessionByToken } from "../services/session.service.js";
import { serializeUser } from "../serializers/user.serializer.js";

export const requireAuth: RequestHandler = async (request, response, next) => {
  try {
    // Извлекаем непрозрачный токен из httpOnly cookie и проверяем его в БД.
    const token = getSessionToken(request.headers.cookie);
    if (!token) {
      throw new AppError(401, "UNAUTHENTICATED", "Authentication is required");
    }

    const session = await getSessionByToken(token);
    if (!session) {
      clearSessionCookie(response);
      throw new AppError(401, "UNAUTHENTICATED", "Session is invalid or expired");
    }

    request.auth = {
      sessionId: session.id,
      user: serializeUser(session.user),
    };
    next();
  } catch (error) {
    next(error);
  }
};
