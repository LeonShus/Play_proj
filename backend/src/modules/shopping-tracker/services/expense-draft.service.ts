import { Prisma } from "../../../generated/prisma/client.js";
import { prisma } from "../../../lib/prisma.js";
import { env } from "../../../lib/env.js";
import { AppError } from "../../../middleware/error-handler.js";
import {
  draftWarningsSchema,
  editableDraftPayloadSchema,
  storedDraftPayloadSchema,
  type DraftWarning,
  type EditableDraftPayload,
  type StoredDraftPayload,
} from "../schemas/expense-draft.schema.js";
import type {
  ReceiptRecognitionInput,
  ReceiptRecognitionProvider,
} from "../providers/receipt-recognition.provider.js";
import type { ValidatedReceiptImage } from "../image-validation.js";

const draftSchemaVersion = "1";

class RecognitionTimeoutError extends Error {}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => reject(new RecognitionTimeoutError()), timeoutMs);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timeout) clearTimeout(timeout);
  });
}

function toInputJson(value: unknown): Prisma.InputJsonValue {
  return value as Prisma.InputJsonValue;
}

function serializeDraft(draft: Awaited<ReturnType<typeof prisma.expenseDraft.findUniqueOrThrow>>) {
  return draft;
}

function asDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

function mapRecognitionError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (error instanceof RecognitionTimeoutError) {
    return new AppError(504, "RECOGNITION_TIMEOUT", "Receipt recognition timed out");
  }
  return new AppError(502, "RECOGNITION_FAILED", "Receipt recognition failed");
}

function draftConflict(draftStatus: string, expiresAt?: Date): AppError {
  if (draftStatus === "EXPIRED" || draftStatus === "expired" || (expiresAt && expiresAt <= new Date())) {
    return new AppError(409, "DRAFT_EXPIRED", "The draft has expired");
  }
  return new AppError(409, "DRAFT_STATE_CONFLICT", "The draft cannot be changed in its current state");
}

export class ExpenseDraftService {
  constructor(private readonly provider: ReceiptRecognitionProvider) {}

  async parse(userId: string, image: ValidatedReceiptImage) {
    const now = new Date();
    const draft = await prisma.expenseDraft.create({
      data: {
        userId,
        status: "PROCESSING",
        source: "RECEIPT_PHOTO",
        schemaVersion: draftSchemaVersion,
        expiresAt: new Date(now.getTime() + env.SHOPPING_TRACKER_DRAFT_TTL_HOURS * 60 * 60 * 1000),
      },
    });

    const input: ReceiptRecognitionInput = image;

    try {
      const recognition = await withTimeout(
        this.provider.recognize(input),
        env.SHOPPING_TRACKER_PROVIDER_TIMEOUT_MS,
      );
      const payload = storedDraftPayloadSchema.safeParse(recognition.payload);
      const warnings = draftWarningsSchema.safeParse(recognition.warnings);

      if (!payload.success || !warnings.success) {
        throw new AppError(422, "INVALID_RECOGNITION_RESULT", "Recognition returned an invalid result");
      }

      const updated = await prisma.expenseDraft.update({
        where: { id: draft.id },
        data: {
          status: "AWAITING_CONFIRMATION",
          payload: toInputJson(payload.data),
          warnings: toInputJson(warnings.data),
          attempts: 1,
        },
      });

      return serializeDraft(updated);
    } catch (error) {
      const mappedError = mapRecognitionError(error);
      await prisma.expenseDraft.update({
        where: { id: draft.id },
        data: { status: "FAILED", errorCode: mappedError.code, attempts: 1 },
      });
      throw mappedError;
    }
  }

  async get(userId: string, draftId: string) {
    const draft = await prisma.expenseDraft.findFirst({ where: { id: draftId, userId } });
    if (!draft) throw new AppError(404, "DRAFT_NOT_FOUND", "Draft was not found");
    return serializeDraft(draft);
  }

  async update(userId: string, draftId: string, input: EditableDraftPayload) {
    const draft = await prisma.expenseDraft.findFirst({ where: { id: draftId, userId } });
    if (!draft) throw new AppError(404, "DRAFT_NOT_FOUND", "Draft was not found");

    const now = new Date();
    if (draft.expiresAt <= now) {
      await prisma.expenseDraft.updateMany({
        where: { id: draft.id, status: { not: "CONFIRMED" } },
        data: { status: "EXPIRED" },
      });
      throw new AppError(409, "DRAFT_EXPIRED", "The draft has expired");
    }
    if (draft.status !== "AWAITING_CONFIRMATION") throw draftConflict(draft.status);

    const storedPayload: StoredDraftPayload = {
      ...editableDraftPayloadSchema.parse(input),
      items: input.items.map((item) => ({ ...item, source: "corrected" as const })),
    };

    const updated = await prisma.$transaction(async (transaction) => {
      const categoryCodes = [
        ...new Set([storedPayload.categoryCode, ...storedPayload.items.map((item) => item.categoryCode)]),
      ];
      const categories = await transaction.category.findMany({
        where: { code: { in: categoryCodes }, isActive: true },
        select: { code: true },
      });
      if (categories.length !== categoryCodes.length) {
        throw new AppError(422, "CATEGORY_NOT_FOUND", "One or more categories are not active");
      }

      const updatedCount = await transaction.expenseDraft.updateMany({
        where: {
          id: draft.id,
          userId,
          status: "AWAITING_CONFIRMATION",
          expiresAt: { gt: now },
        },
        data: { payload: toInputJson(storedPayload) },
      });
      if (updatedCount.count !== 1) {
        const current = await transaction.expenseDraft.findUnique({ where: { id: draft.id } });
        throw draftConflict(current?.status ?? "processing", current?.expiresAt);
      }

      return transaction.expenseDraft.findUniqueOrThrow({ where: { id: draft.id } });
    });
    return serializeDraft(updated);
  }

  async confirm(userId: string, draftId: string) {
    const existing = await prisma.expenseDraft.findFirst({ where: { id: draftId, userId } });
    if (!existing) throw new AppError(404, "DRAFT_NOT_FOUND", "Draft was not found");

    if (existing.status === "CONFIRMED" && existing.expenseId) {
      return this.getConfirmedResult(existing.expenseId, existing.id);
    }

    const now = new Date();
    if (existing.expiresAt <= now) {
      await prisma.expenseDraft.updateMany({
        where: { id: existing.id, status: { not: "CONFIRMED" } },
        data: { status: "EXPIRED" },
      });
      throw new AppError(409, "DRAFT_EXPIRED", "The draft has expired");
    }
    if (existing.status !== "AWAITING_CONFIRMATION") throw draftConflict(existing.status);
    if (!existing.payload) throw new AppError(422, "INVALID_DRAFT_PAYLOAD", "The draft has no payload");

    const result = await prisma.$transaction(async (transaction) => {
      const claimed = await transaction.expenseDraft.updateMany({
        where: {
          id: existing.id,
          userId,
          status: "AWAITING_CONFIRMATION",
          expenseId: null,
          expiresAt: { gt: now },
        },
        data: { status: "PROCESSING" },
      });

      if (claimed.count !== 1) {
        const current = await transaction.expenseDraft.findUnique({ where: { id: existing.id } });
        if (current?.status === "CONFIRMED" && current.expenseId) {
          return this.getConfirmedResultWithClient(transaction, current.expenseId, current.id);
        }
        throw draftConflict(current?.status ?? "processing", current?.expiresAt);
      }

      const current = await transaction.expenseDraft.findUniqueOrThrow({ where: { id: existing.id } });
      if (current.expiresAt <= new Date()) {
        throw new AppError(409, "DRAFT_EXPIRED", "The draft has expired");
      }
      const parsedPayload = storedDraftPayloadSchema.safeParse(current.payload);
      if (!parsedPayload.success) {
        throw new AppError(422, "INVALID_DRAFT_PAYLOAD", "The draft payload is invalid");
      }

      const payload = parsedPayload.data;
      const categoryCodes = [...new Set([payload.categoryCode, ...payload.items.map((item) => item.categoryCode)])];
      const categories = await transaction.category.findMany({
        where: { code: { in: categoryCodes }, isActive: true },
      });
      const categoryIds = new Map(categories.map((category) => [category.code, category.id]));
      if (categoryIds.size !== categoryCodes.length) {
        throw new AppError(422, "CATEGORY_NOT_FOUND", "One or more categories are not active");
      }

      const expense = await transaction.expense.create({
        data: {
          userId,
          categoryId: categoryIds.get(payload.categoryCode)!,
          amount: payload.amount,
          currency: payload.currency,
          spentAt: asDate(payload.spentAt),
          merchantName: payload.merchantName,
          description: payload.description,
          source: "RECEIPT_PHOTO",
          items: {
            create: payload.items.map((item, position) => ({
              categoryId: categoryIds.get(item.categoryCode)!,
              originalName: item.originalName,
              normalizedName: item.normalizedName,
              quantity: item.quantity,
              unit: item.unit,
              unitPrice: item.unitPrice,
              amount: item.amount,
              position,
              source: item.source === "recognized" ? "RECOGNIZED" : "CORRECTED",
            })),
          },
        },
        include: { category: true, items: { include: { category: true }, orderBy: { position: "asc" } } },
      });

      const updatedDraft = await transaction.expenseDraft.update({
        where: { id: existing.id },
        data: { status: "CONFIRMED", expenseId: expense.id, confirmedAt: now },
      });

      return { expense, draft: updatedDraft, created: true as const };
    });

    return { ...result, created: result.created };
  }

  private async getConfirmedResult(expenseId: string, draftId: string) {
    return getConfirmedResultFromClient(prisma, expenseId, draftId);
  }

  private async getConfirmedResultWithClient(
    transaction: Parameters<Parameters<typeof prisma.$transaction>[0]>[0],
    expenseId: string,
    draftId: string,
  ) {
    return getConfirmedResultFromClient(transaction, expenseId, draftId);
  }
}

async function getConfirmedResultFromClient(
  client: Pick<typeof prisma, "expense" | "expenseDraft">,
  expenseId: string,
  draftId: string,
) {
  const [expense, draft] = await Promise.all([
    client.expense.findUniqueOrThrow({
      where: { id: expenseId },
      include: { category: true, items: { include: { category: true }, orderBy: { position: "asc" } } },
    }),
    client.expenseDraft.findUniqueOrThrow({ where: { id: draftId } }),
  ]);
  return { expense, draft, created: false as const };
}
