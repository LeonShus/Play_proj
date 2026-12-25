# Implementation Plan: Expense Draft API

**Branch**: `002-expense-draft-api` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

Implement the backend API vertical slice for parsing, reviewing, editing, and confirming expense drafts. The API will use the existing session auth, Express composition, Zod validation, Prisma models, and error handler. Recognition will be behind a provider interface with a deterministic fake implementation; no external OCR/AI provider or frontend is added.

## Technical Context

**Language/Version**: TypeScript, Node.js LTS

**Primary Dependencies**: Express 5.3.0, Prisma 7.10.1, Zod 4.6.7, existing Supertest/Vitest stack, a small multipart parser with memory-backed or bounded temporary-file handling, and an image inspection utility for actual format/dimension checks

**Storage**: Existing PostgreSQL `ExpenseDraft`, `Expense`, `ExpenseItem`, and `Category` models; no image persistence

**Testing**: Vitest + Supertest API tests with a fake recognition provider; Prisma-backed transaction and ownership tests

**Target Platform**: Existing backend service

**Project Type**: Backend web API module

**Performance Goals**: Reject invalid files before provider invocation; default limits of 10 MiB and 20 megapixels; default draft TTL of 24 hours; bound request body, provider timeout, and recognition concurrency; no queue in this slice

**Constraints**: Synchronous parse for the first slice, one image per request, authenticated access, provider-independent business logic, no external provider, no frontend

**Scale/Scope**: One user-facing draft flow; no history/list/analytics endpoints

## Constitution Check

- Specs Before Implementation: PASS — this plan follows the reviewed draft API spec.
- Existing Architecture: PASS — code lives under `backend/src/modules/shopping-tracker` and is connected through `backend/src/routes/index.ts`.
- Testable Contracts: PASS — Zod/OpenAPI schemas and Supertest scenarios cover the API boundary.
- Security and Data Minimization: PASS — auth, owner checks, bounded uploads, cleanup, and non-disclosing 404s are required.
- Evidence Before Scale: PASS — fake provider and synchronous flow avoid premature external infrastructure.
- Simple, Reversible Changes: PASS — one provider boundary, one fake provider, and no new persistence tables.

## Project Structure

```text
backend/src/modules/shopping-tracker/
├── controllers/
│   └── expense-draft.controller.ts
├── providers/
│   ├── fake-receipt-recognition.provider.ts
│   └── receipt-recognition.provider.ts
├── routes/
│   └── expense-draft.routes.ts
├── schemas/
│   └── expense-draft.schema.ts
├── services/
│   └── expense-draft.service.ts
└── index.ts

backend/src/routes/index.ts
backend/src/openapi/document.ts
backend/tests/expense-draft-api.test.ts
```

The multipart parser and file validation helper may be placed under the module's services or a module-local `lib/` only if the selected package requires a dedicated adapter. No shared upload utility is introduced yet.

## API Contract Decisions

- `POST /api/shopping-tracker/expense-drafts/parse` returns `201` with the draft on success.
- `GET /api/shopping-tracker/expense-drafts/:id` returns `200` for the owner and `404` for missing/foreign drafts.
- `PATCH /api/shopping-tracker/expense-drafts/:id` accepts the complete editable draft payload and returns `200` with the updated draft.
- `POST /api/shopping-tracker/expense-drafts/:id/confirm` returns `201` on first confirmation and `200` with the same expense on an idempotent retry.
- Invalid input returns the existing validation error format; state conflicts use a stable conflict code; provider failures do not expose raw provider output.
- The parse controller creates or updates the draft around provider execution so failed processing has a bounded, inspectable state without retaining the image.
- Category references in API payloads are stable `categoryCode` strings. Services resolve them to active `Category.id` values before writing relational rows. The fake provider uses the currently seeded `other` category; expanding the system category set is a separate task.
- Unknown or inactive category codes are rejected with `CATEGORY_NOT_FOUND`; the API does not silently reclassify PATCH/confirm input.
- Item `source` is server-controlled: provider output starts as `recognized`; after any successful PATCH, resulting items are stored as `corrected`; `manual` is reserved for a future manual-entry API.
- PATCH is a full replacement of the editable payload and may add, remove, or reorder up to 500 items. Item identity is positional in this slice; a future catalog/edit-history feature may add stable item ids.

## Provider Boundary

The provider input is a validated image buffer plus metadata. The provider result is normalized into the draft payload shape before persistence. The fake provider returns a deterministic fixture result and can be configured to return invalid output or throw a timeout/error for negative tests.

The provider result is stored as `recognized`. If the user successfully PATCHes the draft, the confirmation service stores the resulting items as `corrected`; the `manual` item source is reserved for a future manual-entry API.

## Confirmation Transaction

The service must load the draft with an owner and state predicate, return the existing linked expense when already confirmed, and otherwise create the `Expense` and nested `ExpenseItem` records in one Prisma transaction. It then updates the draft to `confirmed` with `expenseId` and `confirmedAt`. The implementation must handle concurrent confirmation requests using an atomic state transition or serializable transaction/retry so a retry cannot create another expense.

## Verification

1. Run Prisma/client and TypeScript checks.
2. Run focused API tests with fake provider.
3. Generate OpenAPI and verify the four operations are present.
4. Run the full backend test suite.
