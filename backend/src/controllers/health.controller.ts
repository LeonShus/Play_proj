import type { RequestHandler } from "express";

import { prisma } from "../lib/prisma.js";
import type { HealthResponse, ReadyResponse } from "../schemas/health.schema.js";

export const getHealth: RequestHandler = (_request, response) => {
  const payload: HealthResponse = {
    status: "ok",
    service: "backend",
  };

  response.json(payload);
};

export const getReadiness: RequestHandler = async (_request, response, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    const payload: ReadyResponse = {
      status: "ok",
      database: "up",
    };

    response.json(payload);
  } catch (error) {
    next(error);
  }
};
