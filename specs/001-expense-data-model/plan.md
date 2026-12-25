# Implementation Plan: Expense Data Model

**Branch**: `001-expense-data-model` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

Add the first Shopping Tracker persistence foundation to the existing backend: `Expense`, `ExpenseItem`, `Category`, and `ExpenseDraft` Prisma models plus a migration and backend tests. The model stores confirmed expenses and temporary structured drafts, but never stores receipt images. The existing `User`, auth tables, Prisma client setup, and public application structure remain unchanged.

## Technical Context

**Language/Version**: TypeScript, Node.js LTS

**Primary Dependencies**: Prisma 7.10.1, PostgreSQL, Vitest

**Storage**: Existing PostgreSQL database and existing Prisma schema/migrations

**Testing**: Vitest with Prisma-backed integration tests where database access is available; Prisma validation and migration checks

**Target Platform**: Existing backend service

**Project Type**: Backend web service persistence layer

**Performance Goals**: Owner-scoped lookup by `userId`, draft expiry lookup by `expiresAt`, and expense date filtering supported by indexes

**Constraints**: No image persistence, no new queue or storage service, exact decimal money types, no changes to auth behavior, no Product catalog in this migration

**Scale/Scope**: Initial schema foundation for one Shopping Tracker module; no API or frontend in this task

## Constitution Check

- Specs Before Implementation: PASS — this plan is derived from the approved feature scope.
- Existing Architecture: PASS — changes remain in the existing Prisma schema and backend tests; no global refactor.
- Testable Contracts: PASS — schema constraints, relations, indexes, and migration behavior are testable.
- Security and Data Minimization: PASS — drafts are owner-scoped and contain no image storage fields.
- Evidence Before Scale: PASS — no queue, Redis, S3, microservice, or speculative Product catalog.
- Simple, Reversible Changes: PASS — four focused models and one migration.

## Project Structure

### Documentation

```text
specs/001-expense-data-model/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── tasks.md
```

### Source Code

```text
backend/
├── prisma/
│   ├── schema.prisma
│   └── migrations/<timestamp>_add_expense_data_model/migration.sql
└── tests/
    └── expense-data-model.test.ts
```

**Structure Decision**: The first task is persistence-only, so the models stay in the existing shared Prisma schema. No module services, routes, controllers, or frontend files are created until the next specification covers the draft/confirmation API.

## Data Model Decisions

- `Expense` is the generic root entity for all future expense types, not only receipts.
- `ExpenseItem` is optional and stores a historical snapshot of a recognized or manually entered line. It stores the final line amount only; discounts are out of scope.
- `Expense.categoryId` is required; a mixed expense uses `other` at the root while each confirmed `ExpenseItem.categoryId` stores its more specific category.
- `ExpenseDraft.payload` and `warnings` use JSONB because the recognition contract is still evolving; `payload` is nullable while processing or after failure, and application-level Zod validation will be added with the recognition API.
- `ExpenseDraft.expenseId` is nullable and unique, with `SetNull` on expense deletion, to support idempotent confirmation in the future service.
- `Category` contains shared system categories in this migration and uses soft deactivation rather than deletion so historical rows retain valid references. Its expense/item relations use restrictive delete behavior. User-owned categories are deferred.
- The migration sequence inserts the stable `other` category required for unknown confirmed items without editing an already-applied schema migration.
- Expense soft deletion is deferred; `deletedAt` is not part of this migration.
- `Product` is deliberately deferred; `ExpenseItem` stores normalized names without requiring a catalog record.

## Migration and Verification Strategy

1. Add Prisma models and relations without modifying existing auth models.
2. Validate Prisma schema and generate the client.
3. Create and inspect the SQL migration.
4. Run backend type checks and the focused persistence tests.
5. Run the existing backend test suite to detect regressions.
