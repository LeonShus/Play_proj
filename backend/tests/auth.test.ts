import request from "supertest";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { createApp } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";
import { emailProvider } from "../src/services/email.service.js";

const app = createApp();
const email = `auth-${Date.now()}@example.com`;
let userId: string | undefined;
const sessionAgent = request.agent(app);
const sendResetEmail = vi.spyOn(emailProvider, "sendPasswordResetEmail");

beforeAll(() => {
  sendResetEmail.mockResolvedValue(undefined);
});

describe("authentication endpoints", () => {
  it("registers a user and returns a session cookie", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "Ada Lovelace",
      email,
      password: "correct horse battery staple",
      passwordConfirmation: "correct horse battery staple",
    });

    expect(response.status).toBe(201);
    expect(response.body.user).toMatchObject({ name: "Ada Lovelace", email });
    expect(response.body.user).not.toHaveProperty("password");
    expect(response.headers["set-cookie"]).toHaveLength(1);
    userId = response.body.user.id as string;
  });

  it("returns the current user with the session cookie", async () => {
    await sessionAgent.post("/api/auth/sign-in").send({ email, password: "correct horse battery staple" });
    const response = await sessionAgent.get("/api/auth/me");

    expect(response.status).toBe(200);
    expect(response.body.user.id).toBe(userId);
  });

  it("rejects invalid credentials", async () => {
    const response = await request(app).post("/api/auth/sign-in").send({ email, password: "wrong password" });

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("INVALID_CREDENTIALS");
  });

  it("resets the password with a one-time email token and revokes sessions", async () => {
    const requestReset = await request(app).post("/api/auth/forgot-password").send({ email });

    expect(requestReset.status).toBe(202);
    expect(sendResetEmail).toHaveBeenCalledWith({
      to: email,
      token: expect.any(String),
    });

    const token = sendResetEmail.mock.calls.at(-1)?.[0].token;
    expect(token).toEqual(expect.any(String));

    const reset = await request(app).post("/api/auth/reset-password").send({
      token,
      password: "a brand new secure password",
      passwordConfirmation: "a brand new secure password",
    });

    expect(reset.status).toBe(200);

    const oldPassword = await request(app).post("/api/auth/sign-in").send({
      email,
      password: "correct horse battery staple",
    });
    expect(oldPassword.status).toBe(401);

    const newPassword = await request(app).post("/api/auth/sign-in").send({
      email,
      password: "a brand new secure password",
    });
    expect(newPassword.status).toBe(200);

    const revokedSession = await sessionAgent.get("/api/auth/me");
    expect(revokedSession.status).toBe(401);

    const reusedToken = await request(app).post("/api/auth/reset-password").send({
      token,
      password: "another secure password",
      passwordConfirmation: "another secure password",
    });
    expect(reusedToken.status).toBe(400);
    expect(reusedToken.body.error.code).toBe("INVALID_RESET_TOKEN");
  });

  it("keeps password reset responses generic when email delivery fails", async () => {
    sendResetEmail.mockRejectedValueOnce(new Error("SMTP unavailable"));

    const response = await request(app).post("/api/auth/forgot-password").send({ email });

    expect(response.status).toBe(202);
    expect(response.body.message).toContain("If an account exists");
  });

  it("rejects an invalid reset token before hashing a new password", async () => {
    const response = await request(app).post("/api/auth/reset-password").send({
      token: "x".repeat(32),
      password: "a brand new secure password",
      passwordConfirmation: "a brand new secure password",
    });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("INVALID_RESET_TOKEN");
  });

  it("requires authentication for user lookup", async () => {
    const response = await request(app).get(`/api/users/${userId}`);
    expect(response.status).toBe(401);
  });

  it("lists users for the home page", async () => {
    const unauthenticated = await request(app).get("/api/users");
    expect(unauthenticated.status).toBe(401);

    const agent = request.agent(app);
    await agent.post("/api/auth/sign-in").send({
      email,
      password: "a brand new secure password",
    });
    const response = await agent.get("/api/users");

    expect(response.status).toBe(200);
    expect(response.body.users).toEqual(
      expect.arrayContaining([expect.objectContaining({ id: userId, name: "Ada Lovelace" })]),
    );
  });
});

afterAll(async () => {
  if (userId) {
    await prisma.session.deleteMany({ where: { userId } });
    await prisma.user.delete({ where: { id: userId } });
  }
  await prisma.$disconnect();
});
