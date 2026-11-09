import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Film, Image as ImageIcon } from "lucide-react";
import { SiteLayout } from "@/components/ikka/site";
import { Button } from "@/components/ui/button";
import { services, reelStyles, staticStyles } from "@/lib/ikka-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Capabilities — ekka" },
      {
        name: "description",
        content:
          "End-to-end digital services: web development, viral reels and video production, brand design, local SEO, and paid performance marketing.",
      },
      { property: "og:title", content: "Services & Capabilities — ekka" },
      {
        property: "og:description",
        content:
          "Full-funnel digital capabilities: web engineering, reels, brand identity, and customer acquisition.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="pt-28 pb-24 md:pt-36 md:pb-32 bg-transparent border-b border-[var(--ikka-line)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="eyebrow">CAPABILITIES</span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[var(--ikka-ink)] mb-6 overflow-wrap-break-word min-w-0">
              Services tailored for customer conversion.
            </h1>
            <p className="text-lg text-[var(--ikka-muted)] leading-relaxed font-normal">
              Whether launching a new hospitality venue, scaling a travel agency, or establishing
              consistent campus buzz, we bring technical rigor and creative flair to every output.
            </p>
          </div>

          {/* 6 Core Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="ikka-card ikka-card--service bg-[var(--ikka-surface)] rounded-2xl p-8 border border-[var(--ikka-line)] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-[var(--ikka-muted)] uppercase tracking-widest block mb-4">
                    SERVICE 0{index + 1}
                  </span>
                  <h2 className="text-2xl font-extrabold text-[var(--ikka-ink)] mb-3">{service.title}</h2>
                  <p className="text-[var(--ikka-muted)] text-sm md:text-base leading-relaxed mb-6 font-normal">
                    {service.copy}
                  </p>
                </div>

                <div className="pt-6 border-t border-[var(--ikka-line)]">
                  <p className="text-xs text-[var(--ikka-muted)] mb-4 font-medium">
                    Notable work: <span className="text-[var(--ikka-ink)] font-semibold">{service.references}</span>
                  </p>

                  <Button
                    asChild
                    size="sm"
                    className="w-full rounded-full bg-[var(--ikka-ink)] hover:bg-[var(--ikka-ink)]/90 text-[var(--ikka-page)] font-semibold text-xs py-5"
                  >
                    <Link to="/contact" search={{ service: service.enquiry }}>
                      Inquire about {service.title} <ArrowRight className="ml-2 w-3.5 h-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Content Formats Showcase */}
          <div className="rounded-3xl bg-[var(--ikka-surface)] text-[var(--ikka-ink)] border border-[var(--ikka-line)] p-8 md:p-14 mb-24 shadow-sm">
            <div className="max-w-2xl mb-12">
              <span className="eyebrow">CONTENT PRODUCTION SPECS</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--ikka-ink)] mb-4 overflow-wrap-break-word min-w-0">
                High-converting reel & static formats.
              </h2>
              <p className="text-[var(--ikka-muted)] text-sm md:text-base leading-relaxed">
                We test varied storytelling angles to discover what your audience responds to best,
                avoiding repetitive promo fatigue.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Reels */}
              <div className="ikka-card bg-[var(--ikka-surface-muted)] rounded-2xl p-6 md:p-8 border border-[var(--ikka-line)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[var(--ikka-accent)]/10 text-[var(--ikka-accent)] flex items-center justify-center">
                    <Film className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ikka-ink)]">Reel Formats</h3>
                    <p className="text-xs text-[var(--ikka-muted)]">Short-form vertical video</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {reelStyles.map((style) => (
                    <span
                      key={style}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-xs text-[var(--ikka-ink)] font-medium"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              {/* Static posts */}
              <div className="ikka-card bg-[var(--ikka-surface-muted)] rounded-2xl p-6 md:p-8 border border-[var(--ikka-line)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[var(--ikka-accent)]/10 text-[var(--ikka-accent)] flex items-center justify-center">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ikka-ink)]">Static & Carousel Formats</h3>
                    <p className="text-xs text-[var(--ikka-muted)]">Feed assets & campaign graphics</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {staticStyles.map((style) => (
                    <span
                      key={style}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-xs text-[var(--ikka-ink)] font-medium"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-2xl font-extrabold text-[var(--ikka-ink)] mb-3 overflow-wrap-break-word min-w-0">
              Ready to discuss your brief?
            </h3>
            <p className="text-[var(--ikka-muted)] text-sm mb-6">
              Tell us what you're trying to solve and we'll suggest the right service package.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 bg-[var(--ikka-accent)] hover:bg-[var(--ikka-accent)]/90 text-white font-semibold"
            >
              <Link to="/contact">
                Contact our team <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
