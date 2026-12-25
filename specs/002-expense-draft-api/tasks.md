# Tasks: Expense Draft API

**Input**: Design documents from `/specs/002-expense-draft-api/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/http-api.md`

## Phase 1: API foundation

- [x] T001 Add a module entry point and route composition under `backend/src/modules/shopping-tracker/`, then connect it from `backend/src/routes/index.ts`.
- [x] T002 Add the selected bounded multipart parser and image inspection dependencies, configure one-file upload handling, and enforce configurable 10 MiB/20 megapixel defaults without persistent image storage.
- [x] T003 Add `backend/src/modules/shopping-tracker/providers/receipt-recognition.provider.ts` with the provider input/result contract and a deterministic fake provider.
- [x] T004 Add Zod schemas for parse response, draft payload, warnings, GET/PATCH/confirm responses, and stable API errors.

## Phase 2: Parse and draft lifecycle

- [x] T005 Implement `POST /api/shopping-tracker/expense-drafts/parse` with `requireAuth`, actual image validation, draft creation, provider invocation, timeout/error mapping, and cleanup in all paths.
- [x] T006 Implement owner-scoped `GET /api/shopping-tracker/expense-drafts/:id` with non-disclosing 404 behavior.
- [x] T007 Implement owner-scoped `PATCH /api/shopping-tracker/expense-drafts/:id` as a full payload replacement with up to 500 items, stable `categoryCode` validation against active categories, server-controlled item source values, state checks, and updated warnings/payload persistence.

## Phase 3: Confirmation

- [x] T008 Implement `POST /api/shopping-tracker/expense-drafts/:id/confirm` with expiry/state/ownership checks and a single Prisma transaction creating `Expense` and `ExpenseItem` records.
- [x] T009 Make confirmation idempotent for an already confirmed draft and prevent duplicate expense creation under repeated or concurrent requests using an atomic transition or serializable transaction/retry.
- [x] T010 Map provider, validation, missing category, expired draft, and transaction failures to the existing error envelope without exposing raw provider output.

## Phase 4: Tests and contract verification

- [x] T011 Add `backend/tests/expense-draft-api.test.ts` for authentication, valid parse, malformed/unsupported/oversized/multi-file uploads, provider errors, and image cleanup.
- [x] T012 Add tests for owner-scoped GET/PATCH, full replacement with add/remove/reorder items, payload length/precision limits, inactive/unknown categories, expired/confirmed states, and non-disclosing foreign draft behavior.
- [x] T013 Add tests for transactional confirmation, item creation, idempotent retry, concurrent confirmation, and rollback on invalid/failed confirmation.
- [x] T014 Add the four operations to `backend/src/openapi/document.ts`, regenerate `backend/openapi/openapi.json`, and verify the generated contract.
- [x] T015 Run `pnpm check`, focused tests, OpenAPI generation, and the full backend test suite.

## Scope guard

- [x] T016 Confirm that no real OCR/AI provider, frontend page, permanent image storage, queue, Redis, `Product` model, or analytics endpoint was added.
