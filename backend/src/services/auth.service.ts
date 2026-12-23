import { Prisma } from "../generated/prisma/client.js";

import { prisma } from "../lib/prisma.js";
import { AppError } from "../middleware/error-handler.js";
import { serializeUser } from "../serializers/user.serializer.js";
import type { RegisterInput, SignInInput } from "../schemas/auth.schema.js";
import { hashPassword, verifyPassword } from "./password.service.js";
import { createSession } from "./session.service.js";
import type { Request } from "express";

const dummyPasswordHashPromise = hashPassword("dummy-password-for-timing-normalization");

export async function registerUser(input: RegisterInput, request: Request) {
  // В базу попадает только Argon2id-хэш, исходный пароль не сохраняется.
  const password = await hashPassword(input.password);
  try {
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        password,
      },
    });
    const sessionToken = await createSession(user.id, request);
    return { user: serializeUser(user), sessionToken };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new AppError(409, "EMAIL_ALREADY_EXISTS", "A user with this email already exists");
    }
    throw error;
  }
}

export async function signInUser(input: SignInInput, request: Request) {
  // Сначала находим пользователя по нормализованному email.
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  const passwordHash = user?.password ?? (await dummyPasswordHashPromise);
  if (!(await verifyPassword(passwordHash, input.password)) || !user) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Email or password is incorrect");
  }

  // Успешный вход создаёт новую серверную сессию и публичный ответ пользователя.
  return {
    user: serializeUser(user),
    sessionToken: await createSession(user.id, request),
  };
}
