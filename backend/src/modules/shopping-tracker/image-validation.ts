import sharp, { type Metadata } from "sharp";

import { env } from "../../lib/env.js";
import { AppError } from "../../middleware/error-handler.js";

const allowedFormats = new Set(["jpeg", "png", "webp"] as const);
type AllowedFormat = "jpeg" | "png" | "webp";

const mimeTypes: Record<AllowedFormat, "image/jpeg" | "image/png" | "image/webp"> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export type ValidatedReceiptImage = {
  buffer: Buffer;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  originalName: string;
  width: number;
  height: number;
};

export async function validateReceiptImage(file: Express.Multer.File): Promise<ValidatedReceiptImage> {
  let metadata: Metadata;

  try {
    metadata = await sharp(file.buffer).metadata();
  } catch {
    throw new AppError(422, "UNSUPPORTED_FILE_TYPE", "The uploaded file is not a valid supported image");
  }

  if (!metadata.format || !allowedFormats.has(metadata.format as AllowedFormat)) {
    throw new AppError(422, "UNSUPPORTED_FILE_TYPE", "Only JPG, PNG, and WebP images are supported");
  }

  if (!metadata.width || !metadata.height || metadata.width * metadata.height > env.SHOPPING_TRACKER_MAX_IMAGE_PIXELS) {
    throw new AppError(413, "IMAGE_TOO_LARGE", "The image dimensions exceed the allowed limit");
  }

  if (metadata.pages && metadata.pages > 1) {
    throw new AppError(422, "UNSUPPORTED_FILE_TYPE", "Animated or multi-page images are not supported");
  }

  const format = metadata.format as AllowedFormat;
  return {
    buffer: file.buffer,
    mimeType: mimeTypes[format],
    originalName: file.originalname,
    width: metadata.width,
    height: metadata.height,
  };
}
