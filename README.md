# YoutubersFa

A directory of Persian-speaking YouTube creators — browse/search/rate/favorite
channels, submit new channels for review, a VIP tier that unlocks video
uploads, a small shop, support tickets, and an admin panel for all of it.
Ground-up rewrite of a Laravel/Blade app, on Next.js 16 (App Router) +
PostgreSQL + Prisma 7, with Persian (RTL, primary) and English (LTR) locales.

## Stack

- **Framework**: Next.js 16, TypeScript, App Router, Turbopack
- **Styling**: Tailwind CSS v4 + shadcn/ui (Base UI, not Radix)
- **Database**: PostgreSQL, Prisma 7 via `@prisma/adapter-pg` (driver
  adapter — no native Prisma engine binary)
- **Auth**: Auth.js v5 (Credentials + Google), JWT sessions
- **i18n**: next-intl, `fa` (RTL, default) and `en` (LTR)
- **Payments**: Zarinpal (raw REST, no wrapper)
- **YouTube integration**: `googleapis` — a separate OAuth flow (not login)
  for channel linking/uploads, plus scheduled stats/activity sync
- **Background jobs**: `node-cron` in a standalone worker process
- **Tests**: Vitest (unit tests for the pure logic behind payments/sync)

## Docker, no .env needed

`docker compose up --build` works from a fresh clone with no `.env`: Postgres runs as its own container (data in `.runtime/`), a `migrate` service applies the migrations, then the web app (http://localhost:3000) and the worker start. Every variable has a dev default in `docker-compose.yml`; Google/YouTube/reCAPTCHA/SMTP/Zarinpal keys default to empty. Sample data and an admin user: `docker compose run --rm migrate npx prisma db seed`.

## Local development

Requires Node 22+, Docker (for local Postgres).

```bash
cp .env.example .env        # fill in secrets — see below
docker compose -f D:/Work/ReyLabs/ServerOps/local-dev/compose.yaml up -d   # shared local Postgres on localhost:5432
npm install
npx prisma migrate deploy
npx prisma generate
npx prisma db seed          # sample categories/games/tags/channels + an admin user
npm run dev                 # http://localhost:3000
```

The seed script prints the admin login it creates
(`admin@youtubersfa.local` by default — override via `SEED_ADMIN_EMAIL`/
`SEED_ADMIN_PASSWORD` env vars before seeding). There's no login page tied
to a specific URL beyond `/{locale}/login` — the admin panel lives at
`/{locale}/admin` and is only reachable once you've logged in with an
admin/superadmin account.

To run the sync worker locally (channel stats/activity sync, VIP expiry):

```bash
npm run worker
```

To run the test suite:

```bash
npm run test
```

### Environment variables

See `.env.example` for the full list with comments. A few are optional in
development and the app degrades gracefully without them:

- **Google OAuth** (`GOOGLE_CLIENT_ID`/`SECRET`, `YOUTUBE_OAUTH_CLIENT_ID`/
  `SECRET`): without these, Google login and channel-linking are inert
  (the buttons exist, clicking them will fail at Google's end).
- **`YOUTUBE_API_KEY`**: without it, the sync worker/cron route runs but
  every channel/activity fetch fails gracefully (logged, not crashing).
- **`ZARINPAL_MERCHANT_ID`**: without it, VIP/shop checkout creates a
  pending payment row and then reports a gateway error — the DB and UI
  paths work, the actual charge doesn't.
- **`NEXT_PUBLIC_RECAPTCHA_SITE_KEY`/`RECAPTCHA_SECRET_KEY`**: without
  these, the channel-request form has no CAPTCHA widget and skips
  verification server-side — fine for local dev, set both in production.
- **`SMTP_HOST`**: without it, "emails" (password reset, etc.) are just
  logged to the console instead of sent.

`AUTH_SECRET` and `CHANNEL_LINK_ENCRYPTION_KEY` (a 32-byte hex string) do
need real values even locally — Auth.js and the token-encryption helper
both throw without them. Generate them with:

```bash
openssl rand -base64 32   # AUTH_SECRET
openssl rand -hex 32      # CHANNEL_LINK_ENCRYPTION_KEY
```

## Deployment

Two production Dockerfiles live in `docker/`:

- `docker/Dockerfile.web` — the Next.js app, built with `output:
  "standalone"` (see `next.config.ts`) so the final image only contains
  the traced files each route actually needs, not the full
  `node_modules`.
- `docker/Dockerfile.worker` — the sync worker, running `worker/index.ts`
  via `tsx` as a long-lived process.

`docker-compose.yml` runs both (plus Postgres and a one-off `migrate`
service) with a plain `docker compose up --build`, using dev defaults for
every variable. For a real deployment, set real values in `.env` (it
overrides the defaults); the database password comes from `POSTGRES_PASSWORD`.

Before the first deploy (or after a schema change):

```bash
npx prisma migrate deploy
```

`migrate deploy` (not `migrate dev`) is the one to use in production/CI —
it applies pending migrations without the interactive prompts `migrate
dev` can trigger.

If self-hosting somewhere that can't run the long-lived worker process
(most serverless platforms), point an external scheduler at
`POST /api/cron/sync` instead, with `Authorization: Bearer $CRON_SECRET` —
see `src/app/api/cron/sync/route.ts`.

### Known scaling limitations

- **Video uploads** proxy the whole file through the Next.js server (a
  Server Action, capped at `experimental.serverActions.bodySizeLimit` in
  `next.config.ts`, currently 500MB) rather than a resumable direct-to-
  YouTube upload. Fine for a single Docker/VM deployment; would need
  reworking for a host with a hard body-size cap (e.g. most serverless
  platforms).
- **Rate limiting** (`src/lib/rate-limit.ts`) is an in-process sliding
  window — correct for one instance, not shared across multiple. Swap it
  for a Redis-backed limiter behind the same interface if this ever runs
  on more than one instance.

## Project structure

```
src/app/[locale]/...      Public routes, (auth)/, dashboard/, admin/
src/app/api/...            Auth.js, channel-link OAuth, payment callback, cron
src/components/            UI components (ui/ = shadcn primitives)
src/server/                db, auth, youtube/, payments/, email/, actions/
src/lib/                   Shared utilities, zod validation schemas
src/i18n/, src/messages/   next-intl config and FA/EN translations
worker/                    Standalone node-cron sync process
docker/                    Production Dockerfiles
prisma/                    Schema, migrations, seed script
memory/                    Project decisions/architecture/gotchas log
```

See `memory/architecture.md` and `memory/decisions.md` for the reasoning
behind the stack and data model choices, and `memory/gotchas.md` for
non-obvious framework/library behavior discovered while building this
(several dependencies here are newer major versions than most AI training
data expects — see `AGENTS.md`).
