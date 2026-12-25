# Quickstart: Expense Draft API

From the repository root:

```bash
cd backend
pnpm check
pnpm test -- expense-draft-api.test.ts
pnpm openapi:generate
pnpm test
```

The focused tests use the fake recognition provider and do not call a real OCR or AI service.
