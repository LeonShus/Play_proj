import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";

import { createApp } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";

const app = createApp();
const email = `auth-${Date.now()}@example.com`;
let userId: string | undefined;

describe("authentication endpoints", () => {
  it("registers a user and returns a session cookie", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "Ada Lovelace",
      email,
      birthDay: "1815-12-10",
      password: "correct horse battery staple",
    });

    expect(response.status).toBe(201);
    expect(response.body.user).toMatchObject({ name: "Ada Lovelace", email, birthDay: "1815-12-10" });
    expect(response.body.user).not.toHaveProperty("password");
    expect(response.headers["set-cookie"]).toHaveLength(1);
    userId = response.body.user.id as string;
  });

  it("returns the current user with the session cookie", async () => {
    const agent = request.agent(app);
    await agent.post("/api/auth/sign-in").send({ email, password: "correct horse battery staple" });
    const response = await agent.get("/api/auth/me");

    expect(response.status).toBe(200);
    expect(response.body.user.id).toBe(userId);
  });

  it("rejects invalid credentials", async () => {
    const response = await request(app).post("/api/auth/sign-in").send({ email, password: "wrong password" });

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("INVALID_CREDENTIALS");
  });

  it("requires authentication for user lookup", async () => {
    const response = await request(app).get(`/api/users/${userId}`);
    expect(response.status).toBe(401);
  });

  it("lists users for the home page", async () => {
    const response = await request(app).get("/api/users");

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
