# Feature Specification: Expense Data Model

**Feature Branch**: `001-expense-data-model`

**Created**: 2026-12-23

**Status**: Implemented

**Input**: User description: "Создать backend-таблицы для хранения общих расходов пользователя, их позиций, категорий и временных черновиков, полученных после распознавания фотографии чека."

## User Scenarios & Testing

### User Story 1 - Сохранение подтверждённого расхода (Priority: P1)

Система должна иметь основу для сохранения подтверждённого расхода пользователя с итоговой суммой и опциональными деталями позиций.

**Why this priority**: Это основная бизнес-сущность, на которой в дальнейшем будут строиться история и аналитика расходов.

**Independent Test**: Создать расход для существующего пользователя, проверить его сумму, владельца, категорию и возможность получить его позиции.

**Acceptance Scenarios**:

1. **Given** существующий пользователь, **When** расход сохраняется, **Then** он связан только с этим пользователем и содержит точную десятичную сумму.
2. **Given** расход с несколькими позициями, **When** позиции сохраняются, **Then** каждая позиция принадлежит только своему расходу и сохраняет название, сумму, количество и категорию.
3. **Given** расход без детализации, **When** он сохраняется, **Then** расход может существовать без `ExpenseItem`.

### User Story 2 - Временный черновик распознавания (Priority: P1)

Система должна временно хранить результат распознавания до подтверждения пользователем, не сохраняя фотографию чека.

**Why this priority**: Пользователь должен иметь возможность отредактировать распознанные данные и не потерять их между запросами.

**Independent Test**: Создать черновик для пользователя и проверить сохранение владельца, статуса, JSON-результата и срока действия на уровне persistence-модели.

**Acceptance Scenarios**:

1. **Given** черновик распознавания, **When** он создаётся, **Then** в нём хранится только структурированный результат и отсутствует поле для изображения.
2. **Given** черновик одного пользователя, **When** будущий owner-scoped запрос формируется, **Then** в нём может использоваться сохранённый `userId` для ограничения выборки.
3. **Given** черновик с истёкшим `expiresAt`, **When** будущий confirmation-service проверяет его, **Then** срок действия доступен для запрета подтверждения.
4. **Given** черновик уже связан с расходом, **When** будущий confirmation-service повторяет операцию, **Then** уникальная связь `expenseId` позволяет обнаружить уже подтверждённый draft.

### User Story 3 - Общая категоризация расходов (Priority: P1)

Система должна хранить общие категории расходов, включая иерархию и безопасное скрытие устаревших категорий. Пользовательские категории не входят в эту задачу.

**Why this priority**: Категории нужны для фильтрации и будущей аналитики как всего расхода, так и отдельных позиций.

**Independent Test**: Создать системную категорию и подкатегорию, проверить их связи и возможность деактивации без удаления исторических ссылок.

**Acceptance Scenarios**:

1. **Given** категория с родителем, **When** она сохраняется, **Then** связь с родительской категорией сохраняется.
2. **Given** системная категория `other`, **When** позиция не классифицирована, **Then** она может быть отнесена к этой категории.
3. **Given** категория использовалась в истории, **When** она выключается, **Then** исторические записи не теряют ссылку на неё.

## Edge Cases

- Сумма и денежные значения не должны храниться как floating point.
- Один расход может не иметь позиций; позиции не являются обязательными для ручного расхода.
- Один чек может содержать позиции из разных категорий.
- Временный черновик может истечь, быть отменён или завершиться ошибкой.
- У черновика может быть не более одной ссылки на подтверждённый расход; полная идемпотентность повторного подтверждения реализуется будущим confirmation-service.
- Удаление пользователя должно удалять его расходы и черновики каскадно, как и другие пользовательские данные проекта.
- Фотография, путь к фотографии и бинарное содержимое не входят в модель хранения.

## Requirements

### Functional Requirements

- **FR-001**: System MUST add an `Expense` entity owned by an existing `User`.
- **FR-002**: `Expense` MUST store an exact decimal total, currency, expense date, source, timestamps, merchant/description when provided, and a category.
- **FR-003**: System MUST add an `ExpenseItem` entity for optional line-item details belonging to an `Expense`.
- **FR-004**: `ExpenseItem` MUST preserve the original recognized name, optional normalized name, quantity and unit, optional unit price, exact final line amount, category, source, and display order.
- **FR-005**: System MUST add a hierarchical shared `Category` entity with stable globally unique codes. User-owned categories are future scope.
- **FR-006**: Categories MUST be deactivatable without deleting historical references.
- **FR-007**: System MUST add an `ExpenseDraft` entity owned by a `User` for temporary structured recognition results.
- **FR-008**: `ExpenseDraft` MUST store status, source, an optional validated-result payload, warnings, schema version, expiry time, timestamps, and an optional link to the confirmed `Expense`.
- **FR-009**: `ExpenseDraft` MUST NOT store image bytes, image URLs, or filesystem paths.
- **FR-010**: All user-owned records MUST have database relationships and indexes that support owner-scoped queries by the future API.
- **FR-011**: Money values MUST use exact decimal database types; floating-point database columns are not allowed.
- **FR-012**: The first migration MUST NOT add a `Product` catalog. `ExpenseItem.productId` is future scope and is not required for this feature.
- **FR-013**: The migration MUST preserve all existing auth tables and existing `User` behavior.

## Key Entities

- **Expense**: A confirmed user expense, including manual expenses and expenses imported from a receipt photo.
- **ExpenseItem**: Optional detailed line within an expense. It is a historical snapshot, not a canonical product catalog record.
- **Category**: A shared hierarchical grouping for expenses and line items. User-owned categories are future scope.
- **ExpenseDraft**: A temporary, owner-scoped structured recognition result awaiting user confirmation.

## Success Criteria

### Measurable Outcomes

- **SC-001**: The database migration applies successfully to a fresh database and to the existing development schema without modifying auth behavior.
- **SC-002**: A confirmed expense can be stored with zero, one, or many line items while preserving exact decimal amounts.
- **SC-003**: A draft can be stored with an owner, expiry timestamp, and a link to at most one confirmed expense; API-level owner and expiry enforcement are a separate task.
- **SC-004**: Database-level foreign keys and indexes prevent orphaned user-owned expenses, items, drafts, and categories.
- **SC-005**: Automated backend tests cover ownership relationships, decimal persistence, cascade behavior, draft expiry data, and the unique confirmation linkage.

## Assumptions

- Existing `User` remains the shared owner entity and is not moved into the Shopping Tracker module in this task.
- PostgreSQL and the existing Prisma 7 setup remain the persistence layer.
- The first supported currency is `RUB`, but the schema keeps a currency field for future extension.
- The first version uses a date without a required time zone for `spentAt`; time-of-day can be added later if needed.
- `other` is inserted as a stable system category by the migration sequence before user-facing confirmation flows are implemented.
- The first category version contains shared system categories only; user-created categories are a later feature.
- A confirmed `Expense` and every confirmed `ExpenseItem` always have a category; an unknown or mixed expense/item is assigned to `other`.
- `ExpenseDraft.payload` may be null while processing or after a failed parse and must be present before confirmation.
- `ExpenseDraft.expenseId` uses `SetNull` behavior if the linked expense is removed.
- Draft ownership, expiry enforcement, and idempotent confirmation are implemented by a later API/service task, not by the migration alone.
- Soft deletion of expenses is deferred until the history deletion behavior is specified.
- Draft cleanup and API endpoints are separate tasks; this task only provides the persistence model.
- OCR provider, image upload, frontend editing, analytics, and the future `Product` catalog are out of scope.
