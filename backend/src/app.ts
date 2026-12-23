import crypto from "node:crypto";
import cors from "cors";
import express from "express";
import helmet from "helmet";

import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { env } from "./lib/env.js";
import { apiRouter } from "./routes/index.js";
import { AppError } from "./middleware/error-handler.js";

export function createApp() {
  const app = express();

  // Глобальная защита, CORS и разбор JSON применяются до маршрутов API.
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  app.use(express.json());
  app.use((request, _response, next) => {
    const origin = request.get("origin");
    const isStateChanging = ["POST", "PUT", "PATCH", "DELETE"].includes(request.method);
    if (isStateChanging && origin && origin !== env.CORS_ORIGIN) {
      next(new AppError(403, "ORIGIN_NOT_ALLOWED", "Request origin is not allowed"));
      return;
    }
    next();
  });
  app.use((_request, response, next) => {
    response.setHeader("x-request-id", crypto.randomUUID());
    next();
  });

  // После маршрутов подключаются общий 404 и обработчик ошибок.
  app.use("/api", apiRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
