-- Seed the stable fallback category required by confirmed expenses and items.
INSERT INTO "Category" ("id", "code", "name", "isActive", "sortOrder", "createdAt", "updatedAt")
VALUES (
    '00000000-0000-0000-0000-000000000001',
    'other',
    'Другое',
    TRUE,
    0,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
ON CONFLICT ("code") DO NOTHING;
