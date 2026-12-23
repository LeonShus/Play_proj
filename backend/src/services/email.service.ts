import nodemailer from "nodemailer";

import { env } from "../lib/env.js";

export type PasswordResetEmail = { to: string; token: string };

export interface EmailProvider {
  sendPasswordResetEmail(input: PasswordResetEmail): Promise<void>;
}

class SmtpEmailProvider implements EmailProvider {
  private readonly transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    ...(env.SMTP_USER && env.SMTP_PASSWORD
      ? { auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } }
      : {}),
  });

  async sendPasswordResetEmail({ to, token }: PasswordResetEmail): Promise<void> {
    const resetUrl = `${env.FRONTEND_URL}/reset-password?token=${encodeURIComponent(token)}`;

    await this.transporter.sendMail({
      from: env.EMAIL_FROM,
      to,
      subject: "Восстановление пароля",
      text: [
        "Мы получили запрос на восстановление пароля.",
        "",
        `Откройте ссылку в течение 30 минут: ${resetUrl}`,
        "",
        "Если вы не запрашивали восстановление, просто проигнорируйте это письмо.",
      ].join("\n"),
      html: `<p>Мы получили запрос на восстановление пароля.</p><p><a href="${resetUrl}">Восстановить пароль</a></p><p>Ссылка действует 30 минут и может быть использована только один раз.</p><p>Если вы не запрашивали восстановление, просто проигнорируйте это письмо.</p>`,
    });
  }
}

function createEmailProvider(): EmailProvider {
  switch (env.EMAIL_PROVIDER) {
    case "smtp":
      return new SmtpEmailProvider();
    default:
      throw new Error(`Unsupported email provider: ${env.EMAIL_PROVIDER}`);
  }
}

export const emailProvider = createEmailProvider();
