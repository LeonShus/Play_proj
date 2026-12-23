import type { User } from "../generated/prisma/client.js";
import { calculateAge } from "../lib/birth-day.js";
import type { PublicUser } from "../schemas/user.schema.js";

type SerializableUser = Pick<User, "id" | "name" | "email" | "birthDay" | "createdAt">;

export function serializeUser(user: SerializableUser): PublicUser {
  // Публичный ответ намеренно исключает поле password и внутренние детали сессий.
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    birthDay: user.birthDay?.toISOString().slice(0, 10) ?? null,
    age: calculateAge(user.birthDay),
    createdAt: user.createdAt.toISOString(),
  };
}
