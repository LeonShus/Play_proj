<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

## Frontend structure

- The frontend uses a custom FSD structure. There is no global `components/` folder.
- Product-specific code is grouped under `src/modules/<module-name>/` so a module can later be extracted independently.
- `src/app/` contains application composition: `App.tsx`, providers, layouts, and routes.
- `src/shared/` contains code that is genuinely shared across the frontend: UI kit, API entry points, and common libraries.
- `src/features/[Feature]/` contains a complete user action or scenario, such as `LoginForm`.
- `src/modules/[module]/` contains domain modules and module-local `shared`, `entities`, and `widgets` code.
- `src/pages/[page]/` only composes a page and route-level state. Business logic belongs in a feature or module.
- A new root-level folder under `src/` requires an explicit reason and must be documented in the root README.

## Component and folder structure

- Every shared UI element lives in a PascalCase folder named after the element, for example `src/shared/ui/windows95/Button`.
- The element folder contains `index.ts`, which exports only that element and its public types.
- `ui/Component.tsx` contains the component API, native props, behavior, and ref forwarding.
- `ui/styled.tsx` contains Emotion styled elements and wrappers next to the component. Every styled element inside the file uses a PascalCase name with the `Styled` prefix.
- `stories/` contains the component stories and any story-only mocks, fixtures, or helpers.
- Internal types, context, hooks, and helpers that belong only to the element stay inside its `ui/` folder.
- Files containing JSX use `.tsx`; files without JSX use `.ts`.

## Features

- Every feature lives in its own PascalCase folder under `src/features`.
- A feature exposes a public `index.ts` and keeps its implementation in `ui/`.
- The main file has the same name as the feature and uses `.tsx`, for example `src/features/LoginForm/ui/LoginForm.tsx`.
- Feature-local styled wrappers, schemas, types, context, hooks, and helpers stay inside that feature's `ui/` folder.
- Features may import from `shared`, but `shared` must never import from a feature.
- Pages compose features; they must not duplicate feature business logic.

## Pages

- Each page lives in its own folder under `src/pages/[page]`.
- `page.tsx` is the page composition entry point.
- Page-local styled wrappers belong in `ui/styled.tsx`.
- Routes are declared in `src/app/routes` and point to page components.

## Product modules

- A module owns its pages, features, entities, widgets, module-local shared code, and public `index.ts`.
- Code outside a module imports module functionality only through that module's public `index.ts`.
- Do not import internal files from another module. If a dependency is needed by multiple modules, move it to `src/shared` only when it is truly application-wide.
- `src/app/routes` wires module pages into the application; module business logic stays under `src/modules/<module-name>`.
- Keep module-specific API adapters and types inside the module unless the API is genuinely shared by the whole application.

## Providers and layouts

- Every global provider or layout gets its own PascalCase folder under `src/app/providers`.
- The provider/layout folder contains `index.ts` and `ui/`.
- `ui/[Provider].tsx` contains the provider or layout component.
- Provider-local context, hooks, and styled wrappers stay inside that provider's `ui/` folder.
- `index.ts` exports the provider and only its public hooks and types.
- Put providers in `AppProviders` or the root `App` according to whether they need access to router context.

### Authentication routes

- `AuthLayout` is the single route guard for `protected` and `guest` route groups.
- Protected pages redirect unauthenticated users to `/login`; guest auth pages redirect authenticated users to `/`.
- The guard must distinguish an expected API `401` from backend/network failures. Network or server errors should show retry UI rather than redirecting to login.
- Session credentials use the shared HTTP client with `credentials: "include"`; do not move session tokens into `localStorage`, `sessionStorage`, or readable cookies.
- Auth forms belong in `src/features`, while route-level composition belongs in `src/pages` and `src/app/routes`.
- Registration and password reset must validate password confirmation on the client and rely on backend validation as the security boundary.
- The reset-password token is read from the URL only for submitting the reset request; never log or persist it in application storage.

### Auth API and generated code

- Keep handwritten API entry points under `src/shared/api/[module]`.
- Regenerate Orval output after changing backend OpenAPI: `cd backend && pnpm openapi:generate`, then `cd frontend && pnpm api:generate`.
- Do not manually edit `src/generated/`; changes there are generated from the OpenAPI contract.

## Styling and theme

- Use Emotion for styled components. Do not add inline `style` props for UI-kit sizing, spacing, variants, or states.
- The application provides `windows95Theme` through Emotion `ThemeProvider`.
- Styled callbacks read the theme from props: `({ theme }) => ({ ... })`.
- Colors, dimensions, spacing, and responsive values come from `theme`; do not duplicate hardcoded design tokens.
- UI-kit components use ready-made props and presets instead of local one-off styling.

## Naming and public imports

- React components and component folders use `PascalCase`.
- The main component file has the same name as its component, for example `LoginForm.tsx`.
- Styled components use the `Styled` prefix.
- React hooks start with `use`, for example `useLayoutContext.ts`.
- Context files are named after the subject, for example `layout-context.ts`.
- Import public APIs through `index.ts`; do not expose internal implementation files without a reason.
