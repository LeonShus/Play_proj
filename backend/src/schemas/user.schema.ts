import { z } from "zod";

export const usersQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(50),
});

export type UsersQuery = z.infer<typeof usersQuerySchema>;

export const publicUserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  birthDay: z.string().nullable(),
  age: z.number().int().nonnegative().nullable(),
  createdAt: z.string().datetime(),
});

export const userEnvelopeSchema = z.object({ user: publicUserSchema });
export const usersEnvelopeSchema = z.object({ users: z.array(publicUserSchema) });

export type PublicUser = z.infer<typeof publicUserSchema>;
