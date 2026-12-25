# Backend module architecture

## Product modules

- Product-specific code belongs under `src/modules/<module-name>/`.
- A module owns its controllers, routes, schemas, serializers, services, tests, and module-specific types.
- Each module exposes a small public API through `src/modules/<module-name>/index.ts`.
- Code outside a module must import its public entry point, never an internal controller/service/schema file.
- Modules must not depend on each other's internals. Use a public module API or move a genuinely shared contract to the shared infrastructure layer.
- `src/app.ts` and `src/routes/index.ts` compose modules; they must not contain product business logic.
- Shared infrastructure such as Prisma, environment configuration, error handling, authentication middleware, and common utilities may be imported by modules.
- Keep module tests next to the module or in the backend test suite, but preserve the module boundary in test imports.
- Every product module must have its module documentation in a `README.md` at the module root: `src/modules/<module-name>/README.md`.
- Keep module-specific API behavior, data flow, configuration, and extension notes in that README. Do not place module documentation in a nested `controllers`, `services`, or `routes` directory.

## Extractability

Keep module dependencies explicit and avoid importing application-wide state directly from another product module. A future extraction should mainly require replacing the module adapter and its infrastructure wiring, not moving unrelated code.

## Validation

After changing module composition or API contracts, run:

```bash
pnpm check
pnpm test
pnpm build
```
