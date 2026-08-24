# Todo / Session Log

## Session 2 — 2026-08-24, resumed

User chose: hand-write the migration SQL (not a reset). Done:
- Docker Postgres brought back up — discovered host port 5432 is taken by an
  unrelated project's container on this machine, which had silently caused
  our container to start with **no port published at all** (misleading
  `P1000` "authentication failed" from Prisma). Fixed by moving this
  project's Postgres to **host port 5433** in `docker-compose.yml` + `.env` +
  `.env.example`, `--force-recreate`d the container (data volume untouched).
  Full detail in `memory/gotchas.md`.
- Hand-wrote `prisma/migrations/20260824121454_vip_rank_name_unique/migration.sql`
  (`CREATE UNIQUE INDEX "vip_ranks_name_key" ON "vip_ranks"("name");`),
  applied via `npx prisma migrate deploy` — clean, no reset needed.
- `npx prisma generate` re-run, `npx prisma db seed` run successfully (admin
  login: `admin@youtubersfa.local` / `ChangeMe123!`).
- Phase 0 remaining work completed this session:
  - `src/i18n/routing.ts`, `navigation.ts`, `request.ts` (next-intl v4 App
    Router setup, locales `fa`/`en`, default `fa`, `localePrefix: "always"`).
  - `src/proxy.ts` — wraps `next-intl/middleware`'s `createMiddleware` and
    exports it as `proxy` (Next 16 renamed convention, not `middleware.ts`).
  - `src/messages/{fa,en}.json` — minimal `HomePage` keys so far.
  - `next.config.ts` wrapped with `createNextIntlPlugin`.
  - Installed `next-themes`; `src/components/theme-provider.tsx` (client
    wrapper) + `src/components/theme-toggle.tsx` (lucide sun/moon icons, not
    emoji).
  - Restructured routes: `src/app/page.tsx`/`layout.tsx` deleted, replaced by
    `src/app/[locale]/layout.tsx` (root `<html>`, `lang`/`dir` per locale,
    Vazirmatn+Inter+Geist_Mono fonts, `NextIntlClientProvider` +
    `ThemeProvider`) and `src/app/[locale]/page.tsx` (minimal home page with
    a locale switcher).
  - `globals.css`: `--font-sans` now resolves to Inter by default and
    Vazirmatn-first under `html[dir="rtl"]` (previously a self-referential
    no-op left by the shadcn scaffold).
  - Verified: `npx next typegen` + `npx tsc --noEmit` clean; dev server
    boots, `/` → `/fa` redirect works, both `/fa` and `/en` render with
    correct `lang`/`dir`/fonts (checked via `curl`, not just typecheck —
    per CLAUDE.md's UI-verification rule). DB connectivity already proven by
    the successful `prisma db seed` run.
  - **Phase 0 (Foundation) is now complete.** Next session should start
    Phase 1 (public directory browsing) per `memory/decisions.md`.

### Dev server note

A `next dev` instance from this session may still be running in the
background on `localhost:3000` (Turbopack). If starting a fresh one, check
for a stale process first (`next dev` itself will tell you and refuses to
double-bind) — this bit us once this session (see `memory/gotchas.md`).

## Handoff — 2026-08-24, end of session 1

**Read `memory/decisions.md`, `memory/architecture.md`, and
`memory/gotchas.md` before doing anything else.** The full 8-phase plan is
also at `C:\Users\rayaneh_pajooh\.claude\plans\typed-finding-babbage.md` on
this machine if it still exists.

### Where things stand: Phase 0 (Foundation), in progress

**Done:**
- Next.js 16 scaffold at `D:\Work\ReyLabs\Reyteam\YouTubersFa` — TypeScript,
  Tailwind v4, App Router, `src/` dir, ESLint flat config, import alias
  `@/*`.
- Git repo initialized (`git init` only — **no commits made yet**).
- shadcn/ui initialized (Base UI-based, see gotchas).
- Core dependencies installed: `prisma`, `@prisma/client`,
  `@prisma/adapter-pg`, `pg`, `dotenv`, `tsx`, `@types/pg`, `next-auth@beta`,
  `@auth/prisma-adapter`, `next-intl`, `zod`, `react-hook-form`,
  `@hookform/resolvers`, `bcryptjs`, `googleapis`, `node-cron`, `date-fns`,
  `nodemailer`, `sonner`.
- `prisma/schema.prisma` fully written — every model from the plan's data
  model section (identity/auth, directory, VIP/payments/shop, support/ops).
- `prisma.config.ts` written (driver-adapter style, dotenv-loaded).
- `src/server/db.ts` written (Prisma singleton with `@prisma/adapter-pg`,
  globalThis-cached for dev).
- `prisma/seed.ts` written (categories, games, tags, VIP ranks, departments,
  an admin + test user, 6 sample youtubers with games/tags/activities/stat
  snapshots) — **not yet run**.
- `.env` (local, gitignored) and `.env.example` (committed) written with all
  env vars the plan's integrations will need (DB, Auth.js, Google OAuth ×2,
  YouTube API, Zarinpal, reCAPTCHA, SMTP, cron secret).
- `docker-compose.yml` written; local Postgres container is running
  (`docker compose up -d` already executed once this session — container may
  or may not still be up when you resume; just re-run `docker compose up -d`
  if not, it's idempotent).
- First migration `20260824005006_init` applied against the dev DB; client
  generated once after that migration.
- Then `VipRank.name` was changed to `@unique` in the schema — this is a
  schema change **not yet reflected in an applied migration**.

### Immediate next step — needs your answer first

`npx prisma migrate dev` refused to apply the `VipRank.name` uniqueness
change non-interactively (Prisma wants confirmation since it's a
uniqueness-adding change, even though the table is empty). I asked the user
to choose between:

- **(a)** Consent to `npx prisma migrate reset --force` against the local
  dev DB — safe here since it's empty, dev-only, and lives in our own Docker
  volume, but still needs explicit per-instance consent per CLAUDE.md §8 and
  Prisma's own AI-agent safety gate (see `memory/gotchas.md` — do **not**
  set `PRISMA_USER_CONSENT_FOR_DANGEROUS_AI_ACTION` without the user's exact
  consent text for this specific instance), **or**
- **(b)** Hand-write the small `ALTER TABLE vip_ranks ADD CONSTRAINT ...
  UNIQUE (name)` migration SQL directly instead of resetting.

The user said they'd answer this in a new session rooted at this directory
— get that answer before touching the database further.

### After that's resolved, finish Phase 0

- `npx prisma generate` (schema changed, client needs regenerating)
- `npx prisma db seed` (seed script is written but hasn't run yet)
- next-intl setup: FA (RTL, primary) + EN (LTR) locale routing under
  `src/app/[locale]/`
- Root layout with `dir="rtl"|"ltr"` switching, dark mode (`next-themes`,
  not yet installed), Persian font (Vazirmatn) + Latin fallback (Inter) via
  `next/font`
- Design tokens in `src/app/globals.css` beyond the shadcn/ui defaults
- Smoke-test: run `npm run dev`, confirm the app boots, DB connects, both
  locales render, per CLAUDE.md's "actually run it, don't just typecheck"
  UI-verification rule
- Once Phase 0 is solid, proceed to Phase 1 (public directory browsing) per
  the plan — no need to check in again before continuing (user chose
  "build straight through, review at the end" as the execution pace), except
  for anything destructive/risky which always needs a fresh confirmation.

### Not started

Phases 1 through 8 in full — see `memory/decisions.md` for the phase list.
