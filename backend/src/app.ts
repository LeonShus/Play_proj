import crypto from "node:crypto";
import cors from "cors";
import express from "express";
import helmet from "helmet";

import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { env } from "./lib/env.js";
import { apiRouter } from "./routes/index.js";

export function createApp() {
  const app = express();

  // Глобальная защита, CORS и разбор JSON применяются до маршрутов API.
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  app.use(express.json());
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
