# Leon_proj Constitution

## Core Principles

### I. Specs Before Implementation

Every non-trivial feature, behavior change, or bug fix starts with a versioned
specification in `specs/`. The spec defines user value, scope, scenarios,
acceptance criteria, and measurable success criteria before implementation.
Implementation must not silently expand the approved scope.

### II. Respect the Existing Architecture

The repository is a modular monolith with separate frontend and backend
applications. New product code belongs to the appropriate
`src/modules/<module-name>` boundary and is exposed through a public `index.ts`.
Auth, shared infrastructure, Prisma, OpenAPI, and Orval are existing platform
capabilities; features must reuse them instead of duplicating them. Global
refactors are separate specs, never incidental work.

### III. Testable Contracts

Every externally observable behavior has an explicit acceptance scenario and
automated coverage at the appropriate level. API contracts are validated with
Zod and reflected in OpenAPI. Financial, security-sensitive, ownership, and
failure-path behavior require integration or API tests, not only unit tests.

### IV. Security and Data Minimization

User-owned data is protected by the existing authentication and authorization
mechanisms. Secrets, credentials, personal data, and real user documents must
not appear in source control or ordinary logs. Uploads and external-provider
boundaries require explicit validation, limits, timeouts, ownership checks, and
retention or deletion rules.

### V. Evidence Before Scale

For uncertain or high-risk capabilities, especially OCR/AI processing, we use a
bounded PoC with real acceptance data, a documented baseline, measured quality,
latency, resource usage, and cost. We do not add queues, Redis, object storage,
microservices, or persistent domain models until evidence shows they are
needed.

### VI. Simple, Reversible Changes

Prefer the smallest design that satisfies the approved spec. Keep provider,
storage, and infrastructure integrations behind replaceable boundaries when
the choice is still experimental. Avoid empty abstractions and speculative
layers. Changes should be reviewable, locally verifiable, and easy to roll
back.

## Development Workflow

The default feature workflow is:

1. `/speckit.specify` — define the user-facing requirement and scope.
2. `/speckit.clarify` — resolve material ambiguity when needed.
3. `/speckit.plan` — choose implementation details consistent with the repo.
4. `/speckit.tasks` — break the approved plan into independently verifiable tasks.
5. `/speckit.analyze` — check consistency and coverage before implementation.
6. `/speckit.implement` — implement only the approved tasks.
7. `/speckit.converge` — compare the result with the spec and record remaining work.

The user approves the spec and plan before implementation begins. A task is not
complete until its acceptance criteria, relevant tests, and verification result
are recorded.

## Governance

This constitution applies together with the repository `AGENTS.md` files. In a
conflict, the more specific instruction for the affected directory applies;
security and explicit user instructions take precedence. Amendments require a
separate documented change and must not be hidden inside a feature
implementation.

**Version**: 1.0.0 | **Ratified**: 2026-12-23 | **Last Amended**: 2026-12-23
