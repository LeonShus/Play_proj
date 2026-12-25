# Tasks: Expense Data Model

**Input**: Design documents from `/specs/001-expense-data-model/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`

## Phase 1: Schema and migration

- [x] T001 Update `backend/prisma/schema.prisma` with `Expense`, `ExpenseItem`, `Category`, and `ExpenseDraft` models, enums, relations, decimal fields, ownership indexes, and cascade rules.
- [x] T002 Run Prisma validation and generate the client; resolve any relation or generated-type issues without editing generated files manually.
- [x] T003 Create the Prisma migration `backend/prisma/migrations/<timestamp>_add_expense_data_model/migration.sql` and inspect that it creates only the approved tables, enums, indexes, and foreign keys.
- [x] T004 Insert the initial system `other` category with a stable code as part of the migration sequence, because confirmed unknown items require a valid category.

## Phase 2: Persistence verification

- [x] T005 Add `backend/tests/expense-data-model.test.ts` covering creation of an owner-scoped expense without items and an expense with multiple items.
- [x] T006 Add tests covering exact decimal persistence, category hierarchy, draft nullable payload/warnings, TTL fields, `other` availability, and the unique `expenseId` confirmation link.
- [x] T007 Add tests covering user ownership relations, expense/item cascade behavior, draft `expenseId` SetNull behavior, and the agreed category retention policy.
- [x] T008 Run `pnpm check`, the focused test file, and the full backend test suite; record results in the implementation handoff.

## Scope guard

- [x] T009 Confirm that no upload endpoint, OCR provider, image storage, frontend code, `Product` table, analytics query, or auth refactor was added by this task.
