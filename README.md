# AIVO

**Eat Smart. Move Better.**

AIVO is an AI-assisted nutrition and fitness application for Web and Mobile. It brings meal analysis and workout coaching into one experience, with a shared backend and reusable TypeScript contracts.

> Development-stage project. Feature availability and deployment status must be verified against the repository; this README describes product direction and intended architecture.

## Core experiences

### AI Meal & Nutrition
- Analyze food images with AI to help identify meals.
- Review and adjust suggested nutritional information before saving.
- Track meals, calories and macronutrients over time.
- Keep user edits authoritative over AI suggestions.

### AI Workout Coach
- Guide workouts and track sessions on Mobile.
- Use camera-based pose signals for supported exercises, with shared, testable rep-counting rules.
- Support manual corrections, pause/resume and session recovery as specified.
- Maintain auditable events and resilient synchronization as implementation progresses.

Voice meal logging is not part of the current intended scope. Web camera-based workout tracking is not part of the initial Coach MVP.

## Technology

| Area | Stack |
| --- | --- |
| Monorepo | Turborepo, pnpm |
| Web | React, Vite+ |
| Mobile | Expo, React Native, Expo Router |
| API | Hono, Cloudflare Workers, `cf` CLI |
| Language | TypeScript |
| Validation | Zod |
| Data / assets | Cloudflare D1 / R2 where configured |
| Testing | Existing package test scripts, Vitest where configured |
| AI development | Cursor, Superpowers skills, project MCP connections |

## Repository structure

```text
apps/
  api/       # Cloudflare Worker API
  web/       # React frontend
  mobile/    # Expo mobile application
packages/    # Shared libraries and tooling
.cursor/     # Project rules, skills and MCP configuration
docs/       # Specifications, when present
```

The exact package names and directories may differ. Inspect the checked-out repository before adding or importing modules.

## Prerequisites

- Git
- Node.js compatible with the engines declared by each application
- pnpm compatible with the workspace's package-manager configuration
- Xcode and an iOS Simulator or physical device for iOS development
- Android Studio/emulator or physical Android device for Android development
- Cloudflare account for remote Workers resources and deployment
- Expo account for EAS workflows when needed

For the Cloudflare CLI-based Web/API starter, check the app's `engines` field before choosing a Node version. If using NVM, make sure Cursor MCP subprocesses can locate Node and `npx`.

## Local development

From the repository root:

```bash
pnpm install
pnpm dev
```

To run one application, use its workspace name:

```bash
pnpm --filter api dev
pnpm --filter web dev
pnpm --filter mobile dev
```

These commands assume the corresponding scripts are present. Check `package.json` if a script differs.

### Validation

```bash
pnpm --filter api typecheck
pnpm --filter api test
pnpm --filter web typecheck
pnpm --filter web test
```

For Mobile and shared packages, run the actual scripts defined in their manifests. Run wider workspace checks before a PR when shared contracts change.

### Cloudflare deployment

`apps/api` and `apps/web` use `cf` CLI when their current manifests define `deploy: cf deploy`. From the root, target one app explicitly:

```bash
pnpm --filter api run deploy
pnpm --filter web run deploy
```

**These are live deployment commands.** Review environment, bindings, account and authorization before running. Do not confuse `pnpm deploy` (which may invoke a root Turbo script) with a scoped app deployment.

## Shared-code principles

- Define cross-platform request/response and domain contracts once.
- Use Zod to validate untrusted data, including AI responses.
- Keep nutrition calculations and Coach state-machine logic testable outside UI/native runtimes.
- Preserve event idempotency and auditability.
- Keep Web, Mobile and API integrations consistent with approved contracts.

## Design source of truth

Approved Google Stitch designs govern UI fidelity. Reuse approved assets, layout, navigation and interaction patterns; do not substitute an agent-generated redesign. Feature specifications should describe both screen content and behavior.

## AI-assisted development

Project guidance lives in [`AGENTS.md`](./AGENTS.md) and `.cursor/rules/`. Cursor may use Superpowers skills and the configured MCP servers for Cloudflare, GitHub, Context7, Expo, Playwright and Stitch. Use them only when relevant, and follow their permissions and skill-specific instructions.

## Contribution workflow

1. Create a focused feature branch.
2. Review the relevant spec and existing code.
3. Implement a small slice, preserving unrelated changes.
4. Run relevant typecheck, tests and UI/device verification.
5. Open a PR with the change summary, verification evidence and known gaps.
6. Merge only through repository rules after required CI checks pass.

Never bypass branch protections or required checks.

## Security

- Never commit `.env`, `.dev.vars`, tokens, credentials or production data.
- Use least-privilege GitHub/Cloudflare permissions for MCP connections.
- Treat generated AI output as untrusted until validated.
- Review external MCP tool permissions before allowing resource changes.

## Documentation

Refer to `docs/` for feature specifications and ADRs when available, including `docs/coach.md` for Coach behavior. If documentation and implementation disagree, surface the discrepancy instead of silently changing the approved design.
