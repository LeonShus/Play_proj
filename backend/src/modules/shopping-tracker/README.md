# Shopping Tracker

Backend-модуль для распознавания фотографии чека, проверки пользователем распознанных данных и сохранения подтверждённой траты.

Модуль реализует первый backend-срез Shopping Tracker. Сейчас recognition provider — детерминированный fake provider. Реальный OCR/AI, frontend, очереди и постоянное хранение изображений в этот модуль не входят.

## Публичная точка входа

Модуль подключается через `index.ts`:

```ts
router.use("/shopping-tracker", createShoppingTrackerRouter());
```

Внешний код должен использовать только `createShoppingTrackerRouter` и публичный тип `ReceiptRecognitionProvider`. Внутренние controllers, services, routes и schemas не импортируются из других модулей.

## API

Все endpoints требуют действующую session cookie. Полный OpenAPI-контракт находится в `backend/openapi/openapi.json`.

### Parse receipt

```http
POST /api/shopping-tracker/expense-drafts/parse
Content-Type: multipart/form-data
```

Поле формы:

```text
file — ровно одно JPG, PNG или WebP изображение
```

Ограничения по умолчанию:

- размер файла — 10 MiB;
- площадь изображения — 20 megapixels;
- количество файлов — 1;
- изображение не сохраняется в БД или на диск.

Успешный ответ — `201` с `{ draft }`. Перед вызовом provider файл проверяется через Sharp. После обработки буфер обнуляется в `finally` независимо от результата.

Возможные ошибки: `400`, `401`, `413`, `422`, `502`, `504`.

### Get draft

```http
GET /api/shopping-tracker/expense-drafts/:id
```

Возвращает draft владельца со статусом `200`. Для несуществующего или чужого draft возвращается одинаковый `404 DRAFT_NOT_FOUND`.

### Update draft

```http
PATCH /api/shopping-tracker/expense-drafts/:id
Content-Type: application/json
```

PATCH принимает полный editable payload и заменяет им предыдущий payload:

```json
{
  "spentAt": "2026-12-23",
  "merchantName": "Пятёрочка",
  "description": null,
  "currency": "RUB",
  "amount": "304.08",
  "categoryCode": "other",
  "items": [
    {
      "originalName": "МОЛОКО ПРОСТ 3.2% 1Л",
      "normalizedName": "Молоко",
      "categoryCode": "other",
      "quantity": "1",
      "unit": "pcs",
      "unitPrice": "129.90",
      "amount": "129.90"
    }
  ]
}
```

Правила:

- изменять можно только draft со статусом `awaiting_confirmation`;
- максимум 500 позиций;
- `categoryCode` должен ссылаться на активную категорию;
- деньги имеют до 10 цифр до точки и до 2 знаков после неё;
- quantity имеет до 10 цифр до точки и до 3 знаков после неё;
- `spentAt` — реальная календарная дата в формате `YYYY-MM-DD`;
- `source` является серверным полем и не принимается в PATCH;
- после успешного PATCH все позиции получают `source: "corrected"`.

Ответ — `200` с обновлённым draft.

### Confirm draft

```http
POST /api/shopping-tracker/expense-drafts/:id/confirm
```

Confirm доступен для непустого, неистёкшего draft со статусом `awaiting_confirmation`. В одной Prisma-транзакции:

1. draft атомарно захватывается переходом в `processing`;
2. актуальный payload перечитывается внутри транзакции;
3. проверяются payload и активные категории;
4. создаются `Expense` и вложенные `ExpenseItem`;
5. draft связывается с Expense и переводится в `confirmed`.

Первое подтверждение возвращает `201`. Повторное или конкурентное подтверждение возвращает тот же Expense с `200`; второй Expense не создаётся.

Возможные ошибки: `401`, `404`, `409`, `422`.

## Жизненный цикл draft

```text
processing
    ├── awaiting_confirmation ── PATCH ── awaiting_confirmation
    │             └── confirm ── confirmed
    ├── failed
    └── expired
```

Draft имеет TTL 24 часа по умолчанию. TTL применяется с момента создания draft и настраивается через environment variable. Автоматическая фоновая очистка истёкших draft пока не реализована.

## Recognition provider

Контракт находится в `providers/receipt-recognition.provider.ts`:

```ts
interface ReceiptRecognitionProvider {
  recognize(input: ReceiptRecognitionInput): Promise<ReceiptRecognitionResult>;
}
```

Provider получает проверенный in-memory buffer и метаданные изображения. Его результат повторно валидируется через Zod перед сохранением. Ошибки provider преобразуются в безопасные API-коды:

- `RECOGNITION_FAILED` — provider завершился ошибкой;
- `RECOGNITION_TIMEOUT` — превышен timeout;
- `INVALID_RECOGNITION_RESULT` — provider вернул payload или warnings неправильной формы.

Для production provider должен быть подключён через `createApp({ receiptRecognitionProvider })` или через композиционный слой. API-ключи и vendor-specific код не должны попадать в controller или frontend.

## Данные

Модуль использует модели Prisma:

- `ExpenseDraft` — временный owner-scoped payload до подтверждения;
- `Expense` — подтверждённая трата;
- `ExpenseItem` — позиции подтверждённой траты;
- `Category` — активные категории и fallback-категория `other`.

В API категории передаются как стабильные `categoryCode`, а не UUID. При PATCH и confirm сервис разрешает коды только в активные категории. Исторические Expense и ExpenseItem сохраняют ссылку на категорию даже после её деактивации.

Изображения, пути к файлам и необезличенный ответ provider в `ExpenseDraft` не сохраняются.

## Конфигурация

Переменные находятся в корневом `.env` и перечислены в `.env.example`:

| Переменная | По умолчанию | Назначение |
| --- | ---: | --- |
| `SHOPPING_TRACKER_MAX_IMAGE_BYTES` | `10485760` | максимальный размер файла |
| `SHOPPING_TRACKER_MAX_IMAGE_PIXELS` | `20000000` | максимальная площадь изображения |
| `SHOPPING_TRACKER_DRAFT_TTL_HOURS` | `24` | срок жизни draft |
| `SHOPPING_TRACKER_PROVIDER_TIMEOUT_MS` | `30000` | timeout recognition provider |

## Структура

```text
shopping-tracker/
├── controllers/expense-draft.controller.ts
├── providers/
│   ├── fake-receipt-recognition.provider.ts
│   └── receipt-recognition.provider.ts
├── routes/expense-draft.routes.ts
├── schemas/expense-draft.schema.ts
├── services/expense-draft.service.ts
├── image-validation.ts
├── upload.ts
├── index.ts
└── README.md
```

## Проверки

После изменения модуля или его API-контрактов из `backend/` запускаются:

```bash
pnpm check
pnpm test
pnpm build
pnpm openapi:generate
```

Основные API-тесты находятся в `backend/tests/expense-draft-api.test.ts`.
