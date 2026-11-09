# Infrastructure migration plan: remove Lovable Cloud and Supabase

## Goal and recommendation

Keep the existing TanStack Start + React + TypeScript application and replace the Lovable-managed runtime and Supabase backend with an independently deployable Node.js application, managed PostgreSQL, and application-owned authentication.

**Recommended target stack**

- **Web framework:** TanStack Start on its stable Vite/Nitro Node server target. It already powers the routes, SSR, and validated server functions, and it is designed to deploy to different runtimes. Remove Lovable's Vite preset and configure the official TanStack Start/Vite plugins directly.
- **Hosting:** Railway Node service, with production and preview environments. This is the lowest-friction fit for this app because the TanStack app and managed PostgreSQL can run together behind a private network. A conventional Node host keeps the existing server functions and PostgreSQL driver model straightforward.
- **Database:** managed PostgreSQL on Railway initially; keep the schema portable so it can move to Neon or another PostgreSQL provider later. Use Drizzle ORM and reviewed, versioned SQL migrations. Drizzle and Postgres dependencies/configuration already exist, though the current Drizzle schema is a placeholder and migration is still Supabase-specific.
- **Authentication:** Better Auth with Drizzle/PostgreSQL, email/password sign-in, verified email, secure HTTP-only cookies, and an explicit admin allowlist or seeded admin role. No public sign-up for this single-admin console unless requirements change.
- **Validation and access:** Zod at every server-function boundary; centralized server-side session and admin authorization helpers. Keep lead reads and writes behind TanStack server functions. The database is private; never give the browser direct database access.
- **Enquiry spam controls:** Cloudflare Turnstile with mandatory server-side Siteverify validation, plus honeypot, request/IP rate limits, and sensible payload limits. Do not treat a client widget or honeypot as sufficient on its own.
- **Email (optional):** add a transactional provider only if enquiry acknowledgement or admin notifications are desired; it is not required for the first migration.
- **Observability and ops:** structured server logs, health endpoint, automated database backups, and deploy-time migrations. Add error monitoring after the new hosting path is stable.

This is a project-fit recommendation, not a claim that one stack is universally best. If operating Cloudflare Workers is a hard requirement, TanStack Start + Workers + Hyperdrive + PostgreSQL is a viable alternative, but it adds runtime and database connectivity constraints without clear benefit for the current small admin/enquiry workload. If the site becomes purely static and enquiries move to email/CRM, remove the database and admin system instead of replacing the backend.

## Current architecture findings

- Public portfolio content is already static and typed in `src/lib/ikka-data.ts`; it does not need a database or CMS migration.
- The app is TanStack Start with React and has SSR, route loaders, and server functions. The current Vite config depends on `@lovable.dev/vite-tanstack-config`, which supplies Lovable-specific config and a Cloudflare Nitro target.
- Enquiry submission and admin lead operations are coupled to Supabase in `src/lib/ikka.functions.ts`; admin identity is attached through Supabase auth middleware and the client.
- Supabase and Lovable-specific browser authentication adapters, generated types, preview storage, cron auth, environment handling, and `supabase/config.toml` also need removal or replacement.
- `drizzle-orm`, `drizzle-kit`, and `postgres` are installed already. However, `drizzle/schema.ts` is blank and `drizzle/migrations/0000_ikka_contact_and_admin.sql` creates Supabase `auth.users`, grants, RLS policies, and a role-assignment trigger. It is not portable as-is. `drizzle.config.ts` points to `LOVABLE_DB_MIGRATION_URL`.
- `src/start.ts` installs a global Supabase auth attacher; replace it with app-owned session access where needed. The existing CSRF middleware should remain or be replaced with an equivalent appropriate for cookie-authenticated mutations.
- The previous rollout notes assume Lovable preview behavior and Cloud account provisioning; README, HANDOFF, roadmap, and deployment docs will need to be updated after cutover.

## Migration phases

### Phase 0 — Confirm operating choices and preserve current behavior

1. Confirm the proposed Railway + managed PostgreSQL + Better Auth direction, production region, domain/DNS owner, budget/backup needs, and whether admin access remains single-person only.
2. Record the current live hosting, environment variables by name only, database rows/exports, deployed branch, and rollback route. Do not expose or copy secrets into Git or project logs.
3. Confirm whether any real enquiry records exist and arrange an encrypted export. The migration must preserve leads, statuses, notes, consent fields, and timestamps if present.
4. Keep the current deployment available as rollback until the new service has passed acceptance and DNS cutover is verified.

### Phase 1 — Make the app provider-independent

1. Replace `@lovable.dev/vite-tanstack-config` with direct TanStack Start, React, Tailwind, path-alias, and Nitro configuration. Select a Node deployment preset and add explicit `build`, `start`, and health-check scripts.
2. Remove Lovable auth wrappers and Supabase browser/server clients, auth middleware/attacher, preview session bridge, generated Supabase types, cron-auth helper if unused, and Lovable-only env injection.
3. Refactor `src/lib/ikka.functions.ts` to call narrow server-only domain/data functions instead of Supabase. Keep current Zod validation, response behavior, authorization checks, and CSRF protection.
4. Remove Supabase-specific route and error assumptions while preserving the shared portfolio shell, content source, motion, and visual behavior.

### Phase 2 — Establish a portable data model

1. Create a real Drizzle schema for Better Auth users/sessions/accounts/verifications and `project_leads`. Use UUID identifiers, timestamps, length/enum checks, indexes on created time/status/email, and a documented admin permission model.
2. Replace the Supabase migration with clean PostgreSQL migrations that do not reference `auth.users`, Supabase roles, RLS, or `auth.uid()`.
3. Add a server-only database connector using `DATABASE_URL`; use a connection pool supported by the selected Node host and set TLS/connection limits for production.
4. Add scripts for migration generation, review, and deploy-time migration application. Use versioned migrations and backups; do not use schema push against production.
5. Add an idempotent seed/provisioning process for the first administrator, with no embedded password or hard-coded personal account as the sole security boundary.

### Phase 3 — Replace identity and secure admin operations

1. Integrate Better Auth with TanStack Start using secure, HTTP-only, same-site cookies and a production secret; restrict allowed origins and proxy/cookie settings.
2. Implement email/password login, logout, session lookup, password reset or documented manual recovery, and verified-email requirements. Disable open registration and provision the initial admin deliberately.
3. Put authorization checks inside every lead list, count, export, and update server function, not only in route navigation. Reject unauthenticated requests and non-admin users server-side.
4. Add rate limits to login and lead submission; ensure admin notes are never returned by public endpoints. Preserve audit-relevant created/updated timestamps and consider an audit log for status/note changes.
5. Validate Turnstile Siteverify on the server before accepting public submissions. Keep honeypot as an additional low-cost signal.

### Phase 4 — Deploy and migrate data

1. Provision Railway app and PostgreSQL in the selected region; set `DATABASE_URL`, auth secret, allowed origin, Turnstile keys, and any mail credentials through the hosting secret manager.
2. Configure staging and production separately; enable backups/retention, HTTPS/custom domain, health checks, log access, and deploy rollback.
3. Apply migrations to staging, import a sanitized copy of any existing leads, and verify counts/fields. Test production migration on an export or clone first.
4. Run the new app on a staging URL and complete acceptance. If importing live data, schedule a short write freeze or use a final delta export so submissions are not lost.
5. Deploy production, verify server health and admin/security behavior, then switch DNS. Keep the old deployment/data intact through the rollback window.

### Phase 5 — Retire Lovable Cloud and Supabase

1. After DNS and lead capture are confirmed, disable old writes and export a final backup.
2. Remove Lovable/Supabase packages and generated files; remove `supabase/`, Lovable-only configuration and docs, and obsolete environment variable references. Retain an offline encrypted archive if required by retention policy.
3. Update README, HANDOFF, roadmap, and deployment documentation to describe the new source of truth and operations.
4. Cancel/disable the Supabase/Lovable Cloud backend only after rollback is no longer needed and data retention obligations are met.

## Acceptance checklist

- All public pages, case-study routes, mobile navigation, theme, intro motion, and reduced-motion behavior work on the new host.
- Contact submissions are validated server-side, have consent persisted, are protected by verified Turnstile and rate limits, and appear once in the admin dashboard.
- Anonymous and non-admin requests cannot read/export/edit leads; attempts to access admin URLs do not bypass server checks.
- Admin login, logout, session expiry, recovery path, and secure cookies work on the production domain.
- Existing lead counts, statuses, notes, and timestamps match the source export after migration.
- Build, type checks, lint, and automated tests pass; staging smoke checks cover form submit, duplicate/retry behavior, admin list, status update, CSV export, and database outage handling.
- Health check, logs, backups, restore instructions, deploy migrations, rollback, and DNS rollback have been exercised/documented.
- No source, dependency, build output, or environment example contains a Lovable Cloud or Supabase runtime dependency after retirement.

## Key risks and decisions

- **Data loss:** no live lead inventory was established by this repository review. Export and reconcile before backend retirement.
- **Admin lockout:** plan first-admin provisioning and recovery before disabling Supabase Auth.
- **Spam:** replace the current honeypot-only baseline with validated Turnstile and rate limits.
- **Runtime compatibility:** remove the Lovable preset deliberately and verify Node build output; current builds target Cloudflare.
- **Portability:** keep domain logic framework-independent, Postgres standard, SQL migrations checked in, and avoid provider-specific auth/RLS assumptions.
- **Scope:** the portfolio itself needs no CMS, cache cluster, queue, or microservices. Add those only when a concrete need appears.

## Official references reviewed (2026-10-24)

- [TanStack Start overview](https://tanstack.com/start/latest/docs/framework/react/overview) and [hosting guide](https://tanstack.com/start/latest/docs/framework/react/guide/hosting)
- [TanStack Start authentication guide](https://tanstack.com/start/latest/docs/framework/react/guide/authentication)
- [Railway TanStack Start guide](https://docs.railway.com/guides/tanstack-start) and [PostgreSQL guide](https://docs.railway.com/databases/postgresql)
- [Better Auth TanStack Start integration](https://better-auth.com/docs/integrations/tanstack) and [Drizzle adapter](https://better-auth.com/docs/adapters/drizzle)
- [Drizzle migrations](https://orm.drizzle.team/docs/migrations)
- [Cloudflare Turnstile server verification](https://developers.cloudflare.com/turnstile/get-started/)

These docs were checked for current compatibility and workflow; they do not replace a staging proof-of-concept for the project's exact package versions.
