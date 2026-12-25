# Research: Expense Draft API

## Existing Repository Findings

- `requireAuth` already resolves the current user from the session cookie and should guard every draft endpoint.
- `backend/src/routes/index.ts` is the route composition point.
- Zod schemas and `zod-openapi` are already used for API contracts.
- Prisma models and migrations for `Expense`, `ExpenseItem`, `Category`, and `ExpenseDraft` already exist.
- Error responses are normalized by the existing error middleware.
- There is no multipart parser or image-recognition provider in the backend yet.

## Decisions

### Synchronous first slice

The first endpoint waits for recognition and returns a completed draft. It avoids introducing a queue before latency and concurrency are measured. The existing draft status still represents processing and failure states for provider errors.

### Fake provider before real provider

The API contract, validation, ownership, cleanup, and confirmation transaction can be tested without selecting a paid vendor. A deterministic fake provider also allows tests for invalid output, timeout, and provider failure.

### No image persistence

The request is processed from a bounded buffer or private temporary file. The file is deleted in success and failure paths. The draft stores only structured payload and warnings.

### Full-payload PATCH

PATCH accepts the complete editable draft payload rather than arbitrary JSON merge operations. This keeps validation deterministic and avoids accepting fields that the confirmation flow cannot persist.

### Category codes in the API payload

The draft contract uses stable `categoryCode` values rather than database UUIDs. Recognition and frontend payloads remain independent of database identifiers; the service resolves codes to active `Category` rows before PATCH persistence or confirmation.

The current database seeds only `other`, so the fake provider uses `other` for its deterministic fixture. A richer system category seed is intentionally separate from this API slice.

### Concurrent confirmation

The unique `ExpenseDraft.expenseId` constraint is necessary but not sufficient by itself to define the request behavior. The confirmation service must also use an atomic state transition or a serializable transaction with a bounded retry, and the API tests must exercise two simultaneous confirmation requests.

### Full replacement and item source

The PATCH body replaces the complete payload and uses array position rather than a persistent item id. This is sufficient for the first review form, where items are not yet linked to a product catalog. The API does not trust a client-provided source value: an untouched provider result produces `recognized` items, while any successfully edited draft produces `corrected` items. Manual items belong to a future manual-entry flow.

## Deferred Decisions

- Real OCR/vision provider and model.
- Exact multipart package, selected during implementation after checking current project compatibility and bounded-file behavior.
- Async queue/polling if synchronous measurements fail the agreed latency target.
- Draft cleanup scheduler.
- Frontend implementation.
