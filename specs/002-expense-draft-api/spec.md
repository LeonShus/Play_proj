# Feature Specification: Expense Draft API

**Feature Branch**: `002-expense-draft-api`

**Created**: 2026-12-23

**Status**: Implemented

**Input**: User description: "Нужен backend endpoint, через который frontend загружает фото чека, система распознаёт его, возвращает пользователю draft с позициями и категориями, а после редактирования подтверждает расход."

## User Scenarios & Testing

### User Story 1 - Распознать фотографию чека (Priority: P1)

Авторизованный пользователь загружает одну фотографию чека. Backend проверяет файл, передаёт изображение через внутренний recognition provider, сохраняет структурированный `ExpenseDraft` и возвращает его frontend.

**Why this priority**: Это основной входной сценарий Shopping Tracker.

**Independent Test**: Авторизованный API-тест загружает fixture изображения через fake provider и получает draft со структурированными данными и предупреждениями.

**Acceptance Scenarios**:

1. **Given** авторизованный пользователь и корректный JPG, PNG или WebP не больше 10 MiB и 20 megapixels, **When** он отправляет `POST /api/shopping-tracker/expense-drafts/parse`, **Then** система создаёт draft со статусом `awaiting_confirmation` и возвращает его идентификатор и payload.
2. **Given** пользователь не авторизован, **When** он отправляет запрос на parse, **Then** система отвечает `401` и не вызывает recognition provider.
3. **Given** файл отсутствует, имеет неподдерживаемый фактический формат или превышает лимит, **When** он отправляется на parse, **Then** система отвечает ошибкой валидации и не вызывает provider.
4. **Given** provider вернул невалидный результат, упал или превысил timeout, **When** parse завершается, **Then** draft получает статус `failed`, а frontend получает безопасную структурированную ошибку без исходного ответа provider.
5. **Given** обработка завершилась, **When** запрос закончился успешно или с ошибкой, **Then** временные байты/файл изображения удаляются и изображение не сохраняется в `ExpenseDraft`.

### User Story 2 - Просмотреть и изменить draft (Priority: P1)

Пользователь получает draft, просматривает распознанные данные и исправляет их до подтверждения.

**Why this priority**: Распознавание не является источником истины; пользователь должен проверить данные перед сохранением расхода.

**Independent Test**: API-тест получает draft своим владельцем, изменяет разрешённые поля и проверяет, что изменения сохранены только в его draft.

**Acceptance Scenarios**:

1. **Given** draft принадлежит пользователю, **When** пользователь вызывает `GET /api/shopping-tracker/expense-drafts/:id`, **Then** система возвращает draft и его warnings.
2. **Given** draft принадлежит другому пользователю или не существует, **When** выполняется GET или PATCH, **Then** система отвечает `404` без раскрытия существования чужого draft.
3. **Given** draft имеет статус `awaiting_confirmation`, **When** пользователь отправляет допустимые исправления через `PATCH /api/shopping-tracker/expense-drafts/:id`, **Then** система валидирует и сохраняет обновлённый payload.
4. **Given** draft истёк, отменён или подтверждён, **When** пользователь пытается его изменить, **Then** система отклоняет изменение с понятным кодом конфликта.
5. **Given** в payload указана неизвестная или неактивная категория, **When** пользователь сохраняет draft, **Then** система отклоняет запрос с кодом `CATEGORY_NOT_FOUND`; frontend передаёт стабильный `categoryCode`, а не произвольный UUID.

GET возвращает принадлежащий пользователю draft с любым сохранённым статусом, включая `failed`, `expired` и `confirmed`; ограничения на изменение и подтверждение применяются отдельно.

### User Story 3 - Подтвердить draft как расход (Priority: P1)

Пользователь подтверждает проверенный draft. Backend создаёт `Expense` и `ExpenseItem` в одной транзакции.

**Why this priority**: Только подтверждённые данные должны попадать в историю и будущую аналитику.

**Independent Test**: API-тест подтверждает draft, проверяет созданные expense/items, затем повторяет подтверждение и убеждается, что второй расход не создаётся.

**Acceptance Scenarios**:

1. **Given** draft принадлежит пользователю, имеет статус `awaiting_confirmation`, не истёк и содержит валидный payload, **When** пользователь вызывает `POST /api/shopping-tracker/expense-drafts/:id/confirm`, **Then** система транзакционно создаёт `Expense` и все `ExpenseItem`, связывает draft с расходом и переводит draft в `confirmed`.
2. **Given** draft уже подтверждён, **When** пользователь повторяет confirm, **Then** система возвращает ранее созданный расход и не создаёт дубликат.
3. **Given** payload невалиден, отсутствует категория или отсутствует итоговая сумма, **When** выполняется confirm, **Then** система отклоняет запрос и не создаёт частичный расход.
4. **Given** ошибка возникает во время создания расхода или позиций, **When** транзакция завершается, **Then** ни расход, ни его позиции не остаются частично сохранёнными.
5. **Given** draft принадлежит другому пользователю, **When** выполняется confirm, **Then** система отвечает `404`.

## Edge Cases

- Запрос должен содержать ровно один файл.
- Проверяется фактический формат файла, а не только расширение или заявленный MIME type.
- Ограничиваются размер файла и максимальные размеры изображения.
- Превышение timeout provider не должно оставлять draft в бесконечном `processing`.
- Прямой вызов provider с frontend запрещён; API-ключи не должны попадать в браузер.
- Payload draft считается недоверенным и повторно валидируется на PATCH и confirm.
- Provider нормализует неизвестную категорию в `other`; неизвестный или неактивный `categoryCode`, присланный пользователем в PATCH/confirm, отклоняется.
- Оригинальное изображение и необезличенный provider response не пишутся в обычные логи.
- Повторный confirm должен быть безопасен при двойном клике и сетевом retry.

## Requirements

### Functional Requirements

- **FR-001**: System MUST expose an authenticated multipart endpoint `POST /api/shopping-tracker/expense-drafts/parse`.
- **FR-002**: The parse endpoint MUST accept exactly one JPG, PNG, or WebP image and reject unsupported, oversized, malformed, or dimensionally unsafe files before recognition. Defaults are 10 MiB per file and 20 megapixels; both limits MUST be configurable by backend environment.
- **FR-003**: System MUST process the image through an internal recognition-provider boundary rather than coupling controllers to a concrete OCR/AI vendor.
- **FR-004**: The first implementation MUST include a deterministic fake provider for automated tests; a real external provider is out of scope.
- **FR-005**: On successful recognition, system MUST persist an owner-scoped `ExpenseDraft` with status `awaiting_confirmation`, schema version, payload, warnings, and expiry time.
- **FR-006**: System MUST guarantee that image bytes or image paths are not persisted in the database and are cleaned after processing.
- **FR-007**: System MUST expose owner-scoped GET for existing drafts and owner-scoped PATCH only for drafts in `awaiting_confirmation`.
- **FR-008**: PATCH MUST validate the complete resulting payload, not only changed fields, and MUST reject unknown or inactive `categoryCode` values.
- **FR-009**: System MUST expose owner-scoped `POST /api/shopping-tracker/expense-drafts/:id/confirm`.
- **FR-010**: Confirm MUST validate the final payload, require a valid category and total amount, and create `Expense` plus `ExpenseItem` records transactionally.
- **FR-011**: Confirm MUST be idempotent for a previously confirmed draft and return the already-created expense, including when two confirmation requests race.
- **FR-012**: Expired, cancelled, failed, or confirmed drafts MUST NOT be editable or newly confirmed.
- **FR-013**: Foreign draft ids MUST return a non-disclosing `404` for GET, PATCH, and confirm.
- **FR-014**: Provider errors, timeouts, and invalid provider output MUST map to stable API error codes without exposing secrets or raw provider responses.
- **FR-015**: The implementation MUST reuse the existing session authentication, Express error handling, Prisma client, Zod validation, and OpenAPI composition patterns.
- **FR-016**: This feature MUST NOT add a real OCR/AI provider, permanent image storage, a queue, Redis, a frontend page, or a Product catalog.

### Draft Payload Contract

The editable payload uses decimal values as strings and stable category codes:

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
      "amount": "129.90",
      "source": "recognized"
    }
  ]
}
```

`amount` is required and non-negative with two fractional digits. `items` may be empty. `categoryCode` is required for the expense and every item; unknown values are represented by `other`.

PATCH replaces the complete payload. It may add, remove, or reorder items, with a maximum of 500 items. Text lengths and decimal precision must not exceed the corresponding persistence limits. `source` is response/provider metadata and is not accepted as a client-controlled PATCH field. Items from an unedited provider result are stored as `recognized`; after any successful PATCH, all resulting items are stored as `corrected`. `manual` is reserved for a future manual-expense API.

## Key Entities

- **ExpenseDraft**: Existing temporary server-side record that owns the parsed payload until confirmation or expiry.
- **RecognitionProvider**: Internal boundary that converts an image into a normalized recognition result; the first implementation uses a deterministic fake.
- **Expense**: Existing confirmed expense created by the confirm operation.
- **ExpenseItem**: Existing confirmed line items created transactionally from the final draft payload.

## Success Criteria

### Measurable Outcomes

- **SC-001**: An authenticated fixture upload produces a draft response with a valid payload in the API integration test.
- **SC-002**: Unauthenticated, malformed, unsupported, oversized, and multi-file uploads are rejected before the provider is called.
- **SC-003**: A user can GET only their own draft and PATCH only their own `awaiting_confirmation` draft; foreign draft ids do not reveal existence.
- **SC-004**: Confirm creates exactly one expense and the expected number of items, even when confirm is retried.
- **SC-005**: Failed recognition and failed confirmation leave no image persisted and no partial expense data.
- **SC-006**: Two concurrent confirmation requests for the same draft result in one expense and two successful or equivalent responses, with no duplicate expense.
- **SC-007**: The backend type check, focused API tests, full backend test suite, and OpenAPI generation pass.

## Assumptions

- The existing `requireAuth` middleware is used; no second auth mechanism is introduced.
- Parse is synchronous for this first API slice. A queue or polling model is deferred until measured latency requires it.
- The provider receives an in-memory buffer or private temporary file and does not receive a public URL.
- The first API supports one image per request and one currency (`RUB`) in the recognition payload.
- Image limits default to 10 MiB and 20 megapixels and are configurable through backend environment variables.
- Draft TTL defaults to 24 hours from creation and is configurable through backend environment variables.
- The editable payload limits `merchantName` to 200 characters, `description` to 500, item names to 300, units to 20, quantity to 3 fractional digits, and monetary values to 2 fractional digits.
- The fake provider returns a payload using category codes; the service resolves active category codes to database ids only during PATCH/confirm persistence.
- The existing `ExpenseDraft` TTL fields are used; cleanup scheduling is a separate maintenance task.
- The frontend will consume this API later; this task has no React code.
