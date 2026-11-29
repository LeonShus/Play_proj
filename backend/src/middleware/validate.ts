import type { RequestHandler } from "express";
import type { ZodType } from "zod";

import { AppError } from "./error-handler.js";

type RequestPart = "body" | "params" | "query";

export function validate(part: RequestPart, schema: ZodType): RequestHandler {
  return (request, _response, next) => {
    // До controller доходит уже проверенная и нормализованная часть запроса.
    const result = schema.safeParse(request[part]);

    if (!result.success) {
      next(new AppError(400, "VALIDATION_ERROR", "Request validation failed", result.error.flatten()));
      return;
    }

    if (part === "body") request.body = result.data;
    if (part === "params") request.params = result.data as typeof request.params;
    if (part === "query") request.query = result.data as typeof request.query;

    next();
  };
}
