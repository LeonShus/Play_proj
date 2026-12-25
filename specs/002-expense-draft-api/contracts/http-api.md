# HTTP Contract: Expense Draft API

Base path: `/api/shopping-tracker/expense-drafts`

All operations require the existing session cookie.

## Parse

```http
POST /parse
Content-Type: multipart/form-data
```

Form field:

```text
file: one JPG, PNG, or WebP image
```

Success: `201` with `{ draft }`.

The returned payload uses decimal strings and `categoryCode` values. The default
limits are one file, 10 MiB, 20 megapixels, and a 24-hour draft TTL.

## Get

```http
GET /:id
```

Success: `200` with `{ draft }`.

Missing or foreign: `404` with the existing error envelope.

## Edit

```http
PATCH /:id
Content-Type: application/json
```

The body contains the complete editable draft payload and replaces the previous
payload. Items may be added, removed, or reordered; at most 500 items are
accepted. A payload includes
`spentAt`, `currency`, `amount`, `categoryCode`, and an `items` array; item
amounts and quantities are decimal strings, and item categories use
`categoryCode`. Server-controlled fields
such as `id`, `userId`, `status`, `expiresAt`, and `expenseId` are not accepted.
The item `source` field is also server-controlled.

Success: `200` with `{ draft }`.

## Confirm

```http
POST /:id/confirm
```

First success: `201` with `{ expense, draft }`.

Idempotent repeat: `200` with the already-created `{ expense, draft }`.

Common error codes:

```text
401 UNAUTHENTICATED
400 FILE_REQUIRED / INVALID_MULTIPART / INVALID_DRAFT_PAYLOAD
413 FILE_TOO_LARGE / IMAGE_TOO_LARGE
404 DRAFT_NOT_FOUND
409 DRAFT_STATE_CONFLICT / DRAFT_EXPIRED
422 UNSUPPORTED_FILE_TYPE / CATEGORY_NOT_FOUND / INVALID_RECOGNITION_RESULT
502 RECOGNITION_FAILED
504 RECOGNITION_TIMEOUT
```
