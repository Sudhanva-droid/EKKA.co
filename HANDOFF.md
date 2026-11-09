# IKKA Portfolio Showcase — Development & Handoff Summary

## 1. Project Overview

This project is an editorial showcase for **IKKA** (Tech · Digital · Creative), built with **TanStack Start**, **Vite**, **Tailwind CSS**, and **Supabase (Lovable Cloud)**.

All pages, styles, server functions, and database schemas have been fully implemented and verified against the supplied portfolio brief.

---

## 2. Route Directory & Map

The site follows TanStack Start's file-based routing in `src/routes/`:

| Route Path       | File                           | Purpose                                                                     | Access     |
| ---------------- | ------------------------------ | --------------------------------------------------------------------------- | ---------- |
| `/`              | `src/routes/index.tsx`         | Main editorial homepage (Hero, Featured Work, Services, Process, Team, CTA) | Public     |
| `/work`          | `src/routes/work/index.tsx`    | Portfolio index with category filters and case studies                      | Public     |
| `/work/$slug`    | `src/routes/work/$slug.tsx`    | Deep-dive case study page with metrics, image preview, deliverables         | Public     |
| `/services`      | `src/routes/services.tsx`      | 6 core service disciplines, reel formats, and static formats                | Public     |
| `/contact`       | `src/routes/contact.tsx`       | Inquiry form with service pre-selection and communication timeline          | Public     |
| `/privacy`       | `src/routes/privacy.tsx`       | Data handling, consent, and privacy policy                                  | Public     |
| `/admin`         | `src/routes/admin/index.tsx`   | Smart redirect to `/admin/leads` or `/admin/sign-in`                        | Protected  |
| `/admin/sign-in` | `src/routes/admin/sign-in.tsx` | Email/password sign-in with admin role verification                         | Public     |
| `/admin/leads`   | `src/routes/admin/leads.tsx`   | Lead management dashboard, KPI stats, status updates, notes, CSV export     | Admin only |

---

## 3. Data & State Architecture

- **Single Source of Truth (`src/lib/ikka-data.ts`)**:
  - 5 typed case studies (`under25-svu`, `nayak-labs`, `memora-vacations`, `dyu-art-cafe`, `cafe-here-and-now`).
  - 6 core services and content format definitions.
  - Process steps and agency roster.
  - Budget ranges, timelines, and valid lead statuses.
- **Server Functions (`src/lib/ikka.functions.ts`)**:
  - `submitProjectLead`: Public RPC for client inquiries with honeypot bot detection and Zod schema validation.
  - `getAdminLeads`: Authenticated RPC protected by `requireSupabaseAuth` and `has_role(user_id, 'admin')`.
  - `updateAdminLead`: Authenticated RPC for updating inquiry status and private internal notes.

---

## 4. Admin Account & Cloud Roles

- **Initial Administrator**: `aakarsh1458@gmail.com`.
- **Provisioning Note**: The administrator account must be created in Cloud Auth (via the Lovable Cloud Users view or sign-up).
- **Role Verification**: Admin access is governed by the `user_roles` table and the `has_role(_role, _user_id)` database function. Storing roles inside public profile records is strictly avoided for security.

---

## 5. Security & Rate Limiting Limitation

- **Spam Mitigation**: Contact submissions are protected through:
  1. Honeypot field (`faxOnly`): Hidden from humans, rejects automated bot fills.
  2. Strict Zod schemas validating lengths, email formats, and service categories both on client and server.
  3. Row Level Security (RLS) on `project_leads` preventing unauthenticated reads.
- **Rate Limiting Limitation**: Per the project roadmap and design decisions, Lovable Cloud does not provide a standard rate-limiting service. Third-party ad-hoc workarounds were deferred until an approved infrastructure solution is selected.

---

## 6. Local Development Commands

To run and develop locally:

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run automated test suite (Vitest)
npm test

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```
