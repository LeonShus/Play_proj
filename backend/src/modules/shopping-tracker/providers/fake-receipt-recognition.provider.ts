import type {
  ReceiptRecognitionInput,
  ReceiptRecognitionProvider,
  ReceiptRecognitionResult,
} from "./receipt-recognition.provider.js";

export class FakeReceiptRecognitionProvider implements ReceiptRecognitionProvider {
  async recognize(_input: ReceiptRecognitionInput): Promise<ReceiptRecognitionResult> {
    return {
      payload: {
        spentAt: "2026-12-23",
        merchantName: "Тестовый магазин",
        description: null,
        currency: "RUB",
        amount: "304.08",
        categoryCode: "other",
        items: [
          {
            originalName: "ТЕСТОВЫЙ ТОВАР",
            normalizedName: "Тестовый товар",
            categoryCode: "other",
            quantity: "1",
            unit: "pcs",
            unitPrice: "304.08",
            amount: "304.08",
            source: "recognized",
          },
        ],
      },
      warnings: [],
    };
  }
}
