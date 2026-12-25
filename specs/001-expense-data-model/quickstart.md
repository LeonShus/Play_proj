# Quickstart: Expense Data Model

## Verify the schema

From the repository root:

```bash
cd backend
pnpm db:validate
pnpm db:generate
```

## Apply the migration locally

```bash
cd backend
pnpm db:migrate
```

## Run focused tests

```bash
cd backend
pnpm test -- expense-data-model.test.ts
```

## Run the full backend verification

```bash
cd backend
pnpm check
pnpm test
```

The migration must not require an image file, OCR provider, API key, frontend, or new service.
