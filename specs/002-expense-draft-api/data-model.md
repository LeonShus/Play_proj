# Data Model Impact: Expense Draft API

No new database tables are introduced.

## Existing `ExpenseDraft` usage

- `status=processing` while the provider is running.
- `payload=null` while processing or after failure.
- `status=awaiting_confirmation` after a valid provider result is normalized and saved.
- `payload` contains the complete editable draft contract. Decimal fields are strings and category references are stable `categoryCode` values.
- `warnings` contains non-fatal recognition or validation warnings.
- `expiresAt` is checked by the service before PATCH and confirm; a past draft is treated as expired and cannot transition to confirmation.
- Draft TTL defaults to 24 hours from creation; GET may display an expired draft, but PATCH and confirm must reject it.
- `status=confirmed`, `expenseId`, and `confirmedAt` are written after successful confirmation.

## Existing `Expense` creation

On confirmation, the service maps the final draft payload to:

- one `Expense` with the total amount, date, currency, merchant, source, and root category;
- zero or more `ExpenseItem` records with names, quantities, units, amounts, categories, and source `RECOGNIZED` for an untouched provider result or `CORRECTED` after a successful PATCH.

No photo, provider response, or raw OCR text is copied into these tables.
