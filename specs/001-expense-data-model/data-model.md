# Data Model: Expense Data Model

## `Expense`

| Field | Type | Nullability | Notes |
|---|---|---:|---|
| `id` | UUID | required | Primary key |
| `userId` | UUID | required | Owner; FK to `User` with cascade delete |
| `categoryId` | UUID | required | Overall category; mixed or unknown expenses use `other`; category deletion is restricted |
| `amount` | NUMERIC(12,2) | required | Exact total amount |
| `currency` | CHAR(3) | required | ISO-style code, initially `RUB` |
| `spentAt` | DATE | required | Date when expense occurred |
| `merchantName` | VARCHAR(200) | optional | Store, provider, or recipient |
| `description` | VARCHAR(500) | optional | User-entered description |
| `source` | enum | required | `receipt_photo` or `manual` |
| `createdAt` | TIMESTAMP | required | Creation time |
| `updatedAt` | TIMESTAMP | required | Last update time |

Indexes: `(userId, spentAt)`, `(userId, createdAt)`, `(categoryId)`.

## `ExpenseItem`

| Field | Type | Nullability | Notes |
|---|---|---:|---|
| `id` | UUID | required | Primary key |
| `expenseId` | UUID | required | FK to `Expense` with cascade delete |
| `categoryId` | UUID | required | FK to `Category` with restrictive delete behavior; unknown items use `other` |
| `originalName` | VARCHAR(300) | required | Original OCR or manual name |
| `normalizedName` | VARCHAR(300) | optional | Coarse normalized name such as `Молоко` |
| `quantity` | NUMERIC(12,3) | optional | Supports weighted goods |
| `unit` | VARCHAR(20) | optional | `pcs`, `kg`, `l`, and future units |
| `unitPrice` | NUMERIC(12,2) | optional | Price per unit when known |
| `amount` | NUMERIC(12,2) | required | Final line amount |
| `position` | INTEGER | required | Original order, starting at zero or one consistently |
| `source` | enum | required | `recognized`, `manual`, or `corrected` |
| `createdAt` | TIMESTAMP | required | Creation time |
| `updatedAt` | TIMESTAMP | required | Last update time |

Indexes: `(expenseId, position)`, `(categoryId)`, `(normalizedName)` if needed after measurement.

## `Category`

| Field | Type | Nullability | Notes |
|---|---|---:|---|
| `id` | UUID | required | Primary key |
| `code` | VARCHAR(80) | required | Stable identifier such as `other` or `food.dairy` |
| `name` | VARCHAR(120) | required | Display name |
| `parentId` | UUID | optional | Self-reference for hierarchy with restrictive delete behavior |
| `isActive` | BOOLEAN | required | Hides category without breaking history |
| `sortOrder` | INTEGER | required | Display ordering |
| `createdAt` | TIMESTAMP | required | Creation time |
| `updatedAt` | TIMESTAMP | required | Last update time |

Constraints: category codes are globally unique; the migration sequence inserts the stable `other` category; a category cannot be its own parent; physical category deletion is restricted and deactivation is used instead. User-owned categories are deferred.

## `ExpenseDraft`

| Field | Type | Nullability | Notes |
|---|---|---:|---|
| `id` | UUID | required | Primary key |
| `userId` | UUID | required | Owner; FK to `User` with cascade delete |
| `status` | enum | required | `processing`, `awaiting_confirmation`, `confirmed`, `cancelled`, `failed`, `expired` |
| `source` | enum | required | Initially `receipt_photo` |
| `payload` | JSONB | optional | Structured parsed draft, not an image; required before confirmation |
| `warnings` | JSONB | required | Structured warnings, default empty array |
| `schemaVersion` | VARCHAR(30) | required | Version of the draft payload contract |
| `attempts` | INTEGER | required | Processing attempt count, default zero |
| `errorCode` | VARCHAR(100) | optional | Sanitized machine-readable failure code |
| `expiresAt` | TIMESTAMP | required | TTL boundary |
| `expenseId` | UUID | optional | Unique link to confirmed `Expense`; set null if the expense is deleted |
| `confirmedAt` | TIMESTAMP | optional | Confirmation time |
| `createdAt` | TIMESTAMP | required | Creation time |
| `updatedAt` | TIMESTAMP | required | Last update time |

Indexes: `(userId, status)`, `(userId, expiresAt)`, `(expiresAt)`.

The database stores the owner and expiry data; future API/service code must enforce owner access, expiry, and confirmation transitions.

## Deferred `Product`

No table in this migration. Later, `ExpenseItem.productId` may reference a coarse-grained canonical product group such as `Молоко`; it must not replace the historical name or amount stored on `ExpenseItem`.
