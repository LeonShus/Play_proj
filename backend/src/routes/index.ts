import { Router } from "express";

import { apiDocument } from "../openapi/document.js";
import { healthRouter } from "./health.routes.js";
import { authRouter, usersRouter } from "./auth.routes.js";

export const apiRouter = Router();

// OpenAPI публикуется из того же контракта, который используется Orval.
apiRouter.get("/openapi.json", (_request, response) => {
  response.json(apiDocument);
});
apiRouter.use(healthRouter);
// Предметные маршруты разделены по зонам ответственности.
apiRouter.use("/auth", authRouter);
apiRouter.use("/users", usersRouter);
