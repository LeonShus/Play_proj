import { Router } from "express";

import {
  forgotPassword,
  getUser,
  listUsers,
  me,
  register,
  resetPasswordHandler,
  signIn,
  signOut,
} from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { loginRateLimit } from "../middleware/login-rate-limit.js";
import {
  passwordResetRateLimit,
  passwordResetSubmitRateLimit,
} from "../middleware/password-reset-rate-limit.js";
import { validate } from "../middleware/validate.js";
import {
  forgotPasswordSchema,
  registerSchema,
  resetPasswordSchema,
  signInSchema,
  userParamsSchema,
} from "../schemas/auth.schema.js";
import { usersQuerySchema } from "../schemas/user.schema.js";

export const authRouter = Router();

authRouter.post("/register", validate("body", registerSchema), register);
authRouter.post("/sign-in", loginRateLimit, validate("body", signInSchema), signIn);
authRouter.post(
  "/forgot-password",
  passwordResetRateLimit,
  validate("body", forgotPasswordSchema),
  forgotPassword,
);
authRouter.post(
  "/reset-password",
  passwordResetSubmitRateLimit,
  validate("body", resetPasswordSchema),
  resetPasswordHandler,
);
authRouter.post("/sign-out", signOut);
authRouter.get("/me", requireAuth, me);

export const usersRouter = Router();
usersRouter.get("/", requireAuth, validate("query", usersQuerySchema), listUsers);
usersRouter.get("/:id", requireAuth, validate("params", userParamsSchema), getUser);
