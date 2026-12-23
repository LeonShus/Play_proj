# Web application

Стартовая архитектура веб-приложения с независимыми фронтендом и бэкендом.

## Стек

### Frontend

- React + TypeScript + Vite+
- React Router — маршрутизация в клиенте
- TanStack Query — получение и кеширование данных API
- React Hook Form + Zod — формы и валидация
- Tailwind CSS — стили
- Emotion — стилизация элементов UI kit
- Storybook — изолированный просмотр и документирование UI kit
- Orval — генерация типов, API-клиента и React Query-хуков из OpenAPI

### Backend

- Node.js LTS + TypeScript
- Express 5 — HTTP API
- Zod — проверка входящих и выходных данных API
- PostgreSQL — реляционная база данных
- Prisma ORM 7 + `@prisma/adapter-pg` — миграции и типизированный доступ к PostgreSQL
- `argon2` (Argon2id) — хэширование паролей
- Серверные сессии в PostgreSQL + `httpOnly` cookie — аутентификация без хранения токена в localStorage
- `cookie` — безопасный разбор и сериализация cookie
- `zod-openapi` — генерация OpenAPI 3.1 из Zod-схем
- Vitest + Supertest — модульные и API-тесты

### Локальная инфраструктура

- Docker Compose — локальный экземпляр PostgreSQL
- Mailpit — локальный SMTP-сервер и web-интерфейс для проверки писем восстановления

## Структура проекта

```text
.
├── frontend/
│   ├── src/
│   │   ├── generated/       # генерируется Orval; вручную не редактировать
│   │   ├── app/
│   │   │   ├── providers/   # глобальные провайдеры приложения
│   │   │   │   └── [Provider]/ # каждый provider/layout в собственной папке
│   │   │   ├── routes/      # дерево маршрутов приложения
│   │   │   └── App.tsx      # общая сборка приложения
│   │   ├── shared/
│   │   │   ├── ui/          # общие элементы интерфейса
│   │   │   ├── api/
│   │   │   │   ├── http.ts    # базовый HTTP-клиент
│   │   │   │   └── [module]/  # стабильные точки входа для API и TanStack Query-хуков
│   │   │   └── lib/         # общие функции и хуки
│   │   ├── features/         # пользовательские сценарии и действия
│   │   │   └── [Feature]/    # feature с публичным index.ts и ui/
│   │   ├── modules/
│   │   │   └── [module]/
│   │   │       ├── shared/  # код, общий только для этого модуля
│   │   │       ├── entity/  # сущности и их представление внутри модуля
│   │   │       └── widget/  # составные блоки интерфейса модуля
│   │   ├── pages/
│   │   │   └── [page]/      # собирает страницу из частей модулей
│   │   └── main.tsx         # техническая точка запуска React/Vite
│   ├── docs/
│   │   └── layout-rules.md  # правила вёрстки и использования UI kit
│   ├── .storybook/          # конфигурация Storybook
│   └── orval.config.ts
├── backend/
│   ├── package.json
│   ├── prisma.config.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── openapi/
│   │   └── openapi.json     # генерируется из Zod-схем
│   ├── tests/
│   │   ├── health.test.ts
│   │   └── auth.test.ts
│   └── src/
│       ├── app.ts           # создание Express-приложения
│       ├── server.ts        # запуск HTTP-сервера
│       ├── modules/         # изолированные продуктовые модули
│       ├── generated/       # генерируется Prisma; вручную не редактировать
│       ├── routes/          # URL и HTTP-методы
│       ├── controllers/     # HTTP-запросы и ответы
│       ├── services/        # бизнес-правила
│       ├── serializers/      # публичные ответы без секретных полей
│       ├── middleware/      # ошибки, авторизация, логирование
│       ├── schemas/         # Zod-схемы API
│       ├── lib/             # конфигурация, Prisma и переменные окружения
│       └── openapi/         # сборка и запись OpenAPI-документа
├── .env                    # локальные переменные окружения, не коммитится
├── .env.example            # пример переменных без секретов
├── .gitignore              # общие правила исключений Git
├── docker-compose.yml
├── README.md
└── backend/README.md        # подробности моделей и auth API
```

`backend/` является самостоятельным HTTP API. Поэтому позднее его можно будет подключить к другому веб-клиенту, мобильному приложению или внешнему сервису без изменения бизнес-логики.

## Изоляция продуктовых модулей

Новые предметные области размещаются отдельно в `backend/src/modules/<module-name>` и `frontend/src/modules/<module-name>`. Каждый модуль владеет своей бизнес-логикой и предоставляет наружу только публичную точку входа. Общими остаются инфраструктура, middleware, UI kit и действительно переиспользуемые API-контракты.

Backend-модули подключаются через композиционный слой маршрутов, frontend-модули — через `src/app/routes`. Внутренние файлы одного модуля нельзя импортировать напрямую из другого. Такое разделение упрощает дальнейшее выделение модуля в отдельное приложение или сервис.

## Текущее состояние MVP

Базовый MVP уже собран end-to-end:

- пользователь `User` с именем, email, необязательным `birthDay` и Argon2id-хэшем в поле `password`;
- серверные cookie-сессии через таблицу `Session`;
- регистрация, вход, выход и получение текущего пользователя;
- восстановление пароля через одноразовую ссылку из Mailpit;
- отдельные Win95-страницы `/login`, `/register`, `/forgot-password` и `/reset-password`;
- `AuthLayout`, который защищает основную страницу и не позволяет авторизованным пользователям открывать auth-страницы;
- загрузка списка пользователей через `GET /api/users` и отображение карточек на frontend;
- OpenAPI-контракт и сгенерированные Orval-типы/хуки.

Формы регистрации и восстановления требуют пароль длиной минимум 12 символов и подтверждение пароля. Тестовые записи в локальной базе не являются частью миграций и могут быть удалены после проверки сценариев.

### Auth и безопасность

- В базе хранится только Argon2id-хэш пароля; исходный пароль не сохраняется.
- Сессии используют случайный токен в `httpOnly`, `sameSite=lax` cookie, а в PostgreSQL хранится только SHA-256-хэш токена.
- Reset-токены одноразовые, действуют 30 минут и хранятся в базе только в виде SHA-256-хэша.
- После смены пароля все активные сессии пользователя отзываются.
- Ответ восстановления пароля одинаков для существующего и несуществующего email.
- `/api/users` и `/api/users/:id` требуют авторизацию; список ограничен 50 записями по умолчанию.
- Login и password reset защищены rate limit по IP, email и IP+email. Сейчас счётчики in-memory и рассчитаны на один backend-процесс.
- Перед production rate limit нужно перенести в Redis, настроить доверенный reverse proxy для определения IP и заменить локальные credentials/SMTP-настройки на секреты из защищённого хранилища.

### Принципы frontend-структуры

- Глобальной папки `components/` нет.
- `src/app/` — корень композиции приложения: здесь находятся глобальные providers, маршруты и `App.tsx`.
- `src/main.tsx` остаётся тонкой технической точкой запуска и передаёт управление `src/app/`.
- `src/shared/` содержит только код, действительно общий для всего фронтенда.
- `src/features/[Feature]/` содержит законченные пользовательские сценарии, например `LoginForm`.
- Каждый предметный модуль живёт в `src/modules/[module]/`. Его внутренняя реализация остаётся рядом и не разрастается по корню `src/`.
- `src/pages/` только собирает страницы из частей модулей и не становится местом для бизнес-логики.
- Новую корневую папку в `src/` добавляем только при явной потребности и отдельно фиксируем её назначение в этом README.

### Правила создания папок и файлов frontend

#### UI-элементы

Каждый общий UI-элемент создаём в собственной PascalCase-папке внутри `src/shared/ui/[kit]`:

```text
src/shared/ui/windows95/Button/
├── index.ts
├── ui/
│   ├── Button.tsx
│   └── styled.tsx
└── stories/
    └── Button.stories.tsx
```

- Папка называется так же, как элемент: `Button`, `Paper`, `FormField`.
- `index.ts` — единственная публичная точка входа; он экспортирует только сам элемент и его публичные типы.
- `ui/[Component].tsx` содержит API компонента, поведение, native props и forwarding ref.
- Файлы с JSX имеют расширение `.tsx`, файлы без JSX — `.ts`.
- `ui/styled.tsx` содержит Emotion styled-элементы и обёртки. Их имена начинаются с `Styled`: `StyledButton`, `StyledButtonIcon`.
- Внутренние типы, context и вспомогательные функции храним рядом в `ui/`, если они относятся только к этому элементу.
- `stories/` содержит stories, моки, fixtures и вспомогательные файлы только для Storybook.

#### Features

Feature — это законченный пользовательский сценарий или действие. Feature создаём в отдельной PascalCase-папке внутри `src/features`:

```text
src/features/LoginForm/
├── index.ts
└── ui/
    ├── LoginForm.tsx
    └── styled.tsx
```

- Корневая папка и основной компонент называются одинаково: `LoginForm/LoginForm.tsx`.
- `index.ts` экспортирует компонент и его публичные типы наружу.
- В `ui/` лежит весь код, относящийся только к этой feature: компонент, styled-обёртки, локальные типы, схемы и helpers.
- Feature может использовать `shared`, но `shared` не должен импортировать feature.
- Страницы собирают feature, но не дублируют её бизнес-логику.

#### Pages

Каждая страница располагается в собственной папке внутри `src/pages`:

```text
src/pages/login/
├── page.tsx
└── ui/
    └── styled.tsx
```

- `page.tsx` — композиция страницы и работа с route-level состоянием.
- Логику пользовательского действия выносим в `features` или `modules`, а не оставляем в `page.tsx`.
- Локальные styled-обёртки страницы храним в `ui/styled.tsx`.
- Новый route добавляем в `src/app/routes` и связываем его со страницей.

#### Providers и layouts

Каждый глобальный provider или layout также оформляем как отдельный элемент в собственной папке внутри `src/app/providers`:

```text
src/app/providers/LayoutProvider/
├── index.ts
└── ui/
    ├── LayoutProvider.tsx
    ├── layout-context.ts
    ├── useLayoutContext.ts
    └── styled.tsx
```

- `index.ts` экспортирует provider и публичные hooks/types.
- `ui/[Provider].tsx` содержит сам provider/layout.
- Context, hooks и styled-файлы, относящиеся к provider, находятся внутри его `ui/`.
- Глобальные providers подключаются в `AppProviders` или в корневом `App` в зависимости от того, нужен ли им доступ к router context.

#### Стили и тема

- Для styled-компонентов используем Emotion, а не inline `style` и локальные CSS-файлы.
- Приложение передаёт `windows95Theme` через Emotion `ThemeProvider`.
- В `styled.tsx` тему читаем из props: `({ theme }) => ({ ... })`.
- Цвета, размеры, отступы и responsive-значения берём из `theme`, не дублируем hardcoded-значения.
- Для UI kit не используем prop `style`; варианты и размеры выражаем через готовые props/presets.

#### Именование

- React-компоненты и папки компонентов — `PascalCase`.
- Файл основного компонента называется так же, как компонент: `LoginForm.tsx`.
- Styled-компоненты начинаются с `Styled`.
- React hooks начинаются с `use`: `useLayoutContext.ts`.
- Context-файлы называем по сущности: `layout-context.ts`.
- Публичный импорт выполняем через `index.ts`, а внутренние детали не экспортируем без необходимости.

### UI kit и Storybook

- Общие элементы интерфейса находятся в `frontend/src/shared/ui`.
- Сейчас Win95 UI kit содержит `Button`, `Paper`, `Input`, `TextArea`, `Radio`, `Checkbox`, `Select`, `CloseButton`, `Header`, `Stack`, `FormField`, `Divider`, `Alert`, `Toaster`, `Tabs`, `Link` и `Spinner` в `frontend/src/shared/ui/windows95`.
- Stories элементов хранятся в папках `stories/` рядом с соответствующим элементом; там же можно размещать моки и fixtures.
- Storybook запускается командами `pnpm run sb` и `pnpm run build-sb` из `frontend/`.
- Подробные правила выбора элементов и их использования находятся в [frontend/docs/layout-rules.md](frontend/docs/layout-rules.md).

### Комментарии в коде

- Комментарий добавляется перед логическим блоком, если он объясняет назначение, границу ответственности или важное решение.
- Комментарии описывают `почему` и роль блока, а не пересказывают каждую строку.
- Не комментируем очевидные операции и не редактируем сгенерированный код ради комментариев.
- Для нового крупного сценария сначала выделяем блок в отдельную функцию или компонент, затем кратко поясняем его назначение.

Каталог `src/generated/` создаётся Orval. До первой генерации его можно не создавать. Файл `.gitkeep`, если он понадобится, является только пустой заглушкой для Git и не участвует в работе приложения.

## Переменные окружения

`.env` и `.env.example` находятся в корне проекта, а не внутри `frontend/` или `backend/`.

- `backend/` читает серверные переменные из корневого `.env`, включая `DATABASE_URL`.
- `frontend/` настроен на чтение корневого `.env`, но в браузер передаются только переменные с префиксом `VITE_`.
- `HOST` ограничивает сетевой интерфейс backend; для локальной разработки используется `127.0.0.1`.
- `SESSION_COOKIE_NAME` и `SESSION_TTL_DAYS` настраивают имя и срок жизни серверной сессии.
- Секреты бэкенда нельзя называть с префиксом `VITE_`: такие значения попадут в клиентскую сборку.
- `.env` добавляется в `.gitignore`, а `.env.example` хранится в репозитории без реальных секретов.
- Перед production нужно заменить локальные database credentials на уникальные секреты и передавать их через защищённое хранилище секретов или защищённые переменные окружения; реальные ключи и пароли нельзя хранить в Git, Dockerfile или frontend-сборке.

Для локальной разработки email-провайдером является Mailpit. Запустите `docker compose up -d postgres mailpit`, затем открывайте письма в [Mailpit](http://localhost:8025). Backend подключается к SMTP Mailpit на `127.0.0.1:1025`; письма не отправляются реальным получателям.

Проверка восстановления пароля:

1. Запустите PostgreSQL и Mailpit.
2. Запустите backend и frontend.
3. Зарегистрируйте пользователя или используйте существующего.
4. На `/forgot-password` укажите email.
5. Откройте последнее письмо в Mailpit и перейдите по ссылке.
6. Введите новый пароль и убедитесь, что старые сессии больше не работают.

Для login сейчас действует локальный in-memory rate limit по трём измерениям: IP, email и пара IP+email. Учитываются только неудачные попытки; после успешного входа очищаются credential-счётчики. Это подходит для одного dev-процесса. Перед production rate limit нужно перенести в Redis, чтобы счётчики были общими для нескольких экземпляров backend, имели TTL и не сбрасывались при перезапуске.

## Git

Корень проекта является корнем Git-репозитория. В одном репозитории находятся `frontend/`, `backend/`, Docker-конфигурация, OpenAPI-контракт и документация.

Отдельные Git-репозитории внутри `frontend/` или `backend/` не создаём.

## PostgreSQL в Docker

Для локальной разработки PostgreSQL запускается через корневой `docker-compose.yml`, а не как постоянно работающий сервис операционной системы.

- образ: `postgres:18-alpine`;
- контейнерный порт PostgreSQL: `5432`;
- порт на компьютере: `5433`, чтобы не конфликтовать с установленным PostgreSQL;
- данные хранятся в именованном Docker volume `postgres_data`;
- volume монтируется в `/var/lib/postgresql`, как требует официальный образ PostgreSQL 18+.

Основные команды:

```bash
docker compose up -d postgres mailpit
docker compose ps
docker compose logs -f postgres
docker compose stop
docker compose down
```

`docker compose down` удаляет контейнер, но сохраняет volume и данные. Команда `docker compose down -v` удаляет также `postgres_data` и используется только для осознанного полного сброса локальной базы.

## Локальный запуск проекта

### Требования

Нужно установить и запустить:

- Docker Desktop;
- Node.js и Vite+ (`vp`);
- pnpm.

Проверить инструменты можно так:

```bash
docker --version
docker compose version
node --version
vp --version
pnpm --version
```

### Первый запуск

Команды выполняются из корня проекта.

1. Создайте локальный `.env`, если его ещё нет:

   ```bash
   cp .env.example .env
   ```

   Не выполняйте эту команду поверх существующего `.env`, если в нём уже есть ваши локальные значения.

2. Установите зависимости backend:

   ```bash
   cd backend
   pnpm install
   cd ..
   ```

3. Установите зависимости frontend:

   ```bash
   cd frontend
   pnpm install
   cd ..
   ```

   Если pnpm попросит разрешить build-скрипты, подтвердите пакеты, необходимые Vite+, Prisma и `argon2`.

4. Запустите PostgreSQL в Docker:

   ```bash
   docker compose up -d postgres mailpit
   docker compose ps
   ```

   Дождитесь статуса `healthy` у контейнера `postgres`.

5. Подготовьте Prisma и OpenAPI:

   ```bash
   cd backend
   pnpm db:validate
   pnpm db:generate
   pnpm openapi:generate
   cd ..
   ```

   Примените первую миграцию для `User` и `Session`:

   ```bash
   pnpm db:migrate --name add_users_and_auth
   ```

   Подробное описание моделей, cookie-сессий и auth API находится в [backend/README.md](backend/README.md).

6. В первом терминале запустите backend:

   ```bash
   cd backend
   pnpm dev
   ```

7. Во втором терминале запустите генерацию frontend API-клиента:

   ```bash
   cd frontend
   pnpm api:generate
   ```

8. В третьем терминале запустите frontend:

   ```bash
   cd frontend
   vp dev
   ```

   Откройте [http://localhost:5173](http://localhost:5173).

### Проверка API

```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/ready
curl http://localhost:3000/api/openapi.json
```

Регистрация и вход создают серверную сессию в `httpOnly` cookie. Поле `User.password` содержит только Argon2id-хэш; наружу оно никогда не возвращается. Восстановление пароля использует одноразовый токен на 30 минут, а после смены пароля все активные сессии отзываются. `birthDay` хранится как nullable `DATE`, а `age` вычисляется при формировании ответа.

Auth-страницы (`/login`, `/register`, `/forgot-password`, `/reset-password`) доступны только без активной сессии; основная страница защищена route guard. После успешной операции frontend обновляет cookie-сессию, текущего пользователя и список пользователей через TanStack Query.

Ожидаемые адреса:

| Сервис | Адрес |
| --- | --- |
| Frontend | `http://localhost:5173` |
| Backend | `http://localhost:3000` |
| API health | `http://localhost:3000/api/health` |
| API readiness | `http://localhost:3000/api/ready` |
| OpenAPI | `http://localhost:3000/api/openapi.json` |
| Prisma Studio | `http://localhost:5555` |

### Полезные команды разработки

Backend запускается из папки `backend/`:

```bash
pnpm dev             # watch-режим сервера
pnpm check           # TypeScript-проверка
pnpm test            # тесты API
pnpm build           # production-сборка
pnpm db:studio       # Prisma Studio
```

Frontend запускается из папки `frontend/`:

```bash
vp dev               # dev-сервер
vp check             # форматирование, lint и typecheck
vp test              # тесты
vp build             # production-сборка
pnpm api:generate    # генерация Orval-клиента
```

### Остановка

Остановите backend и frontend сочетанием `Ctrl+C` в соответствующих терминалах.

PostgreSQL можно остановить, сохранив данные:

```bash
docker compose stop
```

Удалить контейнер, но сохранить данные:

```bash
docker compose down
```

Удалить контейнер вместе с локальной базой данных:

```bash
docker compose down -v
```

Последняя команда полностью сбрасывает volume `postgres_data` и используется только намеренно.

### Если что-то не запускается

- Docker-команды не работают — запустите Docker Desktop.
- PostgreSQL не становится `healthy` — проверьте `docker compose logs postgres`.
- Backend не подключается к БД — проверьте `DATABASE_URL` и порт `5433` в корневом `.env`.
- Orval не находит контракт — сначала выполните `cd backend && pnpm openapi:generate`.
- Порт `5433` занят — остановите другой сервис PostgreSQL или измените host-порт в `docker-compose.yml` и `DATABASE_URL` одновременно.

## Контракт API и генерация клиента

OpenAPI — единый источник правды для обмена между фронтендом и бэкендом:

```text
Zod-схемы и маршруты в backend/
  → OpenAPI-спецификация
  → Orval
  → сгенерированные типы, API-клиент и React Query-хуки в frontend/src/generated/
  → публичные точки входа модулей в frontend/src/shared/api/[module]/
```

Правила:

- Каждый API-маршрут получает понятный `operationId`, например `getTasks` или `createTask`.
- Сгенерированные Orval-файлы не редактируются вручную.
- Код приложения импортирует API и TanStack Query-хуки из `src/shared/api/[module]/`, а не напрямую из `generated/`. Если Orval изменит формат или имена, правки останутся внутри одной точки входа.
- После изменения API запускается генерация клиента.
- Генерация будет проверяться в CI, чтобы контракт и фронтенд не расходились.
- Общая папка с TypeScript-типами пока не нужна: типы фронтенда создаются из OpenAPI.

Для текущего auth/users API обновление контракта выполняется так:

```bash
cd backend && pnpm openapi:generate
cd ../frontend && pnpm api:generate
```

## Принципы бэкенда

Запрос проходит следующие слои:

```text
route → middleware → controller → service → repository → PostgreSQL
```

- `route` выбирает обработчик для URL и HTTP-метода.
- `middleware` выполняет общую работу: проверку данных, авторизацию, логирование и обработку ошибок.
- `controller` переводит HTTP-запрос в вызов приложения и формирует HTTP-ответ.
- `service` содержит бизнес-правила.
- `repository` изолирует доступ к данным через Prisma.

Prisma не заменяет знание PostgreSQL: для каждой новой сущности будут явно определяться таблицы, поля, первичные и внешние ключи, ограничения, индексы и миграции.

## Начальный порядок работы

1. Описать MVP: пользователя, цель приложения и 1–3 ключевых сценария.
2. Создать заготовки `frontend/`, `backend/` и локальную PostgreSQL.
3. Настроить базовый API: переменные окружения, Prisma, `GET /api/health`, формат ошибок и логирование.
4. Спроектировать первую сущность базы данных и создать миграцию.
5. Реализовать первую функцию целиком: схема БД → API → OpenAPI → Orval → React-экран.
6. Реализовать auth-формы и связать их с cookie-сессией.
7. Добавить тесты, CI и подготовить деплой.
