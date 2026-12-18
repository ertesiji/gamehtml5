# Cloudflare Migration Plan

Target branch: `cloudflare-migration`  
Production branch: `main` (untouched)  
Deployment status: **not deployed**

## Preservation rule

The React frontend, existing routes, component structure, styling, and visual design are out of scope. Migration changes should be limited to runtime, API, persistence, secrets, and deployment configuration. Do not redesign or rewrite frontend pages.

## Stage 1 — Static runtime foundation

- Add a Workers entry point at `src/worker.ts`.
- Add `cloudflare.config.ts` using the Cloudflare CLI (`cf`) project configuration and Workers Static Assets.
- Preserve SPA route fallback.
- Return an explicit 503 for API routes until their Cloudflare implementations are ready. This prevents a partially migrated API from appearing healthy.
- No production deployment.

## Existing API surface to preserve

| Method | Path | Current purpose |
|---|---|---|
| GET | `/api/comments/:appId` | Read app comments |
| POST | `/api/comments/:appId` | Create comment |
| POST | `/api/comments/:appId/:commentId/like` | Like comment |
| POST | `/api/comments/:appId/:commentId/reply` | Reply to comment |
| POST | `/api/play-store/scrape` | Import Google Play metadata |
| GET/POST | `/api/storage/config` | Read/write storage settings |
| GET/POST | `/api/store-state` | Read/write catalog and site state |
| POST | `/api/storage/mirror-apk` | Download and mirror APK |
| GET | `/api/download-apk` | Proxy APK download |

The Google site-verification route must also be retained.

## Stage 2 — persistence and identity design

The first D1 migration is `migrations/0001_initial.sql`. It creates:

- `app_state`: catalog and site configuration JSON, with account records excluded from the public state payload.
- `users`: normalized account records with password hash/salt/iteration fields; never plaintext passwords.
- `auth_sessions`: hashes of opaque session tokens, with expiry and user foreign keys.
- `comments` and `comment_replies`: normalized review and reply records.
- `storage_config`: public settings separated from an encrypted secret payload.
- `admin_audit_log`: trace of privileged changes.

The frontend's current registration/login helpers are browser-local and compare plaintext passwords. The existing admin page also uses a browser-only session flag and contains a legacy credential fallback in source. The replacement must use server-side login/register/session/logout handlers, password hashing via Web Crypto PBKDF2, HttpOnly + Secure + SameSite cookies, origin checks on state-changing requests, and server-side role checks. The legacy embedded admin credential must be retired and rotated before any live API is enabled.

Storage secrets must be encrypted before D1 persistence with an encryption key held only as a Worker Secret. The browser-facing storage-config response must redact all secret fields.

No D1 database has been provisioned and this SQL migration has not yet been applied.

## Planned Cloudflare services

- Workers + Static Assets: application runtime and frontend delivery.
- D1: catalog state, users, comments, replies, and server-side settings.
- R2: APK binaries and uploaded assets.
- Worker Secrets: Gemini credentials and any external storage credentials.
- Containers or a separate job service: Python/gplaydl APK acquisition, because a standard Worker cannot spawn a Python subprocess.

Bindings will be added only when the corresponding service and schema are ready.

## Security work required before API activation

- Replace public read/write access to `/api/store-state` with authenticated, validated operations.
- Never return passwords, API keys, bot tokens, or storage secrets to the browser.
- Move admin authentication to server-side verification; remove reliance on a client-only session flag or embedded frontend fallback credential.
- Protect storage configuration and APK mirroring endpoints.
- Add input limits and abuse controls to comment endpoints.
- Do not invent app version/size metadata when the upstream source does not provide it.

## Stage 3 — Cloudflare Vite v2 foundation

- `vite.config.ts` retains the React and Tailwind plugins, aliases, and HMR settings, adding only the Cloudflare Vite plugin.
- `cloudflare.config.ts` defines the `rapidapk` Worker, the current compatibility date, SPA fallback, `/api/*` Worker-first routing, and the static-assets binding.
- `src/worker.ts` remains an explicit temporary API 503 gate until endpoint handlers are migrated. It does not silently serve the old Express API.
- `.cloudflare/` is ignored by Git; generated Worker types are included in TypeScript checks.
- Existing `dev`, `build`, `preview`, and `start` scripts remain. Cloudflare-specific scripts are separate.
- No frontend TSX, CSS, visual assets, or component markup were changed in this stage.

## Testing and release gates

A non-deploying GitHub Actions workflow was added for `npm ci`, `npm run lint`, and `npm run build`. At the time of this update, GitHub reports no run/status for the branch commits, so these checks are **pending**, not passed. The workflow now also runs `npm run build:cloudflare` as a local build check. It refreshes `package-lock.json` in CI and commits the lockfile back to this branch after a successful run; this step does not deploy.

1. Install dependencies and run the existing TypeScript check and Vite production build.
2. Validate Worker bundling and static asset routing.
3. Test every API method and route above against test bindings.
4. Verify authentication, authorization, input validation, and secret redaction.
5. Verify SPA routes, images, CSS, and frontend interactions remain unchanged.
6. Review the branch diff and create a draft pull request for review.
7. Deploy only after explicit approval.

## Known migration blockers

- The Cloudflare Vite plugin v2 uses `cloudflare.config.ts`, the `cf` CLI, and Vite 7 or later. The branch now upgrades Vite to `^7.1.12` and adds `@cloudflare/vite-plugin@^2` plus `cf@^1` as development dependencies. The original Express development/build scripts remain available; separate `dev:cloudflare` and `build:cloudflare` scripts are added.
- Express server lifecycle and Vite middleware are not Worker request handlers.
- JSON files and local filesystem persistence are not durable Worker storage.
- `child_process.spawn("python3", ...)` is not supported in standard Workers.
- The existing APK acquisition workflow therefore needs a separately designed execution environment.
