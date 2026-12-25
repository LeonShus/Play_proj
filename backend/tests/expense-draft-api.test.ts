import request from "supertest";
import { afterAll, describe, expect, it, vi } from "vitest";
import { randomUUID } from "node:crypto";

import { createApp } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";
import type { ReceiptRecognitionProvider } from "../src/modules/shopping-tracker/providers/receipt-recognition.provider.js";

const pngFixture = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  "base64",
);
const createdUserIds: string[] = [];

async function createSession(app: ReturnType<typeof createApp>) {
  const agent = request.agent(app);
  const email = `draft-${randomUUID()}@example.com`;
  const response = await agent.post("/api/auth/register").send({
    name: "Draft Test User",
    email,
    password: "correct horse battery staple",
    passwordConfirmation: "correct horse battery staple",
  });
  expect(response.status).toBe(201);
  createdUserIds.push(response.body.user.id as string);
  return { agent, userId: response.body.user.id as string };
}

async function parseDraft(agent: request.SuperAgentTest) {
  const response = await agent
    .post("/api/shopping-tracker/expense-drafts/parse")
    .attach("file", pngFixture, { filename: "receipt.png", contentType: "image/png" });
  expect(response.status).toBe(201);
  return response.body.draft as {
    id: string;
    status: string;
    payload: { amount: string; categoryCode: string; items: Array<{ source: string }> };
  };
}

describe("expense draft API", () => {
  it("parses one image into an owner-scoped draft", async () => {
    const app = createApp();
    const { agent, userId } = await createSession(app);
    const draft = await parseDraft(agent);

    expect(draft.status).toBe("awaiting_confirmation");
    expect(draft.payload.amount).toBe("304.08");
    expect(draft.payload.categoryCode).toBe("other");
    expect(draft.payload.items[0]?.source).toBe("recognized");

    const stored = await prisma.expenseDraft.findUniqueOrThrow({ where: { id: draft.id } });
    expect(stored.userId).toBe(userId);
    expect(stored.payload).not.toHaveProperty("image");
  });

  it("rejects unauthenticated and invalid uploads before recognition", async () => {
    const provider: ReceiptRecognitionProvider = { recognize: vi.fn() };
    const app = createApp({ receiptRecognitionProvider: provider });
    const unauthenticated = await request(app)
      .post("/api/shopping-tracker/expense-drafts/parse")
      .attach("file", pngFixture, { filename: "receipt.png", contentType: "image/png" });
    expect(unauthenticated.status).toBe(401);
    expect(provider.recognize).not.toHaveBeenCalled();

    const { agent } = await createSession(app);
    const missingFile = await agent.post("/api/shopping-tracker/expense-drafts/parse");
    expect(missingFile.status).toBe(400);

    const malformed = await agent
      .post("/api/shopping-tracker/expense-drafts/parse")
      .attach("file", Buffer.from("not an image"), { filename: "receipt.jpg", contentType: "image/jpeg" });
    expect(malformed.status).toBe(422);
    expect(provider.recognize).not.toHaveBeenCalled();

    const unsupported = await agent
      .post("/api/shopping-tracker/expense-drafts/parse")
      .attach("file", Buffer.from("GIF89a"), { filename: "receipt.gif", contentType: "image/gif" });
    expect(unsupported.status).toBe(422);
    expect(provider.recognize).not.toHaveBeenCalled();

    const oversized = await agent
      .post("/api/shopping-tracker/expense-drafts/parse")
      .attach("file", Buffer.alloc(10 * 1024 * 1024 + 1), { filename: "receipt.png", contentType: "image/png" });
    expect(oversized.status).toBe(413);
    expect(provider.recognize).not.toHaveBeenCalled();

    const multiple = await agent
      .post("/api/shopping-tracker/expense-drafts/parse")
      .attach("file", pngFixture, { filename: "one.png", contentType: "image/png" })
      .attach("file", pngFixture, { filename: "two.png", contentType: "image/png" });
    expect(multiple.status).toBe(400);
  });

  it("stores a failed draft and hides provider errors", async () => {
    const provider: ReceiptRecognitionProvider = {
      recognize: vi.fn().mockRejectedValue(new Error("provider secret details")),
    };
    const app = createApp({ receiptRecognitionProvider: provider });
    const { agent, userId } = await createSession(app);

    const response = await agent
      .post("/api/shopping-tracker/expense-drafts/parse")
      .attach("file", pngFixture, { filename: "receipt.png", contentType: "image/png" });

    expect(response.status).toBe(502);
    expect(response.body.error).toEqual({
      code: "RECOGNITION_FAILED",
      message: "Receipt recognition failed",
    });
    const failed = await prisma.expenseDraft.findFirstOrThrow({ where: { userId } });
    expect(failed.status).toBe("FAILED");
    expect(failed.payload).toBeNull();
    expect(JSON.stringify(response.body)).not.toContain("provider secret details");
  });

  it("rejects invalid provider output and keeps the failed draft inspectable", async () => {
    const provider: ReceiptRecognitionProvider = {
      recognize: vi.fn().mockResolvedValue({ payload: {}, warnings: [] }),
    };
    const app = createApp({ receiptRecognitionProvider: provider });
    const { agent, userId } = await createSession(app);

    const response = await agent
      .post("/api/shopping-tracker/expense-drafts/parse")
      .attach("file", pngFixture, { filename: "receipt.png", contentType: "image/png" });

    expect(response.status).toBe(422);
    expect(response.body.error.code).toBe("INVALID_RECOGNITION_RESULT");
    expect((await prisma.expenseDraft.findFirstOrThrow({ where: { userId } })).status).toBe("FAILED");
  });

  it("enforces ownership and allows a full payload replacement", async () => {
    const app = createApp();
    const first = await createSession(app);
    const second = await createSession(app);
    const draft = await parseDraft(first.agent);

    const foreign = await second.agent.get(`/api/shopping-tracker/expense-drafts/${draft.id}`);
    expect(foreign.status).toBe(404);

    const updated = await first.agent.patch(`/api/shopping-tracker/expense-drafts/${draft.id}`).send({
      spentAt: "2026-12-24",
      merchantName: "Исправленный магазин",
      description: "Проверено пользователем",
      currency: "RUB",
      amount: "100.00",
      categoryCode: "other",
      items: [
        {
          originalName: "Новая позиция",
          normalizedName: "Новая позиция",
          categoryCode: "other",
          quantity: "2",
          unit: "pcs",
          unitPrice: "50.00",
          amount: "100.00",
        },
      ],
    });

    expect(updated.status).toBe(200);
    expect(updated.body.draft.payload.items).toHaveLength(1);
    expect(updated.body.draft.payload.items[0].source).toBe("corrected");

    const invalidCategory = await first.agent.patch(`/api/shopping-tracker/expense-drafts/${draft.id}`).send({
      spentAt: "2026-12-24",
      merchantName: "Исправленный магазин",
      description: "Проверено пользователем",
      currency: "RUB",
      amount: "100.00",
      categoryCode: "missing-category",
      items: [
        {
          originalName: "Новая позиция",
          normalizedName: "Новая позиция",
          categoryCode: "other",
          quantity: "2",
          unit: "pcs",
          unitPrice: "50.00",
          amount: "100.00",
        },
      ],
    });
    expect(invalidCategory.status).toBe(422);
    expect(invalidCategory.body.error.code).toBe("CATEGORY_NOT_FOUND");

    const invalidDate = await first.agent.patch(`/api/shopping-tracker/expense-drafts/${draft.id}`).send({
      spentAt: "2026-02-29",
      merchantName: null,
      description: null,
      currency: "RUB",
      amount: "100.00",
      categoryCode: "other",
      items: [],
    });
    expect(invalidDate.status).toBe(400);

    const oversizedAmount = await first.agent.patch(`/api/shopping-tracker/expense-drafts/${draft.id}`).send({
      spentAt: "2026-12-24",
      merchantName: null,
      description: null,
      currency: "RUB",
      amount: "10000000000.00",
      categoryCode: "other",
      items: [],
    });
    expect(oversizedAmount.status).toBe(400);
  });

  it("confirms a draft transactionally and returns the same expense on retry", async () => {
    const app = createApp();
    const { agent, userId } = await createSession(app);
    const draft = await parseDraft(agent);

    const first = await agent.post(`/api/shopping-tracker/expense-drafts/${draft.id}/confirm`);
    expect(first.status).toBe(201);
    expect(first.body.expense.amount).toBe("304.08");
    expect(first.body.expense.items).toHaveLength(1);

    const second = await agent.post(`/api/shopping-tracker/expense-drafts/${draft.id}/confirm`);
    expect(second.status).toBe(200);
    expect(second.body.expense.id).toBe(first.body.expense.id);
    expect(await prisma.expense.count({ where: { userId } })).toBe(1);
  });

  it("rejects confirmation of an expired draft", async () => {
    const app = createApp();
    const { agent } = await createSession(app);
    const draft = await parseDraft(agent);

    await prisma.expenseDraft.update({
      where: { id: draft.id },
      data: { expiresAt: new Date("2020-01-01T00:00:00.000Z") },
    });

    const response = await agent.post(`/api/shopping-tracker/expense-drafts/${draft.id}/confirm`);
    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe("DRAFT_EXPIRED");
  });

  it("creates one expense when confirmation requests race", async () => {
    const app = createApp();
    const { agent, userId } = await createSession(app);
    const draft = await parseDraft(agent);

    const [first, second] = await Promise.all([
      agent.post(`/api/shopping-tracker/expense-drafts/${draft.id}/confirm`),
      agent.post(`/api/shopping-tracker/expense-drafts/${draft.id}/confirm`),
    ]);

    expect([first.status, second.status].sort()).toEqual([200, 201]);
    expect(first.body.expense.id).toBe(second.body.expense.id);
    expect(await prisma.expense.count({ where: { userId } })).toBe(1);
  });

  it("rolls back confirmation when the final payload is invalid", async () => {
    const app = createApp();
    const { agent, userId } = await createSession(app);
    const draft = await parseDraft(agent);

    await prisma.expenseDraft.update({
      where: { id: draft.id },
      data: {
        payload: {
          spentAt: "2026-12-23",
          merchantName: null,
          description: null,
          currency: "RUB",
          amount: "304.08",
          categoryCode: "missing-category",
          items: [],
        },
      },
    });

    const response = await agent.post(`/api/shopping-tracker/expense-drafts/${draft.id}/confirm`);
    expect(response.status).toBe(422);
    expect(response.body.error.code).toBe("CATEGORY_NOT_FOUND");
    expect(await prisma.expense.count({ where: { userId } })).toBe(0);
    expect((await prisma.expenseDraft.findUniqueOrThrow({ where: { id: draft.id } })).status).toBe("AWAITING_CONFIRMATION");
  });
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { id: { in: createdUserIds } } });
  await prisma.$disconnect();
});
