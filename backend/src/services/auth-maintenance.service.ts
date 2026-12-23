import { prisma } from "../lib/prisma.js";

export async function cleanupAuthData(): Promise<void> {
  const now = new Date();
  await Promise.all([
    prisma.session.deleteMany({
      where: {
        OR: [{ expiresAt: { lte: now } }, { revokedAt: { not: null } }],
      },
    }),
    prisma.passwordResetToken.deleteMany({
      where: {
        OR: [{ expiresAt: { lte: now } }, { usedAt: { not: null } }],
      },
    }),
  ]);
}

