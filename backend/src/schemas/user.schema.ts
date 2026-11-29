import { z } from "zod";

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
