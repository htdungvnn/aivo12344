# AIVO Authentication Specification

**Status:** Approved for implementation (Phase B locked). **Scope:** Web + Mobile + API. **Implementation status:** Verified against repository 2026-12-30.

## 1. Goal
Provide one secure, low-friction sign-in experience across AIVO Web and Mobile. Users can authenticate with Google, Facebook, or email one-time password (OTP). There is **no separate registration flow**: first-time account provisioning happens as part of sign-in.

## 2. Confirmed product decisions
- Sign-in methods: **Google**, **Facebook**, **Email OTP** on both Web and Mobile.
- Authentication framework: **Better Auth** (Hono handler + Cloudflare D1 binding, `emailOTP` plugin).
- First-time sign-in automatically creates an account; no standalone **Register / Sign up** screen.
- API: Hono on Cloudflare Workers; Clients: React Web and Expo React Native Mobile, sharing one backend and common contracts.
- Email delivery: **Cloudflare Email Sending** (Worker `send_email` binding `EMAIL`, with local/dev mock fallback when binding absent); verified sending domain must be configured before production.
- Approved Stitch designs are the visual source of truth. Do not redesign approved login screens.
- Account linking: never auto-merge ambiguous identities; require verified ownership.
- Error copy/labels: Vietnamese-first (no new i18n framework).
- Rollout: staging first; controlled production enablement. No deployment or production mutation without explicit authorization.

### Decision register (locked 2026-12-30)
| ID | Decision | Resolution |
| --- | --- | --- |
| AUTH-01 | First-time sign-in auto-creates account? | Yes, without separate registration UI. |
| AUTH-02 | Google + Facebook on both Web and Mobile from MVP? | Yes, subject to provider credentials. |
| AUTH-03 | Exact email sender/service? | Cloudflare Email Sending (`send_email` binding); sending domain verified before production. |
| AUTH-04 | OTP policy? | 6 digits, 5 min TTL, 5 attempts/challenge, 60s resend throttle, rate limits per email/IP, hashed at rest, one-time consumption, generic responses. |
| AUTH-05 | Account linking on duplicate email? | Require verified ownership; never auto-merge ambiguous identities. |
| AUTH-06 | Session TTL / refresh / multi-device? | Better Auth defaults, explicit revocation on logout, documented TTL. |
| AUTH-07 | Web domain/cookie & Mobile callback? | Environment-specific allowlisted origins/redirect URIs; `aivo://` deep-link scheme. |
| AUTH-08 | Post-login destination? | Restore safe intended route; otherwise authenticated home. |
| AUTH-09 | Error copy, localization, accessibility? | Vietnamese-first, approved Stitch UI, accessible states. |
| AUTH-10 | Provider environments & rollout? | Staging first, then controlled production enablement. |
| GAP-01 | Stitch approved screens unavailable | User to provide Stitch API key / export; UI must match approved screens before completion. |
| GAP-02 | Cloudflare MCP scopes missing | User to grant D1/Workers/Email scopes; local-first D1 + mock email sender in the meantime, no production mutations. |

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

**Security policy (approved):** 6-digit code, 5-minute validity, 60-second resend cooldown, 5 failed verification attempts per challenge, rate limits per email and IP, hashed OTP at rest, one-time consumption, and generic responses to avoid account enumeration.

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

## 10. Open decisions: resolved

All AUTH-01..AUTH-10 decisions are locked in section 2. No open product decisions remain for the backend slice.

## 11. Feature Autopilot execution protocol
1. Implementation order (dependency-driven):
   - Slice 1: shared auth contracts (`packages/auth-contracts`) + API Better Auth integration, D1 binding/migrations, email OTP sender adapter, error mapping, rate limiting, tests.
   - Slice 2: Web auth screens, session-aware routing, OAuth callbacks, OTP flow, accessible states (pending approved Stitch assets).
   - Slice 3: Mobile Expo auth screens, deep-link OAuth return, secure session storage, logout (pending approved Stitch assets).
   - Slice 4: integration/E2E verification, CI checks, staging rollout (authorized separately).
2. Each slice must pass its focused typecheck and tests before the next.
3. Preserve unrelated changes; no production deployment or Cloudflare mutation without authorization.
4. Work on a feature branch + PR; do not bypass required CI checks.

## 12. Out of scope unless explicitly added
- Separate registration form.
- Password-based login.
- Voice authentication.
- New visual redesign of approved Stitch screens.
- Enterprise SSO, passkeys, MFA beyond email OTP, or account recovery features not yet approved.
