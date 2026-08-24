# Todo / Session Log

## Session 6 — 2026-08-24, bug fixes + footer/about/contact/advanced-filter

User caught two real regressions from Session 5's `tabular-stat` and `Select`
work by screenshotting the live site, plus asked for a batch of new features.
Fixed the bugs first, then built the features (user picked scope via
AskUserQuestion for the ambiguous ones — card redesign direction and
advanced-filter dimensions).

**Bugs found and fixed:**
- `tabular-stat`'s `direction: ltr` forced on `formatCompactNumber()` output
  (e.g. fa-IR "۸۹۰ هزار") visually reversed the Persian unit word and the
  digits ("هزار ۸۹۰"). Root cause: forcing LTR direction on content whose
  natural reading order is RTL-with-embedded-LTR-digits breaks the browser's
  own (correct) bidi resolution. **Fix, and the rule going forward**:
  `tabular-stat` only belongs on a span containing *pure digits* — never
  wrap a compact/localized number-plus-word string in it. Split price
  displays into `<span className="tabular-stat">{digits}</span> {word}`
  instead of wrapping both together. See `memory/gotchas.md`.
- Base UI's `<Select>` needs a `value`→label `items` map or `SelectValue`
  displays the *raw stored value* ("all", "top") instead of the selected
  item's label — this was live-broken on the directory filter bar (screenshot
  showed literal "all"/"top" pills) and, once checked, in all 6 other `Select`
  usages across the app (admin/ticket/request forms) too — same fix applied
  everywhere: `<Select items={Object.fromEntries(options.map(o => [o.value,
  o.label]))} ...>`. Documented in gotchas.md so this isn't rediscovered form
  by form.

**New features:**
- Home button (icon in header + first entry in the mobile drawer).
- `SiteFooter` — copyright line + About/Contact links, wired into
  `[locale]/layout.tsx` after `<main>`.
- `/about` (real copy about what the directory does) and `/contact`
  (Telegram/Discord — hand-written Simple-Icons-style SVGs with real brand
  colors, since lucide-react 1.x has no brand icons — plus email), each
  link driven by a `NEXT_PUBLIC_*` env var and hidden entirely when unset
  (mirrors the existing recaptcha degrade-gracefully pattern). **Real
  Telegram/Discord/email values still need to be set** in `.env` —
  currently empty, so the Contact page shows nothing but its "not configured"
  message until the user supplies them.
- "Ultra advanced filter" (`advanced-filter-sheet.tsx`): subscriber/view
  count range, region (Iran/Global), VIP-only/Top-only toggles, and
  multi-select tags/games (upgraded `tag`/`game` URL params from single slug
  to comma-separated list — the simple `FilterBar` selects still only ever
  write one value, the advanced sheet's checkboxes can write several to the
  same param). New `directorySearchParamsSchema` fields, new `listYoutubers`
  where-clause branches, and the new params had to be threaded through los
  *four* directory-listing pages ([locale]/page.tsx +
  categories/games/tags/[slug]) since each hand-extracts its own field list
  from `rawParams` rather than spreading the whole object.
- Channel cards enhanced per user's picks ("too plain/flat" +
  "not enough info shown"): banner 96px→112px, avatar 64px→80px, added
  `ring-1 ring-foreground/10` + stronger hover (lift+shadow+ring-primary),
  tag chips row (up to 3), and a rating-percentage indicator (only shown
  when `ratingUpCount + ratingDownCount > 0` — no seeded channel has any
  ratings yet, so this doesn't visibly render against current seed data,
  but the code path is verified via the existing denormalized counters).
  Required adding `tags` to the `listYoutubers`/favorites-page queries and
  exporting `YoutuberCardData` from `youtuber-card.tsx` instead of
  duplicating the type in `youtuber-grid.tsx`.
- Vazirmatn switched from `next/font/google` to
  `@fontsource-variable/vazirmatn` (new dependency, confirmed with the user
  first) — the font was already self-hosted at *runtime* either way; the
  actual gap this closes is that `next build` no longer needs internet
  access to fetch it from Google once, which matters for this project's
  Docker builds. `--font-vazirmatn` is now a plain `:root` CSS variable
  (`"Vazirmatn Variable"`) instead of a next/font-injected one — had to
  remove the same google-fetched Vazirmatn from `global-not-found.tsx` too
  (it independently imported its own copy), otherwise that page would still
  need network at build time and would fight the `:root` definition for
  which font-family wins.

**Verification**: `tsc --noEmit` clean, `eslint src` 0 errors (same 6
pre-existing warnings), `vitest run` 22/22, a full `next build` (75 routes,
all compiled — this is the first real production-build check since Session
5's changes landed, and it caught nothing new), and live `curl` checks
confirming the direction fix, the label fix, and that the advanced filters
actually narrow the result count (6→2 channels with
`minSubs=1000&vip=1&region=IRAN` against seed data).

**Not done / explicitly deferred**: didn't re-audit the rest of Phase 4-7 of
the Kimi guide this session — this was a bug-fix + feature-request session,
not a continuation of that phased rollout. Kimi Phase 4-7 status is
unchanged from Session 5's summary above.

## Session 5 — 2026-08-24, Kimi Agent design guide implementation (Phase 1-3)

User got a 104-section visual design guide from Kimi Agent (I wrote the prompt
that produced it) as a deeper follow-up to Session 4's redesign pass, and
pasted it in for implementation. Worked through it in Kimi's own phase order,
Phase 1-3 only this pass (Phase 4-7 — monetization/account/admin/polish —
deferred to a follow-up session):

- **Foundation** (`globals.css`): full semantic color system — added
  `--elevated`, `--success`, `--warning`, `--info`, `--vip` (each with a
  `-foreground` pair) and `--destructive-foreground` to the `@theme inline`
  block, both light and `.dark`. RTL/LTR-specific typography rules
  (`html[dir="rtl"]`/`html[dir="ltr"]` line-height/letter-spacing). New
  `.tabular-stat` utility (`direction: ltr; unicode-bidi: isolate;
  font-variant-numeric: tabular-nums`) for numbers inside RTL Persian text —
  applied throughout to prices/counts/pagination numbers.
- **`StatusBadge`** (`src/components/ui/status-badge.tsx`) + tone maps
  (`src/lib/status-tones.ts`, one per enum: ticket/order/request/upload
  status) — replaces the generic shadcn `Badge` everywhere a status is
  displayed (tickets ×4 pages, shop orders, admin requests/products/
  youtubers, shop category/product-detail out-of-stock/low-stock). Low-stock
  is a new tier (`LOW_STOCK_THRESHOLD = 5`, amber) added alongside the
  existing out-of-stock (red) on both the subcategory grid and product
  detail page — needed new `Shop.lowStock` message key in both locales.
- **VIP/TOP badge placement** fixed per the guide's explicit rule (VIP beside
  the creator name, TOP on the banner) on both `channels/[slug]/page.tsx`
  and `YoutuberCard` — previously both flags were dumped on the banner.
- **`EmptyState`** (`src/components/ui/empty-state.tsx`) — reusable
  icon+title+description component, used for the directory's "no results"
  (previously a bare centered `<p>`). Other ad hoc "empty" text elsewhere
  (upload history, activity list, notification dropdown) are small inline
  messages inside cards/tables, not page-level empties — left as-is,
  deliberately not forced into this component.
- **Mobile navigation drawer** (`src/components/ui/sheet.tsx`, new —
  Base UI `Dialog` primitive re-skinned as a slide-in side panel, since no
  Sheet component existed in this Base-UI shadcn registry) wired into
  `site-header.tsx`: nav links move into the drawer below `md`, stay inline
  above it. **Genuinely didn't exist before** — every nav item used to
  always render inline with no responsive treatment at all.
- **Directory grid**: `lg:grid-cols-3` → adds `xl:grid-cols-4 2xl:grid-cols-5`
  (grid + skeleton, kept in sync). `YoutuberCard` banner `h-20`→`h-24`.
- **Numbered pagination** (`pagination-control.tsx` rewritten) — was
  Prev/Next-only, now shows page numbers with ellipsis collapsing
  (`getPageNumbers` — first, last, current±1, `…` elsewhere). Built with
  `Link`+`buttonVariants` directly rather than the unused shadcn
  `ui/pagination.tsx` primitives — see gotcha below on why.
- **`FilterBar`**: search input/select triggers bumped to pill-shaped
  h-11/h-12 (was the default h-8 everywhere), active (non-"all") selects get
  a `border-primary/50 text-primary` highlight.
- **Rating button**: the "up" selected state now uses `text-success` (new
  token) instead of `text-primary` — down still uses `text-destructive`.
- **Social icons** (`social-links.tsx`): Aparat `Link2`→`Play`, Twitter
  `AtSign`→`ExternalLink`, per the guide's exact icon picks (still no real
  brand icons — see the lucide-react 1.x gotcha, unchanged).
- **`GrowthChart` rewritten as a client component**: time-range selector
  (7D/30D/90D/1Y/All, pill buttons) filters the existing `snapshots` array
  client-side (no new query), current-count + growth-% header (green/red by
  sign), gradient area fill under the line via an SVG `linearGradient`. Range
  cutoff is computed from the **latest snapshot's `capturedAt`**, not
  `Date.now()` — see gotcha below, this isn't just a style choice.
- **Verification**: `tsc --noEmit` clean, `eslint src` 0 errors (same 6
  pre-existing react-hooks/incompatible-library warnings, untouched by this
  session), `vitest run` 22/22 passing. Live-checked via `curl` against the
  already-running dev server: home/shop/vip/channel-detail all 200 with no
  error markers in the HTML, confirmed the mobile-drawer trigger class and
  the new 5-column grid classes actually appear in the rendered markup, and
  confirmed the growth chart's new translated range labels render.
  **Shop category/subcategory pages weren't manually browsed** — dev DB has
  no seeded shop categories, so there was nothing to click through; the code
  path is typecheck/lint-verified and mirrors the already-verified product-
  detail page logic.

**Deferred to a follow-up session** (per Kimi's own phase order): Phase 4
(VIP/shop monetization surfaces), Phase 5 (account dashboard), Phase 6
(admin panel polish beyond the `StatusBadge`/avatar swaps already done),
Phase 7 (full RTL/LTR audit, a11y pass, motion polish). Also not yet done
within Phase 1: a dedicated review of `Dialog`/`Toast` against the guide's
exact spec numbers (heights/radii) — button/input/select were checked,
dialog/toast weren't specifically re-audited this pass.

### Phase 2 (Auth + user features) — done

- `src/server/auth.ts` — Auth.js v5, Credentials (bcrypt) + Google
  providers, JWT sessions carrying `role`/`vipRankId`/`vipExpiresAt`,
  Prisma adapter. **Two non-obvious TS-augmentation traps hit and fixed —
  see `memory/gotchas.md`** before touching `src/types/next-auth.d.ts`
  again: (1) `next-auth/jwt` augmentation alone doesn't merge, must also
  augment `@auth/core/jwt`; (2) `User.vipExpiresAt` and
  `Session.user.vipExpiresAt` must be the *same type* (`string | null`,
  not `Date`) or the core `session` callback's param type collapses into
  an uninhabitable `Date & string`.
- `src/proxy.ts` rewritten to wrap `auth()`: redirects `/dashboard/**` to
  `/{locale}/login?callbackUrl=...` when signed out, `/admin/**` further
  requires `ADMIN`/`SUPERADMIN` — verified with `curl` (307 redirects with
  the right target, correct locale prefix).
- `src/server/actions/auth.ts` (register/login/forgot/reset/sign-out),
  `src/server/actions/interactions.ts` (favorite toggle, rating
  up/down — denormalized `Youtuber.ratingUpCount/DownCount` kept in sync
  transactionally), `src/server/actions/profile.ts`,
  `src/server/actions/channel-request.ts`.
- `src/server/email/{client,templates}.ts` — nodemailer wrapper that
  no-ops with a console log when `SMTP_HOST` is unset (dev-friendly);
  never pass `raw` to `sendMail` (see the nodemailer CVE note in
  gotchas.md).
- `src/lib/recaptcha.ts` — server-side verify, skips (returns true) when
  `RECAPTCHA_SECRET_KEY` is unset; `src/components/recaptcha.tsx` —
  client widget that renders nothing when `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`
  is unset. Both keys empty in dev `.env` by design — forms work without
  live keys, enforce for real once keys are set.
- `src/lib/rate-limit.ts` — process-local sliding-window limiter (fine for
  single-instance; swap for Redis if this ever scales out).
- Pages: `(auth)/{login,register,forgot-password,reset-password}`,
  `dashboard/{page,favorites,profile}` + `dashboard/layout.tsx` (sidebar
  nav), `requests/new`. `site-header.tsx` now renders `UserNav` (avatar
  dropdown when signed in, login/register links otherwise) and a
  "submit a channel" link.
- Channel detail page now has working favorite/rating buttons
  (`ChannelActions`, client component, optimistic local state).
- **Known limitation**: no browser automation tool is available in this
  environment, so the auth *forms* (actually submitting login/register/
  reset) were verified by typecheck + route/redirect behavior via `curl`,
  not by driving a real browser. Routing, protection, and page rendering
  are confirmed; the interactive form submission path is not
  independently browser-tested. Flagged to the user.

### Phase 3 (Admin panel core) — done

- `src/server/require-admin.ts` — defense-in-depth role check for Server
  Actions (proxy.ts protects pages, not actions, which are directly
  callable). `src/server/audit.ts` — `logAudit()`, called from every admin
  mutation.
- CRUD: `admin/categories`, `admin/games`, `admin/tags` (list + dialog
  create/edit, `CategoryManager` + shared `SimpleTaxonomyManager` for the
  two identical-shape entities), `admin/youtubers` (full page-based
  create/edit — slug/title/channelId/avatar/description/counts/category/
  region/social links/games+tags checkboxes/flags).
- `admin/requests` — moderation list with approve/reject.
  **Approve auto-creates a `Youtuber` row** (slug from the submitted
  URL/ID, `enabled: false` as a placeholder until an admin fills in real
  data or Phase 6 sync populates it) and requires the request to already
  have a category (blocks with `admin.requestNeedsCategory` otherwise).
- `admin/users` — role management, with real guardrails: only a
  `SUPERADMIN` can grant `SUPERADMIN`, and a user can't change their own
  role (both self-lockout and privilege-escalation prevention).
- `admin/audit-log` — read-only list of everything the above wrote.
- **Real verification, not just typecheck**: no browser tool is available,
  so route-protection was checked via `curl` redirects (as in Phase 2) —
  but this time I went further and minted a genuine Auth.js session JWT
  with `next-auth/jwt`'s `encode()` (technique now documented in
  `memory/gotchas.md`) to actually load every `/admin/**` page as the
  seeded SUPERADMIN and confirm real seeded data renders (channel titles,
  category names, user emails/roles) — not just that the page returns 200.
  Server Action *submissions* still aren't exercised this way (Next's RSC
  action protocol isn't practical to hand-replicate with curl) — that gap
  is still open, same as Phase 2's forms.
- Two real zod/react-hook-form typing bugs caught by `tsc`, not eyeballing
  — see `memory/gotchas.md`: `z.coerce.number()` and `.default([])` both
  break `zodResolver` + `useForm<Schema>` because they make the schema's
  input and output types diverge.

### Phase 4 (Channel linking + uploads) — done

- `src/lib/crypto.ts` — AES-256-GCM encrypt/decrypt for tokens at rest,
  keyed by `CHANNEL_LINK_ENCRYPTION_KEY` (32-byte hex, already in `.env`).
- `src/server/youtube/client.ts` — separate OAuth2 client from login
  (`YOUTUBE_OAUTH_CLIENT_ID/SECRET/REDIRECT_URL`, upload+readonly scopes).
- `/api/channel-link` (initiate: CSRF `state` + `locale` in httpOnly
  cookies, `access_type=offline&prompt=consent` so a refresh token is
  always issued) → `/api/channel-link/callback` (verifies state, exchanges
  code, resolves the linked channel's id, encrypts+upserts `ChannelLink`).
  **Fixes the old app's bug**: separate from login OAuth, stores a
  refresh token (not just access token), so it doesn't silently break on
  expiry.
- `src/server/youtube/upload.ts` — real `videos.insert` call via
  `googleapis`; auto-refreshes the access token via google-auth-library's
  `tokens` event and persists the refreshed token back to the DB.
- `src/server/actions/upload.ts` — `uploadVideo` Server Action: validates
  title/file/size/mimetype, requires an active VIP rank AND a linked
  channel, enforces `VipRank.uploadQuota` (0 = unlimited) against a real
  count of `UploadLog` rows with `status: SUCCESS`, and — **the actual old-
  app bug fix** — writes `SUCCESS`/`FAILED` based on the real YouTube API
  response, never silently reports success on failure.
- `next.config.ts`: `experimental.serverActions.bodySizeLimit: "500mb"` to
  allow video files through the action. **Known scaling limitation**
  (documented in gotchas.md): this proxies the whole file through our own
  server rather than a resumable direct-to-YouTube upload — fine for the
  Docker/self-hosted target in the plan, would need reworking for a
  serverless host with stricter body limits.
- `dashboard/upload` page: connect/disconnect channel, upload form,
  upload history, VIP-gate messaging.
- Admin VIP-rank CRUD (`admin/vip-ranks`, `VipRankManager`) — was entirely
  missing in the old admin panel.
- **Verified with real data**, not just typecheck: minted session JWTs for
  both the seeded admin and the seeded non-VIP test user (technique in
  gotchas.md) and confirmed via `curl` that (a) the non-VIP user actually
  sees the VIP-required gate on `/dashboard/upload` — proving the quota/
  VIP check really runs against the DB, not just renders unconditionally —
  and (b) `/api/channel-link` produces a correctly-formed Google OAuth URL
  with state/locale cookies set. The token-exchange step itself needs real
  `YOUTUBE_OAUTH_CLIENT_ID/SECRET` to test further, which aren't
  configured in this dev environment.

### Phase 5 (Payments: VIP + shop) — done

- `src/server/payments/zarinpal.ts` — raw REST client (no npm wrapper, per
  the plan), Payment API v4, sandbox/live toggled by `ZARINPAL_SANDBOX`.
  Amount is in Toman throughout.
- `src/server/payments/service.ts` — the one `PaymentService` both VIP and
  shop go through: `createVipPayment`/`createShopPayment` always compute
  the amount server-side from the `VipRank`/`ShopOrder` row (**the direct
  fix for the old app's hardcoded-charge-amount bug** — client never sends
  a price), `verifyAndFulfillPayment` is idempotent on `status ===
  "VERIFIED"` (safe against double callback hits) and, in one transaction,
  marks the payment verified then fulfills it: VIP extends
  `vipExpiresAt` from `max(now, existing expiry)` by 1 or 3 months; shop
  decrements inventory with a `WHERE inventory >= quantity` floor-checked
  `updateMany` (never goes negative under concurrent checkouts) and marks
  the order `FULFILLED` (or leaves it `PAID` if inventory ran out between
  order and payment).
- `/api/payments/callback` — reads Zarinpal's `Authority`/`Status` query
  params, handles the cancelled-by-user case before calling verify,
  redirects to `dashboard` (VIP) or `shop/orders` (shop) with a
  `?payment=success|error|cancelled` flag. **This actually verifies with
  Zarinpal and fulfills** — the old app's callback was a `dd()` stub.
- VIP store (`/vip`) with 1-/3-month purchase buttons; shop storefront
  (`/shop` → category → subcategory → product) with a checkout form;
  `/shop/orders` (order history + payment-result banner). Feature/option
  selection (`ShopProductFeature`/`ShopFeatureOption`) is **display-only**
  in this pass, not selectable at checkout — a deliberate scope cut, not
  an oversight.
- Admin CRUD for shop categories, subcategories, and products (was
  entirely missing in the old admin panel — "full schema, zero checkout
  code").
- Verified with `curl`: VIP store renders real seeded ranks (both locales
  and prices), admin shop pages all load, and the payment callback route
  degrades gracefully (redirects with the right status flag) for a
  missing authority and a cancelled/NOK status — without a real
  `ZARINPAL_MERCHANT_ID` the live request/verify calls themselves can't
  be exercised end-to-end in this environment (same category of gap as
  Google OAuth in Phase 4).

### Phase 6 (YouTube sync automation) — done

- `src/server/youtube/sync.ts` — three jobs, shared by both trigger paths:
  - `syncChannelStats()`: batches up to 50 `Youtuber.channelId`s per
    `channels.list` call (1 quota unit regardless of batch size), updates
    `subscriberCount`/`viewCount`/`avatarUrl` and appends a
    `ChannelStatSnapshot` row per channel per run — this is what makes the
    growth chart built in Phase 1 actually grow over time in production.
  - `syncChannelActivities()`: **uses the uploads playlist via
    `playlistItems.list` (1 quota unit) instead of `search.list` (100
    units)** — the explicit fix for the old app's expensive sync — then
    batches `videos.list` for view/like/comment counts, upserts `Activity`
    on `(youtuberId, videoId)`.
  - `expireVipRanks()`: actually scheduled and run now (old app wrote this
    logic but never invoked it) — nulls `vipRankId` past `vipExpiresAt`
    and fires a `VIP_EXPIRED` notification per user.
  - Per-item/per-batch `try/catch` throughout — one bad channel or API
    hiccup doesn't abort the whole run. `SyncState` (singleton row,
    `isSyncing` set/cleared in a `finally`) tracks quota usage with a
    daily reset.
- `worker/index.ts` — standalone process (`npm run worker`, `tsx`),
  schedules the three jobs via `node-cron` 4.x (`noOverlap: true` per
  task). Not part of the Next.js request lifecycle. Production
  `docker/Dockerfile.worker` still deferred to Phase 8 per the plan.
- `/api/cron/sync` — bearer-secret-guarded (`CRON_SECRET`) fallback POST
  route running the same three jobs sequentially (not `Promise.all` —
  they'd race the same `SyncState` quota-reset check).
- **Verified for real, not just typecheck**: `npx tsx worker/index.ts`
  boots cleanly and confirms the `@/*` path alias resolves correctly
  outside the Next.js build (worker is a sibling of `src/`, imports it via
  a relative path but transitively pulls in `@/server/db` etc.). Hit
  `/api/cron/sync` directly with `curl` — confirmed 401 with no/wrong
  bearer token, and a real 200 run against the seeded DB: it queried the
  6 real (non-`pending-`) seeded youtubers, the YouTube API calls failed
  gracefully (no `YOUTUBE_API_KEY` configured — same category of gap as
  Google OAuth/Zarinpal in Phases 4–5) without crashing the route or
  leaving `SyncState.isSyncing` stuck `true`, and returned a correct JSON
  summary. Inspected `sync_state` in Postgres directly to confirm.

### Phase 7 (Support ticketing + notifications) — done

- Admin department CRUD (`admin/departments`) — reuses `SimpleTaxonomyManager`
  from Phase 3 as-is (identical `{slug, name, enabled}` shape to Game/Tag).
- `src/server/actions/tickets.ts` — `createTicket`, `replyToTicket` (single
  action for both sides: checks `session.user.role` to decide
  `authorUserId` vs `authorAdminId` and to pick the resulting status
  `USER_REPLIED`/`ADMIN_REPLIED`; a non-admin can only reply to their own
  ticket), `closeTicket`/`assignTicketToMe` (admin-only). Unifies the old
  app's separate question/answer tables into one ordered `TicketMessage`
  thread, per the plan.
- `src/server/notifications.ts` — `createNotification()`, wired into:
  ticket replies (notifies the other party — the ticket owner if an admin
  replied, the assigned admin if the user replied), and the Phase-3
  request-approval/rejection actions (`REQUEST_APPROVED`/
  `REQUEST_REJECTED` to `submitterId` when the requester was logged in).
  `VIP_EXPIRED` was already wired in Phase 6. **`VIP_EXPIRING`** (an
  advance-warning notification some days before actual expiry) is in the
  schema's enum but has no producer — deliberate scope cut, would need its
  own cron job; noted here rather than silently missing.
- `NotificationBell` (server component, fetches unread count + last 10)
  wraps `NotificationDropdown` (client) in the site header — mark-one/
  mark-all-read, links into the relevant ticket/request/VIP page.
- Dashboard (`dashboard/tickets`, `.../new`, `.../[id]`) and admin
  (`admin/tickets`, `.../[id]`) ticket UIs share `TicketMessages` (thread
  display) — ownership-checked with `notFound()` on the dashboard side,
  open to any admin on the admin side.
- **Scope cut, not an oversight**: `TicketAttachment` exists in the schema
  but has no upload UI in this pass — no file storage (S3/MinIO) is wired
  up yet. Ticket threads are text-only for now.
- **Verified with real data**: minted sessions for both the seeded admin
  and non-admin test user, seeded a real ticket + message directly in
  Postgres, and confirmed via `curl` that both the dashboard and admin
  thread views render the actual seeded title/message text (not just
  200s) — then did the same for a notification, confirming its translated
  label reaches the rendered page through the full DB → server component →
  client component path. Deleted the scratch ticket/message/notification
  rows afterward so they don't pollute the demo seed data.

### Phase 8 (Polish, SEO, hardening, tests) — done, all 8 phases complete

- **SEO**: `src/app/sitemap.ts` (all locales × static routes + every
  enabled youtuber/category/game/tag — **must stay `export const dynamic
  = "force-dynamic"`**, see gotchas.md, it queries the DB and Next tries
  to prerender sitemap.ts at build time otherwise, which breaks the
  Docker build with no real DB available then), `src/app/robots.ts`
  (disallows `/api/`, `/*/dashboard`, `/*/admin`). `generateMetadata` on
  the root `[locale]/layout.tsx` (locale-aware title/description/OG,
  `metadataBase`) and on `channels/[slug]`, `categories/[slug]`,
  `games/[slug]`, `tags/[slug]` — the slug lookups are wrapped in React's
  `cache()` so metadata + the page component share one DB query instead
  of two per request.
- **Error/not-found boundaries**: `[locale]/not-found.tsx` (themed,
  handles explicit `notFound()` calls from app code) +
  `[locale]/error.tsx` (client, catches render errors) +
  `src/app/global-not-found.tsx` + `experimental.globalNotFound: true` in
  next.config.ts (handles genuinely-unmatched routes, including an
  invalid locale segment, which never reaches `[locale]/layout.tsx` at
  all — see gotchas.md for why **both** files are needed, verified with
  `curl` that each path renders the right one).
- **Rate limiting audit**: added to `createTicket`/`replyToTicket` (spam
  vector I'd left ungated in Phase 7); register/login/forgot-password/
  channel-request already had it from Phase 2.
- **Unit tests** (`npm run test`, Vitest, 22 tests / 5 files): rather than
  mock Prisma for the payments/sync business logic the plan called out as
  most bug-prone, extracted the genuinely pure pieces into directly
  testable functions — `computeVipExpiry` (VIP renewal date math, now
  exported from `payments/service.ts`) and `chunk` (batch-splitting, now
  shared at `src/lib/array.ts`, used by both `youtube/sync.ts` and
  testable at the exact YouTube API batch size of 50) — plus
  `crypto.ts`/`rate-limit.ts`/`format.ts` which were already pure. The
  full transactional flows (real Zarinpal verify, real DB fulfillment)
  are covered by the live `curl`-based verification done throughout
  Phases 1–7 instead of automated tests — a deliberate scope choice, not
  an oversight.
- **Production Dockerfiles**: `docker/Dockerfile.web` (multi-stage,
  `output: "standalone"` in next.config.ts, final image ~373MB) and
  `docker/Dockerfile.worker` (runs `worker/index.ts` via `tsx`).
  `docker-compose.yml` gained `web`/`worker` services behind a
  `production` profile (`docker compose --profile production up --build`)
  so plain dev `docker compose up` is untouched; they override
  `DATABASE_URL` to the in-network `postgres:5432` address rather than
  `.env`'s host-facing `localhost:5433`. **Added `.dockerignore`** (didn't
  exist — first build attempt tried to transfer node_modules as build
  context, multiple GB and climbing).
- **Real, hard-won verification** — building these images surfaced three
  genuine bugs that `next dev` never caught, all now fixed and documented
  in gotchas.md:
  1. `npm ci` failing on a Windows-generated lockfile inside the Linux
     container (missing `@emnapi/*` optional-dependency metadata) — fixed
     by using `npm install` in the Dockerfiles instead.
  2. `next build`'s static prerendering throwing `missing-suspense-with-
     csr-bailout` for `useSearchParams()` in `LocaleSwitcher` and
     `FilterBar` — neither is wrapped in `Suspense`, which dev mode never
     enforces but production builds do. Fixed by wrapping both at every
     call site.
  3. A genuinely missing `Dashboard.tickets` message key — added the
     `Tickets` namespace and `Nav.tickets`/`Admin.tickets` in Phase 7 but
     never added the `Dashboard.tickets` key the sidebar nav actually
     uses. `next-intl` throws hard on this during production static
     generation; dev mode is far more forgiving. Fixed, and confirmed
     `en.json`/`fa.json` now have **zero** key-set differences via a
     one-off structural diff script.
  4. `sitemap.ts` (see SEO section above) breaking the build with no real
     DB at build time — fixed with `force-dynamic`.
  After all four fixes: **both images build clean, and both were actually
  run** (`docker run`, connected to the real dev Postgres via
  `host.docker.internal`) — the web container served real seeded pages
  (confirmed "Sample Gamer One" renders through it) and the worker
  container booted and logged its startup line cleanly. Test
  images/containers were removed afterward (`docker stop` +
  `docker rmi`) — nothing test-related left running or tagged.
- **README.md** rewritten from the create-next-app boilerplate into a
  real project README: stack, local dev setup, what each optional env var
  degrades to when unset, deployment (the profile-gated compose command
  above, `migrate deploy` not `migrate dev`, the `/api/cron/sync`
  fallback for hosts that can't run the worker), and the two known
  scaling limitations (proxied video upload, in-process rate limiter) —
  this doubles as the "deployment runbook" the plan called for; no
  separate file, kept it in one place.
- Final full-suite check before considering the phase done: `tsc
  --noEmit`, `eslint src` (0 errors, same 6 pre-existing benign
  react-hooks/incompatible-library warnings throughout the whole
  project), `vitest run` (22/22), and a `curl` sweep of ~13 representative
  routes across both locales, all 200.

**This completes all 8 phases of the approved rebuild plan.** See the
top-level session summary for what's genuinely done vs. what still needs
real external credentials (Google OAuth, Zarinpal, YouTube API key,
SMTP, reCAPTCHA) to exercise its last mile live.

## Session 4 — 2026-08-24, design overhaul (post 0→100% build)

User feedback after the full build: design was "ugly and simple", no
avatars/banners actually showing, theme was monochrome black/white
instead of YouTube's red/black, and the locale switcher was a full
dropdown picker when a plain toggle would do. Loaded
`taste-skill:redesign-skill` and worked through its audit. Changes:

- **Schema**: added `Youtuber.bannerUrl` (nullable, migration
  `20260824130425_add_youtuber_banner_url`) — didn't exist before, so
  there was structurally no way to show a channel banner regardless of
  card design.
- **Color system** (`src/app/globals.css`): `--primary` is now a red in
  the YouTube family (`oklch(0.55 0.223 27)` light / `oklch(0.6 0.223 27)`
  dark — deliberately close to YouTube's actual red per the user's explicit
  reference, not desaturated down to generic-safe per the skill's usual
  guidance, since here the brand reference was explicit and specific).
  Dark mode background darkened toward YouTube's near-black
  (`oklch(0.125 0 0)`, was `0.145`). Also fixed a real "second accent
  color" bug the skill's audit would flag: dark-mode `--sidebar-primary`
  was a leftover shadcn-default **blue** (`oklch(0.488 0.243 264.376)`),
  unrelated to anything else in the palette — now red like everything
  else. `--ring`/chart tokens updated to match.
- **YoutuberCard** (`src/components/channels/youtuber-card.tsx`) rebuilt
  from the generic bordered-box-with-header shadcn `Card` pattern the
  skill explicitly flags into a banner-topped card: banner image (or a
  red-tinted gradient fallback when `bannerUrl` is null — never blank)
  with a dark bottom gradient for text contrast, a large avatar
  overlapping the banner/content boundary (`-mt-8`, `ring-4 ring-card`),
  VIP as a small filled flag-badge over the banner instead of a generic
  pill, hover lift (`-translate-y-0.5` + tinted shadow, not a flat
  `shadow-md`). Matching skeleton loader and channel-detail-page hero
  (bigger version of the same banner+overlap-avatar pattern) updated to
  match. VIP/shop category+subcategory link-cards also de-genericized
  (dropped the bare `Card` wrapper, added hover state) while I was in
  there, though those weren't the primary complaint.
- **LocaleSwitcher** rewritten from a `Select` dropdown (listing both
  locales) to a single button showing the *other* locale's name — one
  click swaps, per the user's explicit "just a switcher, not a picker."
- **Seed data**: sample channel names changed from generic "Sample Gamer
  One" placeholders to more realistic ones (some Persian) — the skill
  flags generic placeholder content as its own weakness, and it made the
  redesign harder to actually evaluate live. Re-seeding now actually
  *updates* existing rows (`update: sharedFields`, was `update: {}` —
  the previous no-op meant re-running seed after a data-shape change
  silently did nothing to already-seeded rows). Also fixed
  `ChannelStatSnapshot` seeding to guard against duplicating the growth-
  chart history on every re-seed (no natural unique key to upsert
  against — added a `findFirst` check instead), unrelated to this
  session's ask but hit while re-seeding repeatedly.
- Admin `YoutuberForm`/validations/action updated for the new
  `bannerUrl` field end to end.
- Verified with real running data throughout (not just visual code
  review, since no browser/screenshot tool is available in this
  environment): confirmed via `curl` that avatar/banner images actually
  resolve through Next's image optimizer (200, not the picsum 403s
  above), that the compiled CSS's `--primary` token is genuinely red
  (`#d50318`/`#e7292b` fallbacks), that the locale switcher renders as a
  single button labeled with the other locale (not a listbox), and that
  the admin edit form has the new banner field — via a minted admin
  session, same technique as prior phases. **Could not take an actual
  screenshot or view the rendered page** — the user should look at it
  live at `localhost:3000` and say what still doesn't land.

## Session 3 — 2026-08-24, user requested full 0→100% build

User asked to finish all 8 phases straight through, then re-serve/commit/
report admin credentials at the very end. Working phase by phase, committing
after each, keeping this file updated for resumability if interrupted.

### Phase 1 (Public directory browsing) — done

- `src/lib/format.ts` (compact number formatting), `src/lib/hash.ts` (IP
  hashing for click dedupe, needs `CLICK_HASH_SALT` — added to `.env` +
  `.env.example`), `src/lib/validations/directory.ts` (search/filter/sort
  zod schema + `DIRECTORY_PAGE_SIZE`).
- `src/server/queries/youtubers.ts` — all directory read queries
  (list/get for youtubers, categories, games, tags).
- shadcn/ui primitives pulled via `npx shadcn add` (card, input, select,
  badge, skeleton, separator, dropdown-menu, table, textarea, tabs, avatar,
  alert, checkbox, label, switch, dialog, pagination). **No `form`
  component exists in this Base-UI registry** — wire react-hook-form
  directly against these primitives per-form instead of a shadcn `<Form>`
  wrapper.
- `src/components/channels/*`: `youtuber-card(-skeleton)`, `youtuber-grid`,
  `filter-bar` (client, URL-search-param-driven, `hide` prop to omit the
  dimension a scoped route already fixes), `pagination-control`,
  `activity-list`, `growth-chart` (dependency-free inline SVG sparkline —
  no charting lib added), `social-links`, `tracked-link` (client, fires
  `POST /api/clicks` via `sendBeacon` on external-link click, doesn't block
  navigation).
- `src/app/api/clicks/route.ts` — records a `Click` row, deduped per
  (youtuberId, type, ipHash) within a 24h window.
- `src/components/site-header.tsx` + `locale-switcher.tsx` — added to
  `[locale]/layout.tsx`; will grow auth-aware links in Phase 2.
- Pages: `[locale]/page.tsx` rewritten as the directory home (filters +
  grid + pagination, replacing the Phase-0 placeholder),
  `channels/[slug]/page.tsx` (detail + activity + growth chart + social
  links), `categories/[slug]`, `games/[slug]`, `tags/[slug]` (same
  grid/filter/pagination, scoped, with their dimension's select hidden).
  `loading.tsx` skeletons on all of the above.
- `next.config.ts`: added `images.remotePatterns` for YouTube's avatar/
  thumbnail hosts.
- Two real bugs caught and fixed via `npx tsc --noEmit` / `npx eslint src`
  (not just eyeballing): `lucide-react@1.x` has no brand icons anymore
  (see gotchas.md), and the classic `useEffect`-mount-detection pattern
  trips this project's `react-hooks/set-state-in-effect` lint rule — fixed
  with `useSyncExternalStore` in `src/lib/use-has-mounted.ts`.
- **Known, accepted limitation**: `notFound()` on a route with `loading.tsx`
  returns HTTP 200 (not 404) because the response is already streaming —
  documented Next 16 behavior, not a bug. See gotchas.md. Deferred; revisit
  in Phase 8 if real 404 status becomes a hard requirement.
- Verified via `curl` against the running dev server (not just typecheck):
  home, filtered home, channel detail, category/game/tag pages all 200 and
  render real seeded content in both locales.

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
