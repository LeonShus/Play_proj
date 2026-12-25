import { afterAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";

import { prisma } from "../src/lib/prisma.js";
import { $Enums } from "../src/generated/prisma/client.js";

const createdUserIds: string[] = [];
const createdCategoryIds: string[] = [];

async function createTestUser() {
  const user = await prisma.user.create({
    data: {
      name: "Expense Test User",
      email: `expense-${randomUUID()}@example.com`,
      password: "test-password-hash",
    },
  });
  createdUserIds.push(user.id);
  return user;
}

async function getOtherCategory() {
  const category = await prisma.category.findUniqueOrThrow({ where: { code: "other" } });
  return category;
}

describe("expense data model", () => {
  it("stores an expense with optional items and exact decimal amounts", async () => {
    const user = await createTestUser();
    const category = await getOtherCategory();

    const expense = await prisma.expense.create({
      data: {
        userId: user.id,
        categoryId: category.id,
        amount: "304.08",
        currency: "RUB",
        spentAt: new Date("2026-12-23T00:00:00.000Z"),
        merchantName: "Тестовый магазин",
        source: $Enums.ExpenseSource.RECEIPT_PHOTO,
        items: {
          create: [
            {
              categoryId: category.id,
              originalName: "МОЛОКО ПРОСТ 3.2% 1Л",
              normalizedName: "Молоко",
              quantity: "1",
              unit: "pcs",
              unitPrice: "129.90",
              amount: "129.90",
              position: 0,
              source: $Enums.ExpenseItemSource.RECOGNIZED,
            },
            {
              categoryId: category.id,
              originalName: "БАНАНЫ 1.245 КГ",
              normalizedName: "Бананы",
              quantity: "1.245",
              unit: "kg",
              amount: "174.18",
              position: 1,
              source: $Enums.ExpenseItemSource.CORRECTED,
            },
          ],
        },
      },
      include: { items: { orderBy: { position: "asc" } } },
    });

    expect(expense.amount.toString()).toBe("304.08");
    expect(expense.items).toHaveLength(2);
    expect(expense.items[0]?.amount.toFixed(2)).toBe("129.90");
    expect(expense.items[1]?.quantity?.toString()).toBe("1.245");

    const expenseWithoutItems = await prisma.expense.create({
      data: {
        userId: user.id,
        categoryId: category.id,
        amount: "4500.00",
        currency: "RUB",
        spentAt: new Date("2026-12-23T00:00:00.000Z"),
        description: "Ручной расход",
        source: $Enums.ExpenseSource.MANUAL,
      },
    });

    expect(expenseWithoutItems.userId).toBe(user.id);
    expect(await prisma.expenseItem.count({ where: { expenseId: expenseWithoutItems.id } })).toBe(0);
  });

  it("supports shared category hierarchy and deactivation without losing history", async () => {
    const user = await createTestUser();
    const parent = await prisma.category.create({
      data: {
        code: `test.parent.${randomUUID()}`,
        name: "Тестовая категория",
        sortOrder: 10,
      },
    });
    createdCategoryIds.push(parent.id);

    const child = await prisma.category.create({
      data: {
        code: `test.child.${randomUUID()}`,
        name: "Тестовая подкатегория",
        parentId: parent.id,
        sortOrder: 20,
      },
    });
    createdCategoryIds.push(child.id);

    const expense = await prisma.expense.create({
      data: {
        userId: user.id,
        categoryId: child.id,
        amount: "100.00",
        currency: "RUB",
        spentAt: new Date("2026-12-23T00:00:00.000Z"),
        source: $Enums.ExpenseSource.MANUAL,
      },
    });

    await prisma.category.update({ where: { id: child.id }, data: { isActive: false } });

    const storedExpense = await prisma.expense.findUniqueOrThrow({
      where: { id: expense.id },
      include: { category: true },
    });
    expect(storedExpense.category.id).toBe(child.id);
    expect(storedExpense.category.isActive).toBe(false);
  });

  it("stores drafts before parsing completes and keeps one confirmation link", async () => {
    const user = await createTestUser();
    const category = await getOtherCategory();
    const expiresAt = new Date("2026-12-24T00:00:00.000Z");

    const draft = await prisma.expenseDraft.create({
      data: {
        userId: user.id,
        status: $Enums.ExpenseDraftStatus.PROCESSING,
        source: $Enums.ExpenseSource.RECEIPT_PHOTO,
        schemaVersion: "1",
        expiresAt,
      },
    });

    expect(draft.payload).toBeNull();
    expect(draft.warnings).toEqual([]);
    expect(draft.expiresAt.toISOString()).toBe(expiresAt.toISOString());

    const expense = await prisma.expense.create({
      data: {
        userId: user.id,
        categoryId: category.id,
        amount: "304.08",
        currency: "RUB",
        spentAt: new Date("2026-12-23T00:00:00.000Z"),
        source: $Enums.ExpenseSource.RECEIPT_PHOTO,
      },
    });

    const confirmedDraft = await prisma.expenseDraft.update({
      where: { id: draft.id },
      data: {
        status: $Enums.ExpenseDraftStatus.CONFIRMED,
        payload: { amount: "304.08", items: [] },
        expenseId: expense.id,
        confirmedAt: new Date("2026-12-23T00:00:00.000Z"),
      },
    });

    expect(confirmedDraft.expenseId).toBe(expense.id);
    await expect(
      prisma.expenseDraft.create({
        data: {
          userId: user.id,
          status: $Enums.ExpenseDraftStatus.CONFIRMED,
          source: $Enums.ExpenseSource.RECEIPT_PHOTO,
          schemaVersion: "1",
          expiresAt,
          expenseId: expense.id,
        },
      }),
    ).rejects.toMatchObject({ code: "P2002" });

    await prisma.expense.delete({ where: { id: expense.id } });
    const detachedDraft = await prisma.expenseDraft.findUniqueOrThrow({ where: { id: draft.id } });
    expect(detachedDraft.expenseId).toBeNull();
  });

  it("cascades user-owned expenses, items, and drafts when a user is deleted", async () => {
    const user = await createTestUser();
    const category = await getOtherCategory();

    await prisma.expense.create({
      data: {
        userId: user.id,
        categoryId: category.id,
        amount: "10.00",
        currency: "RUB",
        spentAt: new Date("2026-12-23T00:00:00.000Z"),
        source: $Enums.ExpenseSource.MANUAL,
        items: {
          create: {
            categoryId: category.id,
            originalName: "Тестовая позиция",
            amount: "10.00",
            position: 0,
            source: $Enums.ExpenseItemSource.MANUAL,
          },
        },
      },
    });
    await prisma.expenseDraft.create({
      data: {
        userId: user.id,
        status: $Enums.ExpenseDraftStatus.FAILED,
        source: $Enums.ExpenseSource.RECEIPT_PHOTO,
        schemaVersion: "1",
        expiresAt: new Date("2026-12-24T00:00:00.000Z"),
        errorCode: "TEST_FAILURE",
      },
    });

    await prisma.user.delete({ where: { id: user.id } });
    expect(await prisma.expense.count({ where: { userId: user.id } })).toBe(0);
    expect(await prisma.expenseDraft.count({ where: { userId: user.id } })).toBe(0);
  });
});

afterAll(async () => {
  for (const userId of createdUserIds) {
    await prisma.user.deleteMany({ where: { id: userId } });
  }

  for (const categoryId of [...createdCategoryIds].reverse()) {
    await prisma.category.deleteMany({ where: { id: categoryId } });
  }

  await prisma.$disconnect();
});
