# Architecture

## What this project is

Ground-up rewrite of `d:\Work\Personal\YoutubersFa` (a Laravel 7 / Blade / MySQL
Persian YouTube-creators directory) as a Next.js/Node.js app, at
`D:\Work\ReyLabs\Hidden\Reyteam\YouTubersFa`. The old app is a **read-only reference**
— never edit it. Full audit findings and the approved build plan (all 8
phases) live at `C:\Users\rayaneh_pajooh\.claude\plans\typed-finding-babbage.md`
on this machine, and are also summarized in `memory/decisions.md` so they
survive even if that external file is ever cleaned up.

## Stack

- **Framework**: Next.js 16 (App Router, TypeScript, `src/` dir, import alias
  `@/*` → `./src/*`, Turbopack by default, ESLint flat config). Node.js 22
  locally; Next 16 requires Node 20.9+.
- **Styling**: Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`,
  tokens in `src/app/globals.css`) + shadcn/ui (current CLI generation, built
  on **Base UI** — `@base-ui/react` — not Radix).
- **Database**: PostgreSQL 16, run locally via `docker-compose.yml`
  (service `postgres`, already `docker compose up -d`'d once). Connection:
  `postgresql://youtubersfa:youtubersfa@localhost:5432/youtubersfa`.
- **ORM**: Prisma 7 (`prisma`, `@prisma/client`), driver-adapter based:
  `@prisma/adapter-pg` + `pg`. See `memory/gotchas.md` for the several
  breaking changes vs. older Prisma versions — the config shape here is not
  what older training data expects.
  - Schema: `prisma/schema.prisma`
  - CLI config: `prisma.config.ts` (root)
  - Generated client: `src/generated/prisma/` (gitignored), import via
    `@/generated/prisma/client`
  - App singleton: `src/server/db.ts` (exports `db`, adapter-based,
    globalThis-cached for dev hot-reload)
  - Seed script: `prisma/seed.ts` (`prisma db seed`, not auto-run by migrate)
- **Auth**: Auth.js v5 (`next-auth@beta`, currently `5.0.0-beta.32`) +
  `@auth/prisma-adapter`. Single `User` model with a `role` enum
  (`USER`/`ADMIN`/`SUPERADMIN`) — no separate admins table. Credentials +
  Google login providers. Channel-linking (for YouTube uploads) is a
  **separate** custom OAuth flow, not part of Auth.js — see `ChannelLink`
  model and the plan's Auth design section.
- **i18n**: `next-intl`, Persian (FA, RTL, primary) + English (EN, LTR).
- **Validation**: `zod` + `react-hook-form` + `@hookform/resolvers`.
- **YouTube integration**: `googleapis`.
- **Payments**: Zarinpal — custom client (no npm wrapper), raw REST calls.
- **Scheduled jobs**: `node-cron` in a standalone `worker/` process (planned,
  not yet built), with a bearer-secret-guarded `/api/cron/sync` route as
  fallback trigger.
- **Email**: `nodemailer` (see gotchas re: a known unfixed CVE — mitigated by
  usage pattern, not by a version bump).
- **Passwords**: `bcryptjs`.
- **Toasts**: `sonner`.

## Data model

Full schema is in `prisma/schema.prisma` — read it directly rather than
duplicating field lists here (this file is for reasoning/history, not a
schema mirror, per the memory-system rule above). Model groups:

- **Auth.js**: `Account`, `Session`, `VerificationToken` (login only)
- **Identity**: `User`, `ChannelLink`, `Favorite`
- **Directory**: `Category`, `Game`, `Tag`, `Youtuber`, `YoutuberGame`,
  `YoutuberTag`, `Activity`, `ChannelStatSnapshot`, `Rating`, `Click`,
  `ChannelRequest`
- **VIP/payments/shop**: `VipRank`, `ShopCategory`, `ShopSubCategory`,
  `ShopProduct`, `ShopProductFeature`, `ShopFeatureOption`, `ShopOrder`,
  `Payment`, `UploadLog`
- **Support/ops**: `Department`, `Ticket`, `TicketMessage`,
  `TicketAttachment`, `SiteSetting`, `SyncState`, `AuditLog`, `Notification`

## Planned project structure (per the approved plan)

```
src/app/[locale]/...          public routes, (auth)/, (dashboard)/, (admin)/
src/app/api/...                auth, channel-link, payments/callback, cron/sync
src/components/ui/             shadcn/ui primitives
src/components/{channels,dashboard,admin}/
src/server/{db,auth}.ts
src/server/youtube/{client,sync}.ts
src/server/payments/{zarinpal,service}.ts
src/server/email/
src/server/actions/
src/lib/{utils,rate-limit}.ts  src/lib/validations/
src/i18n/   src/messages/{fa,en}.json
src/proxy.ts                   (Next 16 renamed middleware — see gotchas)
worker/                        standalone node-cron process
docker/                        Dockerfiles (web, worker)
```

Not all of this exists yet — check `memory/todo.md` for current progress
before assuming a path is populated.
