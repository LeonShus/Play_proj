import type { z } from "zod";

import type {
  storedDraftPayloadSchema,
  draftWarningsSchema,
} from "../schemas/expense-draft.schema.js";

export type DraftPayload = z.infer<typeof storedDraftPayloadSchema>;
export type DraftWarnings = z.infer<typeof draftWarningsSchema>;

export type ReceiptRecognitionInput = {
  buffer: Buffer;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  originalName: string;
  width: number;
  height: number;
};

export type ReceiptRecognitionResult = {
  payload: DraftPayload;
  warnings: DraftWarnings;
};

export interface ReceiptRecognitionProvider {
  recognize(input: ReceiptRecognitionInput): Promise<ReceiptRecognitionResult>;
}
