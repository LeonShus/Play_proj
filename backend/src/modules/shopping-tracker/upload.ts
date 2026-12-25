import multer from "multer";
import type { RequestHandler } from "express";

import { env } from "../../lib/env.js";
import { AppError } from "../../middleware/error-handler.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: env.SHOPPING_TRACKER_MAX_IMAGE_BYTES,
    files: 1,
    fields: 0,
    parts: 1,
  },
});

export const receiptUpload: RequestHandler = (request, response, next) => {
  upload.single("file")(request, response, (error: unknown) => {
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        next(new AppError(413, "FILE_TOO_LARGE", "The uploaded file is too large"));
        return;
      }

      if (error.code === "LIMIT_FILE_COUNT" || error.code === "LIMIT_PART_COUNT") {
        next(new AppError(400, "INVALID_MULTIPART", "Exactly one image file is required"));
        return;
      }

      next(new AppError(400, "INVALID_MULTIPART", "The multipart upload is invalid"));
      return;
    }

    if (error) {
      next(new AppError(400, "INVALID_MULTIPART", "The multipart upload is invalid"));
      return;
    }

    if (!request.file) {
      next(new AppError(400, "FILE_REQUIRED", "One image file is required"));
      return;
    }

    next();
  });
};
