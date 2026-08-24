# Decisions

Append-only log. Newest entries on top.

## 2026-08-24 — Full rewrite approved: Laravel → Next.js/Node.js

Decided to rebuild `d:\Work\Personal\YoutubersFa` (Laravel 7, Persian YouTube
creators directory) from scratch as this Next.js project, rather than
incrementally migrating. Reasoning: the old app has real, end-to-end-breaking
bugs (VIP payment flow never actually verifies/activates — hardcoded charge
amount + a `dd()` stub callback; YouTube sync is 100% manual, no cron; VIP
auto-expiry logic exists but is never invoked; video-upload result is
discarded and always reported success; a shop module has full schema but zero
checkout code; several admin CRUD screens don't exist at all — VIP ranks,
departments, shop, real site settings; a "channel tags" feature is
half-built/orphaned; missing DB columns referenced by code; no unique
constraint on ratings) plus a dated Bootstrap/Blade UI with no dark mode,
skeleton loading, or real design system. Old app stays untouched as reference
only — never edit it.

**Full plan** (data model rationale, project structure, auth/YouTube-sync/
payments design, design-system approach, 8-phase build order, verification
strategy) is saved at
`C:\Users\rayaneh_pajooh\.claude\plans\typed-finding-babbage.md` — read that
file if it still exists. This entry duplicates the load-bearing decisions in
case that file is ever cleaned up.

### Confirmed stack decisions (asked via AskUserQuestion, all confirmed)

- **Database/ORM**: PostgreSQL + Prisma (not MySQL — chosen for native JSON/
  array support and being the standard modern Next.js pairing).
- **Data**: fresh seed data, no migration of real rows from the old MySQL DB.
- **New-feature process**: propose a bug-fix + new-feature list as part of
  the plan for approval, rather than deciding unilaterally. That list is
  reproduced below.
- **Auth**: Auth.js (NextAuth v5) with a single `User` table + `role` field,
  not separate `users`/`admins` tables like the old app.
- **Execution pace**: build straight through all 8 phases with minimal
  interruption; user reviews the finished result at the end rather than
  checkpointing after every phase. This does **not** override the
  destructive-action confirmation rule (CLAUDE.md §8) — migrations, resets,
  force-pushes etc. still always need explicit per-instance sign-off.
- **Channel tagging**: rebuild it properly (real `Tag` model, many-to-many,
  admin CRUD, public filtering) rather than dropping it — the old
  implementation was orphaned/broken (missing model, misplaced views, dead
  AJAX call), but the user wants the feature to actually exist this time,
  not to be cut.

### Bug fixes designed in from the start (not reproduced from the old app)

- VIP purchase charges the real server-computed price; Zarinpal callback
  actually verifies payment and activates VIP.
- YouTube sync runs on a schedule (worker cron), not manual-only.
- VIP auto-expiry job is wired up and actually runs.
- Video upload success/failure is handled and logged for real.
- Shop has a working checkout (order → payment → fulfillment → inventory
  decrement), sharing one payment abstraction with VIP.
- Full admin CRUD for VIP ranks, departments, shop entities, site settings,
  and channel tags (all missing in the old admin panel).
- Ratings have a DB-level unique constraint (one vote per user per channel);
  rating counts are denormalized (`Youtuber.ratingUpCount/ratingDownCount`)
  instead of computed live per page render.
- Channel-request form validation/captcha is consistent across FA and EN
  (old EN form had none).
- Channel-link OAuth (for uploads) is separate from login OAuth and stores a
  refresh token, so it doesn't silently break after token expiry like the
  old app's access-token-only storage.

### New capabilities beyond the old app

- Historical stats snapshots (`ChannelStatSnapshot`) → real subscriber/view
  growth charts (impossible in the old app, which only kept latest values).
- Dark mode, skeleton loading / Suspense streaming throughout, RTL(FA)/
  LTR(EN) design system on Tailwind + shadcn/ui.
- Notifications (ticket replies, request decisions, VIP expiry warnings).
- User dashboard consolidating favorites, ratings, tickets, VIP status,
  upload history.
- SEO: metadata, sitemap, OG images per channel.
- Rate limiting on public forms (beyond captcha).
- Admin audit log for moderation/config actions.

### Build phasing (from the approved plan)

All 8 phases complete as of 2026-08-24 (session 3, in response to the
user's explicit "finish everything, 0 to 100%" request). Each phase's
commit and verification detail lives in `memory/todo.md`; this list is
now a historical record of the plan, not a status tracker.

0. Foundation — scaffold, Tailwind+shadcn/ui, Prisma+Postgres, schema,
   next-intl FA/EN + RTL/LTR layout, dark mode, seed data. **✓ done**
1. Public directory browsing **✓ done**
2. Auth + user features (favorites, ratings, channel-request form, profile) **✓ done**
3. Admin panel core (categories/games/tags/youtubers CRUD, request
   moderation, users, audit log) **✓ done**
4. Channel linking + uploads (custom OAuth, quota enforcement) **✓ done**
5. Payments (VIP + shop) via one `PaymentService` + Zarinpal **✓ done**
6. YouTube sync automation (worker + node-cron, trend charts) **✓ done**
7. Support ticketing + notifications **✓ done**
8. Polish, SEO, hardening, tests **✓ done**

Genuinely untested end-to-end (needs real third-party credentials not
present in this dev environment): live Google OAuth (login + channel
linking), live YouTube Data API calls, live Zarinpal charges, live SMTP
delivery, live reCAPTCHA verification. All of these were built to degrade
gracefully without credentials and their surrounding code paths (DB
writes, error handling, UI states) were verified live — see
`memory/todo.md` phase-by-phase for exactly what was and wasn't
exercised.
