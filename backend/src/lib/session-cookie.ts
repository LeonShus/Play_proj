import { parseCookie, stringifySetCookie } from "cookie";
import type { Response } from "express";

import { env } from "./env.js";

const maxAge = env.SESSION_TTL_DAYS * 24 * 60 * 60;

export function getSessionToken(cookieHeader: string | undefined): string | undefined {
  // Cookie разбирается только на сервере; JavaScript браузера его не видит.
  if (!cookieHeader) {
    return undefined;
  }
  return parseCookie(cookieHeader)[env.SESSION_COOKIE_NAME];
}

export function setSessionCookie(response: Response, token: string): void {
  // httpOnly и sameSite снижают риск чтения/отправки токена сторонним кодом.
  response.append(
    "Set-Cookie",
    stringifySetCookie({
      name: env.SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge,
    }),
  );
}

export function clearSessionCookie(response: Response): void {
  // Удаление cookie синхронизируем с отзывом сессии в базе.
  response.append(
    "Set-Cookie",
    stringifySetCookie({
      name: env.SESSION_COOKIE_NAME,
      value: "",
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    }),
  );
}
