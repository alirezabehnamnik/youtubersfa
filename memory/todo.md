# Todo / Session Log

Condensed 2026-10-13; history is in git.

## State (as of 2026-08-24)
- All 8 rebuild phases done (directory, auth, admin, channel-link+uploads, Zarinpal payments VIP+shop, YouTube sync worker, tickets+notifications, SEO/hardening/tests/Docker). Plus design overhaul (red YouTube-like primary, banner cards, locale toggle button) and Kimi design-guide Phase 1-3 (semantic color tokens, `StatusBadge` + `src/lib/status-tones.ts`, `EmptyState`, mobile `Sheet` drawer, numbered pagination, rewritten `GrowthChart`).
- Session 6 added: Home button, `SiteFooter`, `/about`, `/contact`, "ultra advanced filter" (`advanced-filter-sheet.tsx`; `tag`/`game` URL params are now comma-separated lists), richer channel cards, Vazirmatn via `@fontsource-variable/vazirmatn` (so `next build` needs no internet; `--font-vazirmatn` is a plain `:root` var; `global-not-found.tsx` no longer imports Google fonts).
- Dev admin login: `admin@youtubersfa.local` / `ChangeMe123!` (seed). Local Postgres is `localhost:5433`.
- Checks: `tsc --noEmit`, `eslint src` (0 errors, 6 benign react-hooks/incompatible-library warnings), `vitest run` (22 tests), `next build` (75 routes).
- Tests deliberately cover only pure logic (`computeVipExpiry`, `chunk`, crypto, rate-limit, format); transactional flows were verified live via curl.

## Conventions worth remembering
- Directory filter params: the four listing pages (`[locale]/page.tsx`, categories/games/tags `[slug]`) each hand-extract fields from `rawParams`; new filter params must be threaded through all four.
- Server Actions are directly callable: protect with `src/server/require-admin.ts` (proxy.ts only guards pages); every admin mutation calls `logAudit()`.
- Payments: amount always computed server-side; `verifyAndFulfillPayment` idempotent on `VERIFIED`; shop inventory decrement uses floor-checked `updateMany`. Amounts in Toman.
- YouTube sync uses uploads playlist (`playlistItems.list`, 1 unit), not `search.list` (100 units). Worker: `npm run worker` (`worker/index.ts`, node-cron); fallback `/api/cron/sync` guarded by `CRON_SECRET`.
- Request approval auto-creates a `Youtuber` with `enabled: false`; only SUPERADMIN can grant SUPERADMIN; users can't change own role.
- Docker: `docker/Dockerfile.web` (standalone) and `docker/Dockerfile.worker`; compose `production` profile (`docker compose --profile production up --build`); use `migrate deploy` not `migrate dev`; Dockerfiles use `npm install` not `npm ci` (Windows lockfile lacks `@emnapi/*` metadata); `.dockerignore` exists.
- Optional integrations degrade gracefully when env is unset (SMTP no-ops with console log, reCAPTCHA skipped, contact links hidden).

## Open
- Set real `NEXT_PUBLIC_*` Telegram/Discord/email values in `.env` (empty now, so `/contact` shows only a "not configured" message).
- Never exercised live (need real credentials): Google OAuth (login + channel link), YouTube Data API, Zarinpal (`ZARINPAL_MERCHANT_ID`), SMTP, reCAPTCHA. Server Action form submissions were never browser-tested (no browser tool then).
- Kimi design guide Phase 4-7 not done: VIP/shop monetization surfaces, account dashboard, admin polish, full RTL/LTR audit + a11y + motion; also Dialog/Toast not re-audited against the guide's exact specs.
- `VIP_EXPIRING` notification has an enum value but no producer (needs its own cron job).
- `TicketAttachment` exists in schema but no upload UI / file storage (tickets are text-only).
- Shop product feature/options are display-only, not selectable at checkout.
- Shop category/subcategory pages never browsed against real data (dev DB has no shop categories seeded).
- Video upload proxies through our server (500mb server-action limit); rate limiter is in-process. Both fine for single-instance Docker, rework if scaled out.
- Channel-card rating % only renders when ratings exist (none seeded).
- `notFound()` returns HTTP 200 on streaming routes (see gotchas); accepted.
- Deployment to the shared server not onboarded yet (unverified; check ServerOps playbook/architecture before assuming).
