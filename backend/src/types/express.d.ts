import type { PublicUser } from "../schemas/user.schema.js";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        sessionId: string;
        user: PublicUser;
      };
    }
  }
}

export {};
