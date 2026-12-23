import { createHash, randomBytes } from "node:crypto";

import { prisma } from "../lib/prisma.js";
import { AppError } from "../middleware/error-handler.js";
import type { ForgotPasswordInput, ResetPasswordInput } from "../schemas/auth.schema.js";
import { emailProvider } from "./email.service.js";
import { hashPassword } from "./password.service.js";

const resetTokenTtlMs = 30 * 60 * 1000;

export class PasswordResetDeliveryError extends Error {
  constructor() {
    super("Password reset email could not be delivered");
    this.name = "PasswordResetDeliveryError";
  }
}

function hashResetToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function requestPasswordReset(input: ForgotPasswordInput): Promise<void> {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) return;

  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashResetToken(token);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + resetTokenTtlMs);

  await prisma.$transaction(async (transaction) => {
    await transaction.passwordResetToken.updateMany({
      where: { userId: user.id, usedAt: null },
      data: { usedAt: now },
    });
    await transaction.passwordResetToken.create({
      data: { userId: user.id, tokenHash, expiresAt },
    });
  });

  try {
    await emailProvider.sendPasswordResetEmail({ to: user.email, token });
  } catch {
    await prisma.passwordResetToken.updateMany({
      where: { tokenHash, usedAt: null },
      data: { usedAt: new Date() },
    });
    throw new PasswordResetDeliveryError();
  }
}

export async function resetPassword(input: ResetPasswordInput): Promise<void> {
  const tokenHash = hashResetToken(input.token);
  const existingToken = await prisma.passwordResetToken.findUnique({ where: { tokenHash } });
  const now = new Date();

  if (!existingToken || existingToken.usedAt || existingToken.expiresAt <= now) {
    throw new AppError(400, "INVALID_RESET_TOKEN", "The password reset link is invalid or expired");
  }

  const password = await hashPassword(input.password);

  await prisma.$transaction(async (transaction) => {
    const resetToken = await transaction.passwordResetToken.findUnique({ where: { tokenHash } });

    if (!resetToken || resetToken.usedAt || resetToken.expiresAt <= now) {
      throw new AppError(400, "INVALID_RESET_TOKEN", "The password reset link is invalid or expired");
    }

    const claimed = await transaction.passwordResetToken.updateMany({
      where: { id: resetToken.id, usedAt: null },
      data: { usedAt: now },
    });

    if (claimed.count !== 1) {
      throw new AppError(400, "INVALID_RESET_TOKEN", "The password reset link is invalid or expired");
    }

    await transaction.user.update({ where: { id: resetToken.userId }, data: { password } });
    await transaction.session.updateMany({
      where: { userId: resetToken.userId, revokedAt: null },
      data: { revokedAt: now },
    });
  });
}
