# AIVO Agent Instructions

## Mission and scope
AIVO is a fitness and nutrition product for Web and Mobile. Its primary experiences are AI-assisted meal analysis and workout coaching. Make small, verifiable changes that preserve approved product decisions and unrelated work.

## Repository map
- `apps/web`: React + Vite+ frontend.
- `apps/mobile`: Expo + React Native frontend.
- `apps/api`: Hono API on Cloudflare Workers, managed with `cf` CLI.
- `packages/*`: shared contracts, domain logic, UI and tooling where present.
- `docs/*`: specifications and architecture decisions, where present.

Inspect actual files and package scripts before assuming any module, dependency, endpoint, or command exists. This document describes intended conventions, not proof of implementation.

## Source of truth
1. Current user request and explicit decisions.
2. Approved specifications and ADRs, especially `docs/coach.md` where present.
3. Approved Stitch screens for UI appearance and interaction design.
4. Existing code and tests for implemented behavior.

When these conflict, identify the specific conflict. Do not silently redesign approved Stitch UI, reopen settled decisions, or replace established architecture.

## Working method
1. Identify the smallest affected feature and inspect only relevant code, contracts, specs and tests.
2. If the task has an approved spec/plan, implement it without repeating discovery or brainstorming unless a material gap is found.
3. Prefer existing patterns and shared packages; avoid speculative abstractions and unrelated changes.
4. Implement one focused slice, verify it, and report actual results.
5. Ask only about consequential or unresolved product/architecture decisions with no clear safe recommendation. Make routine technical choices autonomously.

## Feature Autopilot: idea to implementation
When the user describes a new flow by naming its main capabilities, treat that as authorization to begin **discovery and clarification**, not authorization to guess unresolved product decisions.

### Phase A: Inspect and question
1. Read relevant code, approved specs, contracts, Stitch screens and tests. Do not ask questions already answered by these sources.
2. Map the full flow: actors and entry points; happy path; states/transitions; screen content and navigation; inputs/outputs; AI behavior and fallbacks; data model and persistence; auth/ownership; offline/retry/idempotency; errors and recovery; accessibility/localization; privacy/security; observability; acceptance criteria and tests.
3. Present **all material open questions** grouped by theme, in manageable numbered batches. Each question must state its impact, 2–3 realistic options when useful, and a clear **Recommended** choice with one-line rationale.
4. Do not invent product requirements. Resolve low-risk implementation details autonomously and record the chosen defaults rather than asking about them.
5. Accept concise replies such as `recommended`, `all recommended`, or answers by question ID. Apply them to the outstanding questions, then ask only genuinely new questions exposed by those decisions.
6. Stop questioning once the flow is sufficiently specified. Do not keep grilling for marginal details or ask the same question twice.

### Phase B: Lock specification
1. Summarize the decisions, assumptions, excluded scope and acceptance criteria.
2. Write or update the feature specification in the repository's established docs location; include screen behavior, contracts, edge cases and verification plan.
3. Reuse the approved Stitch design as visual source of truth. Flag missing design assets rather than improvising an approved-looking replacement.
4. Produce a small, dependency-ordered implementation plan with independent, verifiable slices.
5. If a critical product decision remains unresolved, ask it before coding. Otherwise proceed without another generic approval prompt, unless the user explicitly requested a review gate.

### Phase C: Implement and verify
1. Follow the applicable Superpowers skills, including any mandatory skill-specific checkpoints.
2. Implement slices in order, preserving unrelated changes. Use shared TypeScript contracts and existing conventions.
3. After each slice run relevant checks and fix failures within scope. Do not hide missing tests or unverified behavior.
4. For UI changes verify against approved Stitch assets; for Mobile verify on device/simulator when available; for API verify request/response, authorization and persistence.
5. Continue routine follow-up work automatically. Escalate only consequential blockers or decisions with no safe recommendation.
6. Follow feature-branch/PR workflow; never bypass CI or branch protections. Do not deploy or merge without explicit authorization.

### Output discipline
During grilling, show a compact decision register: `ID | Question | Recommended | User decision`. After coding, report changed files, actual checks and results, PR/CI status, and blockers. Use Vietnamese for discussion and English for technical identifiers or code.

## Superpowers skills
Use installed skills according to each skill's `SKILL.md` trigger rules. Do not duplicate skill content in rules or bypass mandatory steps.
- New design work: `brainstorming`, then `writing-plans` as applicable.
- Approved plan: `executing-plans`.
- Bug: `systematic-debugging`.
- Behavior changes: `test-driven-development` when applicable.
- Before completion: `verification-before-completion`.
- Review: `requesting-code-review` / `receiving-code-review` as required.
- Branch integration: `finishing-a-development-branch`.
- Worktree isolation: `using-git-worktrees` when required.
- Parallel/subagent skills: only for independent work with a meaningful benefit, subject to their instructions.
- Skill-system issues: `diagnosing-superpowers`; skill authoring: `writing-skills`.

## MCP routing
Prefer local files, Git, compiler, tests and logs when they answer the question.
- **Context7**: uncertain, version-specific external library APIs.
- **Cloudflare**: remote Workers, D1, R2, Workers AI resources and platform diagnostics; use local `cf` commands for local checks.
- **Expo**: mobile SDK/native compatibility, simulator and EAS diagnostics.
- **GitHub**: remote PR, issue and Actions information; respect configured read-only permissions.
- **Playwright**: browser-level Web UI checks, not pure business logic or native mobile testing.
- **Stitch**: retrieve approved design details and assets; do not modify approved designs without authorization.

Use the minimum relevant tools. Never include secrets in prompts, committed configuration or logs. Ask before production mutations, destructive operations, deployments or merges not explicitly authorized.

## Engineering conventions
- Strict TypeScript; avoid `any`, unsafe assertions and suppression directives.
- Prefer inferred internal types and explicit public contracts.
- Validate external inputs and AI-produced structured data with Zod at boundaries.
- Reuse existing shared schemas; avoid divergent Web/Mobile/API models.
- Keep business rules platform-independent and adapters platform-specific.
- For Coach, prefer testable shared state-machine logic over counting directly in native callbacks.
- Use idempotent event identifiers and auditable compensating events where the approved Coach spec requires them.
- Preserve approved Stitch layout and visual hierarchy; implement behavior without redesigning.
- Do not add dependencies or new frameworks without a concrete need.

## Verification
Read scripts in the affected `package.json` files before running them. Typical checks, when defined:

```bash
pnpm --filter api typecheck
pnpm --filter api test
pnpm --filter web typecheck
pnpm --filter web test
pnpm --filter mobile typecheck
```

Use focused package checks first; run broader Turbo checks when shared changes affect dependents. For UI changes, verify in the appropriate browser/device. For backend changes, test contract validation, authorization, persistence and failure cases. Never claim a check passed without its output.

## Git workflow
- Work on a feature branch following repository conventions.
- Inspect `git status` before changes; preserve unrelated and uncommitted work.
- Keep commits and PRs focused; do not force push or bypass protections/checks.
- Do not merge or deploy unless explicitly authorized and required checks are satisfied.
- Report PR and CI state accurately, including what remains unverified.

## Communication
Respond in Vietnamese. Keep updates concise and evidence-based. At completion report: changed files, behavior delivered, checks run with outcomes, blockers, and PR/CI status if relevant. Do not repeat large plans or ask for routine confirmations.
