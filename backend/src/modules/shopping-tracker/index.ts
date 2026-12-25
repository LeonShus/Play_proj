import { Router } from "express";

import { FakeReceiptRecognitionProvider } from "./providers/fake-receipt-recognition.provider.js";
import type { ReceiptRecognitionProvider } from "./providers/receipt-recognition.provider.js";
import { createExpenseDraftRouter } from "./routes/expense-draft.routes.js";

export function createShoppingTrackerRouter(provider: ReceiptRecognitionProvider = new FakeReceiptRecognitionProvider()) {
  const router = Router();
  router.use("/expense-drafts", createExpenseDraftRouter(provider));
  return router;
}
