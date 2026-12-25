# Research: Expense Data Model

## Existing Repository Findings

- `User`, `Session`, and `PasswordResetToken` already exist in `backend/prisma/schema.prisma`.
- Prisma is already configured as the project ORM; introducing Drizzle or a second database layer is unnecessary.
- The backend uses PostgreSQL, UUID identifiers, strict TypeScript, Vitest, and API tests.
- User ownership is represented by relations to `User`; the new models should reuse that pattern.
- The current project has no receipt upload or image storage implementation, so this task must not invent one.

## Decisions

### Expense rather than Receipt as the root

The product direction includes rent, internet, household costs, and other non-receipt expenses. `Expense` is therefore the stable business entity; a receipt photo is only one input source.

### No Product table in the first migration

The first release does not need SKU-level identity, brand matching, barcode matching, or price history. `ExpenseItem.originalName` and `normalizedName` preserve enough information for future catalog work without blocking persistence.

### Draft JSON without image storage

The user needs a multi-request edit/confirm flow, so the structured recognition result needs temporary persistence. The original image does not need to survive parsing and is intentionally absent from the model.

### Exact decimal amounts

All monetary database columns use PostgreSQL decimal/numeric types. Quantity and unit price also use decimal types where fractional values are possible.

### Soft category deactivation

Categories are referenced by historical data. Deactivation is safer than physical deletion and allows old analytics to remain interpretable.
