import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Mail, ShieldCheck, Sparkles, MessageSquare } from "lucide-react";
import { SiteLayout } from "@/components/ikka/site";
import { ContactForm } from "@/components/ikka/contact-form";
import { EditorialReveal } from "@/components/ikka/editorial-reveal";

type ContactSearch = {
  service?: string | undefined;
};

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown> = {}): ContactSearch => {
    const service = typeof search?.["service"] === "string" ? search["service"] : undefined;
    return service ? { service } : {};
  },
  head: () => ({
    meta: [
      { title: "Start a Project — Contact ekka" },
      {
        name: "description",
        content:
          "Submit your project enquiry to ekka. We design web platforms, shoot reels, build identities, and scale businesses.",
      },
      { property: "og:title", content: "Start a Project — ekka" },
      {
        property: "og:description",
        content: "Tell us about your brand goals, timeline, and vision.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const search = Route.useSearch();
  const service = search?.service;

  return (
    <SiteLayout>
      <section className="pt-28 pb-24 md:pt-36 md:pb-32 bg-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="eyebrow">START A PROJECT</span>
            <EditorialReveal
              as="h1"
              className="text-4xl sm:text-6xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mb-6 overflow-wrap-break-word min-w-0"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Let’s discuss your{" "}
              <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">
                vision.
              </span>
            </EditorialReveal>
            <p className="text-lg text-[var(--ikka-muted)] leading-relaxed font-normal">
              Whether you need a high-performance web build, viral video production, a brand
              refresh, or paid campaign orchestration, tell us where you want to go.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <ContactForm {...(service ? { selectedService: service } : {})} />
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="ikka-card bg-[var(--ikka-surface)] rounded-2xl p-8 border border-[var(--ikka-line)] shadow-sm space-y-6">
                <h2 className="text-lg font-extrabold text-[var(--ikka-ink)] mb-4">What happens next?</h2>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-[var(--ikka-ink)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ikka-ink)]">Swift review</h3>
                    <p className="text-xs text-[var(--ikka-muted)] leading-relaxed mt-1">
                      We examine your project requirements within 24–48 hours and verify
                      feasibility.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] flex items-center justify-center shrink-0 mt-0.5">
                    <MessageSquare className="w-4 h-4 text-[var(--ikka-ink)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ikka-ink)]">Scoping conversation</h3>
                    <p className="text-xs text-[var(--ikka-muted)] leading-relaxed mt-1">
                      We schedule a brief call to align on exact scope, deliverables, roadmap, and
                      milestone budgets.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-[var(--ikka-ink)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ikka-ink)]">
                      Privacy & confidentiality
                    </h3>
                    <p className="text-xs text-[var(--ikka-muted)] leading-relaxed mt-1">
                      Your business concepts and submitted materials are kept strictly confidential.
                      View our{" "}
                      <Link to="/privacy" className="underline font-medium text-[var(--ikka-ink)]">
                        privacy policy
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>

              {/* Spam protection and technical disclosure card */}
              <div className="ikka-card p-6 rounded-2xl bg-[var(--ikka-surface)]/80 border border-[var(--ikka-line)] text-xs text-[var(--ikka-muted)] space-y-2">
                <p className="font-semibold text-[var(--ikka-ink)]">Spam protection note:</p>
                <p className="leading-relaxed">
                  Enquiries are safeguarded using server-side validation and automated honeypot bot
                  detection. Rate limiting remains unimplemented pending infrastructure service
                  selection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
