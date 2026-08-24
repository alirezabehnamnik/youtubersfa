# Gotchas

## `direction: ltr` on a span breaks mixed word+digit RTL strings — only isolate pure digits

The `.tabular-stat` utility (`direction: ltr; unicode-bidi: isolate;
font-variant-numeric: tabular-nums;`, added in Session 5 for §9 of the Kimi
design guide) is only safe on a span containing **pure digits** — a plain
number with no surrounding words. Applied to `formatCompactNumber()`'s
fa-IR output (e.g. `"۸۹۰ هزار"`, 890 thousand) it visually reversed the
Persian unit word and the number to `"هزار ۸۹۰"` — user caught this from a
live screenshot. Root cause: normal RTL text already handles embedded LTR
digit runs correctly via the browser's own bidi algorithm (digits render as
a left-to-right island positioned correctly within the right-to-left flow);
forcing the *whole* container to `direction: ltr` overrides that and
reorders the RTL word relative to the digit run instead of just stabilizing
the digits' internal order.

**Rule going forward**: never wrap a compact/localized number-plus-word
string (anything through `formatCompactNumber()`, or a price followed by a
currency word like `t("toman")`/`تومان`) in `.tabular-stat` as one span. If
you want tabular alignment on a price display, split it —
`<span className="tabular-stat">{price.toLocaleString()}</span> {t("toman")}`
— so only the digit run is isolated and the currency word stays a normal
sibling in natural document order. Fixed instances: `YoutuberCard`'s
subscriber/view stats, `GrowthChart`'s current-count header, and every shop
price display (`shop/[cat]/[subcat]`, `shop/orders`, `shop/products/[slug]`).

## Base UI's `<Select>` shows the raw stored value unless given an `items` map

Every `Select` in this app (7 usages: the directory `FilterBar`, and six
admin/ticket/request forms) rendered the trigger showing the literal stored
value (`"all"`, `"top"`, a cuid) instead of the selected option's translated
label — caught from a live screenshot showing literal `"all"`/`"top"` text
in the filter pills. Base UI's `Select.Value` is a dumb label — unlike
Radix, it does **not** automatically look up the matching `Select.Item`'s
children to render as the trigger text. It needs either a `children`
render-function (`<Select.Value>{(v) => labels[v]}</Select.Value>`), or
(the fix used everywhere here) an `items` prop on `Select.Root` itself:
`Record<string, ReactNode>` mapping value → label, which `SelectValue`
then resolves from automatically:

```tsx
<Select
  items={Object.fromEntries(options.map((o) => [o.value, o.label]))}
  value={value}
  onValueChange={onChange}
>
```

**This is not optional or Select-instance-specific** — every future
`Select` in this codebase needs an `items` map from day one, or it will
silently show raw values with no type error and no visual sign anything's
wrong until someone actually looks at a populated dropdown. Grep for
`<Select\b` before assuming an existing one is correct.

## React Compiler treats `Date.now()`/`new Date()` inside render/`useMemo` as an error, not a warning

Hit while building the growth chart's time-range filter (`GrowthChart`,
computing a cutoff timestamp from "now minus N days"). `eslint`'s
`react-hooks/purity` rule (React Compiler's ruleset, already enabled in this
project's flat config) hard-**errors** — not warns — on calling `Date.now()`
(or any other impure function) directly inside a component body or a
`useMemo` callback, since it makes the render non-idempotent. This blocks
`eslint src` from passing cleanly (treated as a real lint error in CI, per
this project's zero-tolerance verification bar).

**Fix used**: don't reach for wall-clock time inside render at all when the
"now" you actually care about can be derived from the data itself — for a
chart filtering a `capturedAt`-ordered snapshot array, use the **last
snapshot's own timestamp** as the reference point instead of
`Date.now()`. Beyond satisfying the lint rule, this is arguably more correct
anyway (chart ranges relative to the data's own freshness, not clock skew
between server/client). If a component genuinely needs live wall-clock time,
the correct pattern is reading it in a `useEffect`/event handler (not
render) or via `useState(() => Date.now())` initialized once, not calling it
inline on every render.

## Base UI's `render` prop uses the *outer* component's children, not the render element's own

Base UI (`@base-ui/react`, what this project's shadcn registry is built on —
see the existing Radix-vs-Base-UI gotcha below) has a `render={<element />}`
prop pattern used throughout `src/components/ui/*` (`Button`, `Dialog`,
`Select`, etc.) to swap the underlying DOM element/component while keeping
the wrapper's behavior. The non-obvious part: **children passed to the
outer component win** — if the outer component has its own `children`, any
children written directly on the `render` element are ignored/replaced, not
merged. Confirmed by reading `dialog.tsx`'s `DialogPrimitive.Close
render={<Button variant="outline" />}>Close</...Close>` (children on the
*outer* `Close`, none on the inner `Button`) and by hitting a real `tsc`
error building a numbered-pagination `Sheet` trigger: passing
`render={<Link href={...}>{label}</Link>}` while also giving the outer
component its own `children` doesn't work as "pick whichever has content" —
it's a hard override, and worse, some of this project's own thin wrappers
around Base UI primitives (e.g. `PaginationLink` in `ui/pagination.tsx`)
**don't forward an arbitrary `render` prop at all** — they hardcode
`render={<a {...props} />}` internally and only accept standard anchor
props. That's why `pagination-control.tsx` was rewritten to use `Link` +
`buttonVariants` classes directly instead of the `ui/pagination.tsx`
primitives — those primitives render a plain `<a>`, which would silently
drop next-intl's locale-prefixing that the `Link` component provides.
**Rule of thumb**: when composing a new `render`-based wrapper (see the new
`ui/sheet.tsx`), put the interactive child (e.g. `Link`) on the `render`
prop with *no* children of its own, and put the actual visible content as
children on the *outer* component — matches every working example in this
codebase (`dialog.tsx`, `channel-link-card.tsx`, `notification-dropdown.tsx`
where the dropdown item itself is self-closing).

## Next.js 16 has real breaking changes vs. older training data

The scaffold's `AGENTS.md` (auto-regenerated by `next dev` — don't hand-edit
it, edits are lost) says this explicitly and points at
`node_modules/next/dist/docs/`. Confirmed ones relevant to this project:

- **`middleware.ts` is deprecated → use `proxy.ts`** with an exported
  `proxy` function (not `middleware`). The `edge` runtime is not supported
  in `proxy` — it's Node-runtime-only and not configurable. We haven't
  written this file yet; when we do (route protection for `/admin` and
  `/dashboard`, combined with next-intl locale routing), name it
  `src/proxy.ts` from the start.
- Turbopack is the default for both `next dev` and `next build` now — no
  `--turbopack` flag needed, already reflected in `package.json` scripts as
  scaffolded.
- `params`/`searchParams` (and `cookies()`/`headers()`/`draftMode()`) are
  **fully async**, no sync compatibility shim left. Run `npx next typegen`
  for the `PageProps`/`LayoutProps`/`RouteContext` helper types.
- `next/image` remote sources need `images.remotePatterns` configured in
  `next.config.ts` — required for YouTube avatar/thumbnail hosts (e.g.
  `yt3.ggpht.com`, `i.ytimg.com`) once we render those. Not yet configured.
- `images.minimumCacheTTL` default is now 4h (was 60s), `qualities` defaults
  to `[75]` only, `images.domains` is deprecated in favor of
  `remotePatterns`.
- ESLint: flat config by default (`eslint.config.mjs`, already scaffolded),
  `next lint` command is removed — use the `eslint` CLI directly (already
  reflected in `package.json`'s `"lint": "eslint"`).

## zod schemas whose input/output types differ break `useForm<Schema>` + zodResolver

Any zod field where the *input* type differs from the *output* type —
`z.coerce.number()` (input `unknown`, output `number`) or
`.default(...)`/`.array().default([])` (input `T | undefined`, output `T`)
— makes `zodResolver(schema)` produce a `Resolver` that doesn't structurally
match `useForm<z.infer<typeof schema>>()` (which is the *output* type).
`@hookform/resolvers` v5 + this zod v4 combination surfaces this as a
confusing generic-mismatch error on `resolver:` and on `handleSubmit`, not
on the field itself. Hit twice building `youtuberSchema`
(`src/lib/validations/admin.ts`): `subscriberCount`/`viewCount` used
`z.coerce.number()`, `gameIds`/`tagIds` used `.default([])`.

**Fix used**: don't rely on zod to coerce/default form fields whose type
must round-trip through `useForm`. For numbers, keep the schema as
`z.number()` and coerce in the DOM instead — `register("field", {
valueAsNumber: true })`. For arrays, keep the schema as
`z.array(z.string())` (no `.default`) and always pass an explicit `[]` in
the component's `defaultValues`. If input/output really must differ,
the alternative is `useForm<z.input<typeof schema>, any,
z.output<typeof schema>>()` (three type params on newer
`@hookform/resolvers`) — not used here, the DOM-coercion route was simpler.

## Auth.js v5 module augmentation: two non-obvious traps

Documented in `src/types/next-auth.d.ts`. Both wasted real debugging time —
worth reading before touching auth types again.

1. **`declare module "next-auth/jwt"` alone doesn't work.** That module
   re-exports `JWT` from `@auth/core/jwt` via `export *`, and TypeScript's
   declaration merging doesn't reliably follow that re-export — augmented
   fields showed up as `unknown` inside the `jwt` callback. Fix: also
   `declare module "@auth/core/jwt"` with the same fields (the real
   declaration site).
2. **Custom fields must have the *same type* on `User` and `Session.user`
   if the names match** (we hit this with `vipExpiresAt`). The core
   `session` callback's param type is an intersection of the JWT-strategy
   and database-strategy overloads, which pulls in `AdapterUser` (it
   `extends User`) alongside `Session`. If `User.vipExpiresAt` is `Date`
   but `Session.user.vipExpiresAt` is `string`, the intersection produces
   an uninhabitable `Date & string` type and every assignment in the
   `session` callback fails to typecheck. Fix: keep it `string | null` on
   both — convert `Date → ISOString` once, in the Credentials provider's
   `authorize()` return, not later in the `jwt` callback.

## DB-backed metadata routes (`sitemap.ts`, etc.) need `force-dynamic` or the Docker build breaks

`sitemap.js` is treated as a cacheable Route Handler and Next tries to
**statically prerender it at build time** by default (confirmed in its
own docs: "cached by default unless it uses a Request-time API or
dynamic config option"). `src/app/sitemap.ts` queries Prisma directly —
with no real database reachable during `docker build` (see
`docker/Dockerfile.web`, which sets a placeholder `DATABASE_URL` since
the build stage has no DB to talk to), that prerender attempt threw
`ECONNREFUSED` and failed the entire image build. Fixed with `export
const dynamic = "force-dynamic";` in `sitemap.ts`, which is also just
correct behavior anyway — a sitemap backed by live data shouldn't be
frozen at build time. Verified by running `next build` locally with an
intentionally unreachable `DATABASE_URL` (not just the real dev DB) and
confirming `/sitemap.xml` shows as dynamic (`ƒ`) in the build output, not
static (`○`). **Any future route/page that reads the DB and could
plausibly be statically generated needs the same check** — this class of
bug is invisible in `next dev` and only surfaces in `next build`.

## `next build`'s static generation catches real bugs `next dev` never will

Discovered by actually building the production Docker image (not just
running `next dev` throughout Phases 1–7) — three genuine, unrelated bugs
surfaced only at `next build` time:

1. `useSearchParams()` used directly in `LocaleSwitcher` and `FilterBar`
   without a `Suspense` boundary — throws `missing-suspense-with-csr-
   bailout` during static prerendering. `next dev` never enforces this.
   Fixed by wrapping both at every call site (`site-header.tsx` for the
   switcher; the home/`categories`/`games`/`tags` pages for the filter
   bar).
2. A missing `Dashboard.tickets` translation key (added the `Tickets`
   namespace in Phase 7 but never added this specific key the sidebar nav
   uses) — `next-intl` throws hard (`MISSING_MESSAGE`) during production
   static generation; in dev it's far more forgiving. A quick Node
   one-liner diffing the flattened key sets of `en.json`/`fa.json`
   confirmed this was the only gap and that both files are now identical
   in shape — worth re-running that check after any future large batch of
   message-key edits, since dev mode won't catch a drift like this.
3. The `sitemap.ts` build-time-DB issue above.

**Lesson for future sessions on this project**: periodically run a real
`next build` (or the Docker build, which exercises the same thing), not
only `next dev` + `curl`, before considering a phase done — dev mode's
looser enforcement let all three of these ship unnoticed through several
phases of otherwise-thorough live verification.

## picsum.photos is not reliable enough to depend on from this environment

Tried first for seed-data avatar/banner placeholder images (it's the
source the `taste-skill:redesign-skill` itself suggests). Worked initially
(`curl` returned 200), then — mid-session, no config change on our end —
started hard-rejecting requests with 403, including **server-side fetches
made by Next's own image optimizer** (logged as `upstream image response
failed for https://picsum.photos/... 403`), not just our own `curl`
checks. Confirmed with repeated requests across several different seeds,
all 403, while `api.dicebear.com` and `placehold.co` stayed consistently
200 in the same checks. Root cause unconfirmed (bot detection triggered by
this environment's request pattern is the likely suspect) but the
practical conclusion is: **don't trust picsum.photos to actually work for
this app's users** — a real visitor's browser would hit the same
server-side proxy fetch and get the same broken image. Switched to
`api.dicebear.com/9.x/thumbs/png` (channel avatars — a purpose-built
avatar generator besides being more reliable, arguably a better fit than
random photos anyway) and `placehold.co` (channel banners + video
thumbnails, branded with the actual channel/video name as overlay text
instead of an unrelated stock photo). If any future seed/demo work needs
another placeholder image source, verify it with a few repeated `curl`
checks first — a single 200 doesn't prove it'll stay reliable.

## Video upload proxies through our server, not a resumable direct upload

`uploadVideo` (`src/server/actions/upload.ts`) is a Server Action that
receives the whole video file in the request body and streams it to
YouTube via `googleapis` from inside our own server process. This needed
`experimental.serverActions.bodySizeLimit: "500mb"` in `next.config.ts`
(default is 1MB). It works and gives real success/failure per upload, but
it ties up server resources for the whole upload duration and won't work
on hosts with hard body-size caps below that (e.g. Vercel's serverless
functions) — it's fine for this project's Docker/self-hosted target. A
more scalable version would have the server create a resumable YouTube
upload session and hand the client a URL to PUT chunks to directly,
bypassing our server entirely — not implemented; revisit if this ever
needs to run somewhere with tighter request limits or much larger files.

## Verifying auth-gated pages without a browser: mint a real session JWT

No browser automation tool is available in this environment, so `curl`
alone can only prove logged-out behavior (redirects). To actually load
`/dashboard/**` or `/admin/**` and confirm they render real DB content (not
just that route protection redirects correctly), mint a genuine Auth.js
session token with `next-auth/jwt`'s `encode()` and send it as a cookie:

```js
// run with: npx tsx <script>.mjs (needs the generated Prisma client, so
// place/run it at the project root, not an external scratch dir)
import "dotenv/config";
import { encode } from "next-auth/jwt";
// ...load the target User row via Prisma...
const token = await encode({
  secret: process.env.AUTH_SECRET,
  salt: "authjs.session-token", // the cookie name — that's the salt Auth.js v5 uses
  token: { id, sub: id, name, email, picture: image, username, role, vipRankId, vipExpiresAt },
});
```

Then `curl -b "authjs.session-token=$TOKEN" http://localhost:3000/fa/admin`.
Cookie name is `authjs.session-token` on plain HTTP dev (no `__Secure-`
prefix — that only applies over HTTPS). The `token` shape must match
whatever `src/types/next-auth.d.ts` augments onto `JWT`. This proved real
page rendering (actual seeded titles/emails/roles in the HTML) for every
`/admin/**` and `/dashboard/**` route during Phase 3 — delete the script
after use, never commit it, and never commit a minted token.

What this does **not** cover: submitting forms / Server Actions, since
those go over Next's internal RSC action-invocation protocol (a
`Next-Action` header + an encrypted per-build action id), which isn't
practical to replicate by hand with curl. Mutation code paths still rely on
typecheck + manual code review, not live execution, in this environment.

## `not-found.tsx` under a dynamic-segment-only layout needs `global-not-found.js` too

This app's only layout is `src/app/[locale]/layout.tsx` — a dynamic
segment, no static root layout. That means two genuinely different 404
paths exist and need two different files (both now present):

- **Explicit `notFound()` called from inside app code** (e.g.
  `channels/[slug]/page.tsx` when the DB lookup misses) renders the
  themed `src/app/[locale]/not-found.tsx`, nested normally inside
  `[locale]/layout.tsx` — full theme/RTL/fonts apply. Confirmed via
  `curl` on `/fa/channels/does-not-exist`.
- **A URL that doesn't match any route at all** — including an invalid
  locale segment like `/xx/whatever`, where `[locale]/layout.tsx` itself
  would have to call `notFound()` but can't even render enough to nest a
  sibling `not-found.tsx` inside it — bypasses `[locale]/layout.tsx`
  entirely. Before adding `experimental.globalNotFound: true` +
  `src/app/global-not-found.tsx`, this fell through to Next's generic
  unstyled 404. **After** enabling it, this path now applies to *every*
  genuinely-unmatched route, not just bad locale segments — confirmed
  `/fa/totally-bogus-route-xyz` (valid locale, no matching page) also
  renders `global-not-found.tsx`, not the themed one. This is correct and
  intentional per the Next 16 docs' own description of when to use
  `global-not-found.js` ("root layout... top-level dynamic segments").
  `global-not-found.tsx` can't use `next-themes` (it bypasses the
  provider), so it only follows OS dark-mode preference, not a saved
  theme — a deliberate, documented gap for a rarely-hit fallback page.

## `notFound()` returns HTTP 200 when the route segment streams

Any route with a `loading.tsx` sibling (or that suspends under a `Suspense`
boundary) starts streaming the response as soon as the fallback renders —
headers (incl. status) are sent at that point. If `page.tsx` then calls
`notFound()`, the not-found UI renders correctly and Next injects
`<meta name="robots" content="noindex">`, but **the HTTP status is still
200**, not 404, because it's physically too late to change it. This is
documented, expected Next 16 behavior
(`node_modules/next/dist/docs/.../file-conventions/loading.md#status-codes`),
not a bug — confirmed by testing `src/app/[locale]/channels/[slug]` and
`categories/[slug]`, both of which have a `loading.tsx`. A genuinely
unmatched route (no dynamic segment matches at all) still 404s correctly.

Currently accepted as-is (the noindex tag prevents indexing despite the 200).
If real 404 status ever becomes a hard requirement (compliance/analytics),
the docs' suggested fix is a `proxy`-level existence check that rewrites to
a not-found route before the response starts — not yet implemented, would
add a DB round-trip to `proxy` for every dynamic-segment request.

## Lucide-react 1.x dropped brand/logo icons

`lucide-react` here is `^1.33.0`, a much newer major than most training data
assumes. Brand icons like `Twitch`, `Instagram`, `Twitter` **no longer
exist** in the export list — only the generic/outline icon set remains.
Check `node_modules/lucide-react/dist/lucide-react.d.ts` for `@name` tags
before assuming an icon exists; we substitute generic icons (`Radio`,
`Camera`, `AtSign`, `Link2`) with text labels for social links instead.

## eslint-plugin-react-hooks flags the classic mount-detection pattern

`useEffect(() => setMounted(true), [])` (the standard hydration-safe
"has this mounted on the client yet" pattern) trips
`react-hooks/set-state-in-effect` in this project's ESLint config — it's
treated as a lint **error**, not a warning, so `next lint`/`eslint` fails
the build on it. Use `useSyncExternalStore` instead (see
`src/lib/use-has-mounted.ts`) — subscribe is a no-op, `getSnapshot` returns
`true`, `getServerSnapshot` returns `false`.

## Prisma 7 — major breaking changes vs. older Prisma knowledge

Confirmed by reading the actual installed docs/skills
(`node_modules` + a scratch `npx prisma init` probe), not assumed:

- **No `url` in `schema.prisma`'s `datasource` block anymore** — only
  `provider = "postgresql"`. The connection string lives in
  **`prisma.config.ts`** (root), via `defineConfig({ datasource: { url:
  env('DATABASE_URL') } })` from `prisma/config`. `import 'dotenv/config'`
  must be the first line of that file — Prisma CLI no longer auto-loads
  `.env`.
- **Generator is `provider = "prisma-client"`**, not `prisma-client-js`, and
  **`output` is mandatory** (no more generating into `node_modules`). This
  project uses `output = "../src/generated/prisma"` (relative to
  `prisma/schema.prisma`) specifically so it resolves under the `@/*` alias
  as `@/generated/prisma/client`. That directory is gitignored.
- **`PrismaClient` must be constructed with a driver `adapter`** — installed
  `@prisma/adapter-pg` + `pg`. Pattern used in `src/server/db.ts`:
  `new PrismaClient({ adapter: new PrismaPg({ connectionString:
  process.env.DATABASE_URL }) })`. Plain `new PrismaClient()` with an env
  var alone does **not** work in v7 for a direct DB connection.
- CLI no longer auto-runs `generate` or seeding after `migrate dev`/`migrate
  reset` — run `npx prisma generate` and `npx prisma db seed` explicitly
  every time after a migration.
- `Prisma.validator()` is removed — use TS `satisfies` instead.
  `prisma.$use()` middleware is removed — use `$extends()`.
- Seed command is configured in `prisma.config.ts` under
  `migrations.seed` (this project: `"tsx prisma/seed.ts"`), invoked via
  `npx prisma db seed`.
- **Prisma CLI has a built-in AI-agent safety gate**: `migrate reset` (and
  other destructive commands) hard-refuse to run when invoked by an
  AI-agent-shaped process, printing instructions to get explicit human
  consent and pass it via `PRISMA_USER_CONSENT_FOR_DANGEROUS_AI_ACTION`
  (exact consent text, no newlines/quotes). **Never set that env var
  speculatively or on inferred consent** — only after the user has
  explicitly agreed in this specific instance. This mirrors CLAUDE.md §8 and
  is a second, independent guard — respect both.
- `migrate dev` also refuses to run non-interactively when it needs to warn
  about a potentially-destructive schema change (e.g. adding a unique
  constraint), even against an empty table — it wants a human at a TTY. Two
  ways around it without touching the reset flag: (a) get explicit user
  consent for a reset if the table is genuinely empty/dev-only, or (b)
  hand-write the migration SQL directly instead of letting `migrate dev`
  generate+prompt.

## npm audit — accepted/known issues, not fixed by a version bump

Ran `npm audit` after installing dependencies; **7 high-severity** findings,
both pre-existing transitive issues with no safe direct fix at the time of
writing:

1. **`deepmerge-ts <8.0.0`** (stack-exhaustion DoS on deeply-nested object
   merges) — pulled in by `@prisma/config` → `prisma`. `npm audit fix
   --force` would downgrade `prisma` to `6.12.0`, a real regression (loses
   all the v7 changes above). Risk is low in practice: this only matters if
   an attacker controls deeply-nested input merged through Prisma's own
   config tooling, which we don't expose. Accepted as-is; re-check
   periodically for an upstream fix.
2. **`nodemailer <=9.0.0`** (the `raw` sendMail option bypasses
   `disableFileAccess`/`disableUrlAccess`, enabling SSRF/arbitrary file
   read) — "No fix available" upstream, pulled in transitively by
   `@auth/core`/`next-auth` regardless of our own `nodemailer` version.
   **Mitigation by usage pattern**: never call `sendMail({ raw: ... })` with
   user-controlled content anywhere in this codebase — only ever construct
   emails via `subject`/`html`/`text` fields we build ourselves. Flag this
   again during any code review of `src/server/email/`.

## Local Postgres port 5432 is contended by other projects on this machine

This machine runs many other projects' Docker containers (`rap-db-1`, various
`*-postgres-1`, mysql, etc. — see `docker ps -a`). A `rap-db-1` Postgres
container already holds host port 5432, so when `youtubersfa-postgres-1` was
first created, Docker silently created it **without publishing the port**
(no error, just an empty `NetworkSettings.Ports` map) instead of failing
loudly. Symptom: `docker compose ps`/`docker inspect` showed the container
"Up" but `npx prisma migrate deploy` / any TCP client got `P1000:
Authentication failed` (a misleading error — it's actually "nothing is
listening on that port", not a bad password) or plain connection refused
depending on the client.

**Fix applied**: remapped this project to host port **5433** in both
`docker-compose.yml` (`"5433:5432"`) and `DATABASE_URL` in `.env` +
`.env.example`, then `docker compose up -d --force-recreate` (safe — data
lives in the named volume, not the container). **Local Postgres for this
project is now `localhost:5433`, not 5432** — remember this for any new
`.env`-reading script, docs, or `psql`/GUI-client connection.

If `migrate deploy`/`generate`/seed etc. ever throw `P1000` again, check
`docker ps` port column before assuming it's a real credential problem —
this machine's port 5432 is not reliably ours.

## Tooling / environment notes

- **shadcn/ui's current CLI (`shadcn@latest`, v4.19 as installed) scaffolds
  on Base UI (`@base-ui/react`), not Radix UI.** Don't assume Radix-specific
  prop names/behavior apply when adding components — check the generated
  component source in `src/components/ui/` directly.
- **npm package names must be lowercase.** `create-next-app .` in a
  directory named `YouTubersFa` fails on this. Workaround used: scaffolded
  into a lowercase-named temp dir, then copied the whole tree into the
  mixed-case target directory, then fixed `package.json`'s `"name"` field
  back to `"youtubersfa"`.
- Docker Desktop + `docker compose` (v2 syntax) work on this machine. Local
  Postgres: `docker compose up -d` from the project root (service name
  `postgres`, credentials/db all `youtubersfa`, see `docker-compose.yml`).
- **Bash tool cwd does not persist between calls in this environment** —
  every command needs its own `cd "D:/Work/ReyLabs/Reyteam/YouTubersFa" &&`
  prefix; a bare `cd` in one call does not carry over to the next.
- **Backgrounding `npm run dev` with a trailing `&` in the Bash tool spawns a
  detached child that outlives the shell** — `kill`ing the PID the tool
  reports only kills the `bash -c` wrapper, not the actual `next-server`
  Node process npm spawned, which keeps holding port 3000. Prefer the tool's
  native `run_in_background` for anything long-running instead of `&`; if a
  stray `next dev` is already bound to 3000 from an earlier stray `&`, it's
  usually still healthy — just reuse it (check with `curl`) rather than
  hunting for its real PID to kill it.
