import { Router } from "express";

import { apiDocument } from "../openapi/document.js";
import { healthRouter } from "./health.routes.js";
import { authRouter, usersRouter } from "./auth.routes.js";
import { createShoppingTrackerRouter } from "../modules/shopping-tracker/index.js";
import type { ReceiptRecognitionProvider } from "../modules/shopping-tracker/providers/receipt-recognition.provider.js";

type ApiRouterOptions = {
  receiptRecognitionProvider?: ReceiptRecognitionProvider;
};

export function createApiRouter(options: ApiRouterOptions = {}) {
  const apiRouter = Router();

  // OpenAPI публикуется из того же контракта, который используется Orval.
  apiRouter.get("/openapi.json", (_request, response) => {
    response.json(apiDocument);
  });
  apiRouter.use(healthRouter);
  // Предметные маршруты разделены по зонам ответственности.
  apiRouter.use("/auth", authRouter);
  apiRouter.use("/users", usersRouter);
  apiRouter.use("/shopping-tracker", createShoppingTrackerRouter(options.receiptRecognitionProvider));

  return apiRouter;
}

export const apiRouter = createApiRouter();
