# AIVO Authentication Specification

**Status:** Draft for Feature Autopilot grilling. **Scope:** Web + Mobile + API. **Implementation status:** Not verified against the repository.

## 1. Goal
Provide one secure, low-friction sign-in experience across AIVO Web and Mobile. Users can authenticate with Google, Facebook, or email one-time password (OTP). There is **no separate registration flow**: first-time account provisioning, if supported, happens as part of sign-in.

## 2. Confirmed product decisions
- Sign-in methods: **Google**, **Facebook**, **Email OTP**.
- Authentication framework: **Better Auth**, subject to compatibility verification with the current Cloudflare Workers runtime and adapters.
- No standalone **Register / Sign up** screen.
- API: Hono on Cloudflare Workers.
- Clients: React Web and Expo React Native Mobile, sharing one backend and common contracts.
- Email delivery: Cloudflare Email service/integration, with exact provider and sending capability to be verified.
- Approved Stitch designs are the visual source of truth. Do not redesign approved login screens.

## 3. User-facing flows

### 3.1 Entry and provider choice
1. Unauthenticated user reaches an authentication entry screen.
2. Present the approved options: Continue with Google, Continue with Facebook, Continue with Email.
3. Show loading, cancellation and actionable error states.
4. After success, restore the intended destination if safe and supported; otherwise navigate to the authenticated home screen.

### 3.2 Google / Facebook
1. User chooses a provider.
2. Launch a secure OAuth authorization flow appropriate to Web or Mobile.
3. Backend validates provider response and establishes a session.
4. Return the user to AIVO, including first-time users without a separate registration form.
5. Handle cancellation, denied consent, expired authorization, mismatched state, unavailable provider and account-linking conflicts.

**Implementation guardrails:** Use authorization code + PKCE where appropriate, validate `state`, use registered redirect URIs, and never embed provider client secrets in Mobile/Web bundles. Confirm exact Better Auth provider/plugin support and Expo deep-link strategy against installed versions.

### 3.3 Email OTP
1. User enters email address.
2. Validate format and request an OTP from the backend.
3. Send a short-lived, single-use OTP via the approved Cloudflare email delivery integration.
4. User enters the code; backend validates it and creates/refreshes a session.
5. Provide resend, expiry, incorrect code, rate-limit and delivery-failure states.

**Security defaults to propose, not yet approved:** 6-digit code, 5-minute validity, 60-second resend cooldown, 5 failed verification attempts per challenge, rate limits per email and IP, hashed OTP at rest, one-time consumption, and generic responses to avoid account enumeration. Final values must be agreed before implementation.

## 4. Session lifecycle
- Maintain one backend authority for identity, session issuance and revocation.
- Web: prefer secure, HttpOnly, SameSite cookies with CSRF protection and correctly scoped CORS/cookie settings.
- Mobile: use a compatible secure session/token strategy, stored in platform secure storage where applicable. Do not store long-lived secrets in AsyncStorage.
- Support sign-in restoration, explicit logout, expired/revoked session handling and multi-device behavior as approved.
- Never trust client-supplied user IDs for ownership checks.

## 5. Proposed architecture

```text
apps/web/          React auth screens, redirects, session-aware routing
apps/mobile/       Expo auth screens, OAuth deep links, secure session handling
apps/api/          Hono routes, Better Auth integration, provider callbacks
packages/         Shared auth contracts and typed client helpers where needed
```

- Prefer Better Auth's supported Hono/Workers integration and storage adapter rather than building a parallel authentication system.
- Keep auth-specific secrets and provider credentials in Cloudflare secret bindings, never committed files.
- Use Zod for custom external request/response boundaries; avoid duplicating Better Auth's internal validation.
- Keep shared contracts framework-agnostic and do not import native/browser-only modules into them.
- Verify the actual D1 schema, migrations and adapter requirements before adding tables.

## 6. API and contracts (design targets, not committed endpoints)
- Provider initiation/callback handling through the supported Better Auth routes.
- Email OTP request and verification through supported Better Auth functionality or a narrowly scoped integration if required.
- Session read / refresh / logout using Better Auth-supported interfaces.
- Stable client-visible error categories: `INVALID_INPUT`, `RATE_LIMITED`, `OTP_INVALID`, `OTP_EXPIRED`, `PROVIDER_CANCELLED`, `AUTH_FAILED`, `SESSION_EXPIRED`, `SERVICE_UNAVAILABLE`.
- Idempotent handling of repeated callbacks or OTP verification requests where relevant.

Do not invent custom endpoints when the installed Better Auth version already provides an equivalent contract.

## 7. UI fidelity and accessibility
- Map every auth state to the approved Stitch Web and Mobile screens before coding UI.
- Required states: idle, submitting, provider redirect, email entry, OTP entry, resend cooldown, error, offline, authenticated redirect.
- Support keyboard navigation, screen readers, input labels, accessible errors and OTP paste/autofill where supported.
- Prefer Vietnamese-first text cues if no localization system exists; do not add an unrelated i18n framework without a decision.

## 8. Security and privacy acceptance criteria
- OAuth callback state and redirect validation; PKCE where applicable.
- CSRF/session fixation mitigations appropriate to the chosen session mechanism.
- OTPs are time-limited, single-use, rate-limited and never logged in plaintext.
- Generic responses for sensitive account existence checks.
- Session revocation works after logout and on invalid credentials.
- Provider secrets, email credentials and signing keys are never in client bundles, logs or Git.
- Account linking and duplicate-email rules are explicit, with no silent unsafe merge.
- Audit sensitive auth events without storing raw tokens or OTPs.

## 9. Tests and verification
- Unit: input validation, OTP policy, expiry, retries, errors, redirects and state handling.
- API/integration: callback validation, session creation/revocation, ownership, rate limits, malformed requests, account conflicts.
- Web: Google/Facebook redirects (test environment), OTP entry, session restoration, logout, accessibility.
- Mobile: deep-link return, canceled provider login, app relaunch, secure session restoration and logout on device/simulator.
- CI: relevant package typecheck, lint/check, tests and build must pass; report any external provider flow not tested.

## 10. Open decisions: ask before implementation
For each item, the agent must inspect existing code and approved designs first, then ask only what remains unresolved. Present 2–3 options and a recommendation.

| ID | Decision | Suggested direction |
| --- | --- | --- |
| AUTH-01 | Does first-time sign-in automatically create an account? | Yes, without a separate registration UI. |
| AUTH-02 | Are Google and Facebook available on both Web and Mobile from MVP? | Yes if provider configuration and approved UI support them. |
| AUTH-03 | Exact email sender/service and verified sending domain? | Reuse existing Cloudflare integration; verify deliverability before launch. |
| AUTH-04 | OTP length, TTL, attempts, resend and abuse thresholds? | Start from proposed security defaults; validate operational requirements. |
| AUTH-05 | Account linking when the same email appears across providers? | Require verified ownership; never auto-merge ambiguous identities. |
| AUTH-06 | Session TTL, refresh, remember-me and multi-device policy? | Prefer Better Auth defaults with explicit revocation and documented TTL. |
| AUTH-07 | Web domain/cookie policy and Mobile OAuth callback/deep-link scheme? | Use environment-specific allowlisted origins and redirect URIs. |
| AUTH-08 | Post-login destination and onboarding requirements? | Restore safe intended route; otherwise home; separate onboarding if needed. |
| AUTH-09 | Error copy, localization and accessibility details? | Vietnamese-first, approved Stitch UI and accessible states. |
| AUTH-10 | Provider test credentials, environments and rollout plan? | Staging first, then controlled production enablement. |

## 11. Feature Autopilot execution protocol
1. Inspect auth-related packages, Better Auth version, Hono routes, Cloudflare bindings, Expo linking, React routing and approved Stitch assets.
2. Produce a gap report and grouped, numbered questions from section 10 plus any codebase-specific blockers. Do not ask questions already answered by code/spec.
3. Accept responses by ID or `all recommended`; record decisions and update this spec.
4. Once material decisions are resolved, plan small slices: contracts/integration, backend/session/OTP, Web UI, Mobile UI, tests and E2E.
5. Implement using applicable Superpowers skills, verify each slice and preserve unrelated work.
6. Use feature branch + PR; do not bypass CI, merge or deploy without authorization.

## 12. Out of scope unless explicitly added
- Separate registration form.
- Password-based login.
- Voice authentication.
- New visual redesign of approved Stitch screens.
- Enterprise SSO, passkeys, MFA beyond email OTP, or account recovery features not yet approved.
