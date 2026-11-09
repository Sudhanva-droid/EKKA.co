import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/ikka/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — ekka" },
      {
        name: "description",
        content:
          "Read ekka’s privacy policy regarding how we handle client enquiries, project data, and communications.",
      },
      { property: "og:title", content: "Privacy Policy — ekka" },
      {
        property: "og:description",
        content: "Transparent data protection and privacy policies for ekka clients and partners.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <article className="pt-28 pb-24 md:pt-36 md:pb-32 bg-transparent">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          <div className="mb-12">
            <span className="eyebrow">LEGAL & PRIVACY</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)] mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm text-[var(--ikka-muted)] font-mono">Last updated: October 2026</p>
          </div>

          <div className="bg-[var(--ikka-surface)] p-8 md:p-12 rounded-2xl border border-[var(--ikka-line)] shadow-sm space-y-8 text-[var(--ikka-ink)] leading-relaxed text-sm md:text-base">
            <section>
              <h2 className="text-xl font-bold text-[var(--ikka-ink)] mb-3">1. Overview</h2>
              <p className="text-[var(--ikka-muted)]">
                At IKKA, we respect your privacy and are committed to safeguarding the personal and
                business information you share with us through our website and enquiry forms. This
                Privacy Policy details the types of information we gather, why we gather it, and how
                we protect your data.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--ikka-ink)] mb-3">2. Information We Collect</h2>
              <p className="mb-2 text-[var(--ikka-muted)]">
                When you submit an enquiry through our contact form, we collect:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-[var(--ikka-muted)] pl-2">
                <li>
                  <strong className="text-[var(--ikka-ink)]">Contact Details:</strong> Your name, email
                  address, and optional phone number.
                </li>
                <li>
                  <strong className="text-[var(--ikka-ink)]">Business Details:</strong> Company name and
                  existing website URL.
                </li>
                <li>
                  <strong className="text-[var(--ikka-ink)]">Project Information:</strong> Selected
                  services, estimated budget range, target timeline, and project description.
                </li>
                <li>
                  <strong className="text-[var(--ikka-ink)]">Consent Preferences:</strong> Explicit opt-in
                  for enquiry contact and optional newsletter/marketing updates.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--ikka-ink)] mb-3">
                3. How We Use Your Information
              </h2>
              <p className="text-[var(--ikka-muted)]">
                We use the information you submit strictly to evaluate project feasibility, prepare
                tailored proposals, communicate regarding project timelines, and deliver our
                services. We do not sell, rent, or lease your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--ikka-ink)] mb-3">
                4. Data Storage & Security
              </h2>
              <p className="text-[var(--ikka-muted)]">
                All enquiry records are stored in private cloud databases protected with row-level
                security policies (RLS) and strict role-based access control. Only authorized IKKA
                personnel have access to manage client leads. Network communication is encrypted
                using TLS/HTTPS.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--ikka-ink)] mb-3">
                5. Spam Detection & Honeypots
              </h2>
              <p className="text-[var(--ikka-muted)]">
                To prevent automated form abuse and bot submissions, our forms employ server-side
                input schema validation and honeypot field detection. We do not currently enforce
                third-party tracking or intrusive CAPTCHAs.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--ikka-ink)] mb-3">6. Your Rights</h2>
              <p className="text-[var(--ikka-muted)]">
                You may request access to, correction of, or deletion of any personal information we
                retain about you at any time by contacting our team.
              </p>
            </section>

            <section className="pt-6 border-t border-[var(--ikka-line)]">
              <h2 className="text-lg font-bold text-[var(--ikka-ink)] mb-2">Questions?</h2>
              <p className="text-sm text-[var(--ikka-muted)]">
                If you have any questions regarding this policy or our data practices, please reach
                out via our{" "}
                <Link to="/contact" className="underline font-semibold text-[var(--ikka-accent)]">
                  contact form
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
