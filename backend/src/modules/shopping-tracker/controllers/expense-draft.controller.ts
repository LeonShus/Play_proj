import type { RequestHandler } from "express";

import { validateReceiptImage } from "../image-validation.js";
import { ExpenseDraftService } from "../services/expense-draft.service.js";
import type { ReceiptRecognitionProvider } from "../providers/receipt-recognition.provider.js";
import type { EditableDraftPayload } from "../schemas/expense-draft.schema.js";

function serializeDate(value: Date): string {
  return value.toISOString();
}

function serializeDraft(draft: any) {
  return {
    ...draft,
    status: String(draft.status).toLowerCase(),
    source: String(draft.source).toLowerCase(),
    expiresAt: serializeDate(draft.expiresAt),
    confirmedAt: draft.confirmedAt ? serializeDate(draft.confirmedAt) : null,
    createdAt: serializeDate(draft.createdAt),
    updatedAt: serializeDate(draft.updatedAt),
  };
}

function serializeExpense(expense: any) {
  return {
    id: expense.id,
    userId: expense.userId,
    categoryCode: expense.category.code,
    amount: expense.amount.toFixed(2),
    currency: expense.currency.trim(),
    spentAt: expense.spentAt.toISOString().slice(0, 10),
    merchantName: expense.merchantName,
    description: expense.description,
      source: String(expense.source).toLowerCase(),
    items: expense.items.map((item: any) => ({
      id: item.id,
      originalName: item.originalName,
      normalizedName: item.normalizedName,
      quantity: item.quantity?.toString() ?? null,
      unit: item.unit,
      unitPrice: item.unitPrice?.toFixed(2) ?? null,
      amount: item.amount.toFixed(2),
      position: item.position,
      source: String(item.source).toLowerCase(),
      categoryCode: item.category.code,
    })),
    createdAt: serializeDate(expense.createdAt),
    updatedAt: serializeDate(expense.updatedAt),
  };
}

function createResponse(service: ExpenseDraftService) {
  const parse: RequestHandler = async (request, response) => {
    const file = request.file;
    if (!file) return;

    try {
      const image = await validateReceiptImage(file);
      const draft = await service.parse(request.auth!.user.id, image);
      response.status(201).json({ draft: serializeDraft(draft) });
    } finally {
      file.buffer.fill(0);
    }
  };

  const get: RequestHandler = async (request, response) => {
    const draft = await service.get(request.auth!.user.id, request.params.id as string);
    response.json({ draft: serializeDraft(draft) });
  };

  const update: RequestHandler = async (request, response) => {
    const draft = await service.update(
      request.auth!.user.id,
      request.params.id as string,
      request.body as EditableDraftPayload,
    );
    response.json({ draft: serializeDraft(draft) });
  };

  const confirm: RequestHandler = async (request, response) => {
    const result = await service.confirm(request.auth!.user.id, request.params.id as string);
    response.status(result.created ? 201 : 200).json({
      expense: serializeExpense(result.expense),
      draft: serializeDraft(result.draft),
    });
  };

  return { parse, get, update, confirm };
}

export function createExpenseDraftController(provider: ReceiptRecognitionProvider) {
  return createResponse(new ExpenseDraftService(provider));
}
