import { z } from "zod";

const moneyString = z.string().regex(/^\d{1,10}(?:\.\d{1,2})?$/, "Expected a decimal fitting Decimal(12,2)");
const quantityString = z.string().regex(/^\d{1,10}(?:\.\d{1,3})?$/, "Expected a decimal fitting Decimal(12,3)");
const categoryCode = z.string().trim().min(1).max(80).regex(/^[a-z0-9]+(?:[._-][a-z0-9]+)*$/);
const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a date in YYYY-MM-DD format")
  .refine((value) => {
    const parts = value.split("-");
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Expected a real calendar date");

const editableItemSchema = z
  .object({
    originalName: z.string().trim().min(1).max(300),
    normalizedName: z.string().trim().min(1).max(300).nullable(),
    categoryCode,
    quantity: quantityString.nullable(),
    unit: z.string().trim().min(1).max(20).nullable(),
    unitPrice: moneyString.nullable(),
    amount: moneyString,
  })
  .strict();

const storedItemSchema = editableItemSchema.extend({
  source: z.enum(["recognized", "corrected", "manual"]),
});

export const editableDraftPayloadSchema = z
  .object({
    spentAt: dateString,
    merchantName: z.string().trim().max(200).nullable(),
    description: z.string().trim().max(500).nullable(),
    currency: z.literal("RUB"),
    amount: moneyString,
    categoryCode,
    items: z.array(editableItemSchema).max(500),
  })
  .strict();

export const storedDraftPayloadSchema = z
  .object({
    spentAt: dateString,
    merchantName: z.string().trim().max(200).nullable(),
    description: z.string().trim().max(500).nullable(),
    currency: z.literal("RUB"),
    amount: moneyString,
    categoryCode,
    items: z.array(storedItemSchema).max(500),
  })
  .strict();

export const draftWarningSchema = z.object({
  code: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(500),
  field: z.string().trim().max(100).optional(),
});

export const draftWarningsSchema = z.array(draftWarningSchema).max(100);

export const expenseDraftParamsSchema = z.object({ id: z.string().uuid() });

const draftResponseSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  status: z.string(),
  source: z.string(),
  payload: storedDraftPayloadSchema.nullable(),
  warnings: draftWarningsSchema,
  schemaVersion: z.string(),
  attempts: z.number().int(),
  errorCode: z.string().nullable(),
  expiresAt: z.string().datetime(),
  expenseId: z.string().uuid().nullable(),
  confirmedAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const draftEnvelopeSchema = z.object({ draft: draftResponseSchema });

const expenseItemResponseSchema = z.object({
  id: z.string().uuid(),
  originalName: z.string(),
  normalizedName: z.string().nullable(),
  quantity: z.string().nullable(),
  unit: z.string().nullable(),
  unitPrice: z.string().nullable(),
  amount: z.string(),
  position: z.number().int(),
  source: z.string(),
  categoryCode: z.string(),
});

const expenseResponseSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  categoryCode: z.string(),
  amount: z.string(),
  currency: z.string(),
  spentAt: z.string(),
  merchantName: z.string().nullable(),
  description: z.string().nullable(),
  source: z.string(),
  items: z.array(expenseItemResponseSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const confirmResponseSchema = z.object({
  expense: expenseResponseSchema,
  draft: draftResponseSchema,
});

export const apiErrorResponseSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.unknown().optional(),
  }),
}).meta({ id: "ApiErrorResponse" });

export type EditableDraftPayload = z.infer<typeof editableDraftPayloadSchema>;
export type StoredDraftPayload = z.infer<typeof storedDraftPayloadSchema>;
export type DraftWarning = z.infer<typeof draftWarningSchema>;
