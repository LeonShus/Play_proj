import type { RequestHandler } from "express";

import { clearSessionCookie, getSessionToken, setSessionCookie } from "../lib/session-cookie.js";
import { prisma } from "../lib/prisma.js";
import { registerUser, signInUser } from "../services/auth.service.js";
import {
  PasswordResetDeliveryError,
  requestPasswordReset,
  resetPassword,
} from "../services/password-reset.service.js";
import { revokeSession } from "../services/session.service.js";
import { serializeUser } from "../serializers/user.serializer.js";
import type { UsersQuery } from "../schemas/user.schema.js";

// Регистрация создаёт пользователя и устанавливает новую cookie-сессию.
export const register: RequestHandler = async (request, response) => {
  const result = await registerUser(request.body, request);
  setSessionCookie(response, result.sessionToken);
  response.status(201).json({ user: result.user });
};

// Вход проверяет пароль и создаёт отдельную сессию для устройства.
export const signIn: RequestHandler = async (request, response) => {
  const result = await signInUser(request.body, request);
  setSessionCookie(response, result.sessionToken);
  response.json({ user: result.user });
};

export const forgotPassword: RequestHandler = async (request, response) => {
  try {
    await requestPasswordReset(request.body);
  } catch (error) {
    if (!(error instanceof PasswordResetDeliveryError)) throw error;
    console.error("Password reset email delivery failed", {
      requestId: response.getHeader("x-request-id"),
    });
  }
  response.status(202).json({
    message: "If an account exists for this email, we sent password reset instructions",
  });
};

export const resetPasswordHandler: RequestHandler = async (request, response) => {
  await resetPassword(request.body);
  response.json({ message: "Password reset successfully" });
};

// Выход отзывает текущую сессию, если cookie присутствует.
export const signOut: RequestHandler = async (request, response) => {
  const token = getSessionToken(request.headers.cookie);
  if (token) {
    await revokeSession(token);
  }
  clearSessionCookie(response);
  response.status(204).send();
};

// Защищённый endpoint возвращает пользователя, загруженного middleware.
export const me: RequestHandler = (request, response) => {
  response.json({ user: request.auth!.user });
};

// Получение одного пользователя используется для адресного просмотра.
export const getUser: RequestHandler = async (request, response) => {
  const id = request.params.id;
  if (typeof id !== "string") {
    response.status(400).json({ code: "VALIDATION_ERROR", message: "Invalid user id" });
    return;
  }
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    response.status(404).json({ code: "USER_NOT_FOUND", message: "User was not found" });
    return;
  }
  response.json({ user: serializeUser(user) });
};

// Список нужен главной странице MVP и сортируется по времени создания.
export const listUsers: RequestHandler = async (request, response) => {
  const { limit } = request.query as unknown as UsersQuery;
  const users = await prisma.user.findMany({
    take: limit,
    orderBy: { createdAt: "asc" },
  });
  response.json({ users: users.map(serializeUser) });
};
