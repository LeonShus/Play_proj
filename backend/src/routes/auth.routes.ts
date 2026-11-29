import { Router } from "express";

import { getUser, listUsers, me, register, signIn, signOut } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { registerSchema, signInSchema, userParamsSchema } from "../schemas/auth.schema.js";

export const authRouter = Router();

authRouter.post("/register", validate("body", registerSchema), register);
authRouter.post("/sign-in", validate("body", signInSchema), signIn);
authRouter.post("/sign-out", signOut);
authRouter.get("/me", requireAuth, me);

export const usersRouter = Router();
usersRouter.get("/", listUsers);
usersRouter.get("/:id", requireAuth, validate("params", userParamsSchema), getUser);
