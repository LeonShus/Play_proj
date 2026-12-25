import { Router } from "express";

import { requireAuth } from "../../../middleware/auth.js";
import { validate } from "../../../middleware/validate.js";
import { receiptUpload } from "../upload.js";
import { createExpenseDraftController } from "../controllers/expense-draft.controller.js";
import type { ReceiptRecognitionProvider } from "../providers/receipt-recognition.provider.js";
import { editableDraftPayloadSchema, expenseDraftParamsSchema } from "../schemas/expense-draft.schema.js";

export function createExpenseDraftRouter(provider: ReceiptRecognitionProvider) {
  const router = Router();
  const controller = createExpenseDraftController(provider);

  router.post("/parse", requireAuth, receiptUpload, controller.parse);
  router.get("/:id", requireAuth, validate("params", expenseDraftParamsSchema), controller.get);
  router.patch(
    "/:id",
    requireAuth,
    validate("params", expenseDraftParamsSchema),
    validate("body", editableDraftPayloadSchema),
    controller.update,
  );
  router.post(
    "/:id/confirm",
    requireAuth,
    validate("params", expenseDraftParamsSchema),
    controller.confirm,
  );

  return router;
}
