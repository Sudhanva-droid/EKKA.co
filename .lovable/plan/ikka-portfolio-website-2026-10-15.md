# IKKA Portfolio Website

Build the supplied IKKA portfolio as the working public website, using its presentation and brief as the content and visual source. Lovable Cloud is enabled and healthy; its public schema is empty. Email/password auth is enabled. The initial administrator email is `aakarsh1458@gmail.com`; that account does not exist yet. Admin profile fields are requested.

## What to build

1. Establish the IKKA design system, reusable navigation/footer, accessible form controls, and GSAP motion utilities with reduced-motion support.
2. Build the homepage, services, project listing and five case-study pages, contact, privacy, admin sign-in, and protected lead-management area. Use only supplied content and presentation imagery; do not invent testimonials, contact details, social links, titles, or project claims.
3. Create only the necessary Cloud schema: private enquiries, a separate protected role table and role-check helper, and admin profiles (display name/avatar). Assign admin only to the specified email after that account is added; never store roles in profiles.
4. Store real form submissions with client/server validation, honeypot protection, and an accurate success/failure state. Implement role-checked lead viewing, search/filter, status and note updates, and CSV export. Do not add a newsletter or analytics in this iteration.
5. Verify the public site, real enquiry storage, restricted lead access, admin login/permissions, responsive layouts, reduced motion, and project checks. Add unique page metadata on every content route.

## Pending decision

The brief asks for rate limiting, but Cloud does not provide a standard rate-limit service. Do not implement an ad-hoc rate-limit workaround unless the user confirms that trade-off. Until then, include the honeypot and other validation but leave rate limiting unimplemented and disclose the limitation.

## Technical approach

- Keep the current TanStack Start application and use its route files and design tokens.
- Use GSAP with cleanup and reduced-motion behavior; use the supplied deck's actual imagery where suitable.
- Use Cloud migrations with explicit grants, RLS, and a security-definer role check. Contact writes and admin operations run through validated server functions; never expose privileged credentials.
- Keep case-study data in a modular static source for this first iteration instead of creating an unnecessary editable portfolio table.
- Use a sign-in-only admin page. The owner must create the chosen account through Cloud's Users view; an auth lifecycle trigger grants its matching email the admin role.
- Do not send owner notification emails until a verified sender domain exists; the brief provides no approved owner contact email.
