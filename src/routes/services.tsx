import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Film, Image as ImageIcon, Sparkles } from "lucide-react";
import { SiteLayout, Spade } from "@/components/ikka/site";
import { Button } from "@/components/ui/button";
import { services, reelStyles, staticStyles } from "@/lib/ikka-data";
import { EditorialReveal } from "@/components/ikka/editorial-reveal";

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

const COLLECTOR_CARDS = [
  {
    id: "build",
    suite: "Ace of Build",
    discipline: "ENGINEERING",
    title: "Web & Digital Architecture",
    copy: "High-performance full-stack web platforms, custom APIs, and headless applications engineered to convert visitors into loyal customers.",
    image: "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
  },
  {
    id: "growth",
    suite: "King of Growth",
    discipline: "ACQUISITION",
    title: "Performance & Growth Engine",
    copy: "Full-funnel paid advertising, local search dominance, and attribution analytics driving predictable, repeatable customer acquisition.",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  },
  {
    id: "automation",
    suite: "Queen of Automation",
    discipline: "OPERATIONS",
    title: "Content & Operations System",
    copy: "Systematized viral short-form video production, distinctive brand identity systems, and high-cadence creative execution.",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  },
];

function CardCollectorSpread() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="relative mb-24 select-none">
      <div className="flex items-center gap-2 mb-4">
        <Spade className="w-4 h-4 text-[var(--ikka-brass)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--ikka-brass)] font-semibold">
          The Three Suites of ekka
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {COLLECTOR_CARDS.map((card, idx) => {
          const isHovered = hoveredCard === card.id;
          return (
            <div
              key={card.id}
              data-cursor="card"
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative rounded-2xl p-6 sm:p-7 border border-[var(--ikka-line)] bg-[var(--ikka-surface)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden cursor-pointer"
              style={{
                boxShadow: isHovered
                  ? "0 24px 48px -12px rgba(212, 163, 89, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.6)"
                  : undefined,
              }}
            >
              {/* Top specular brass highlight line */}
              <div
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--ikka-brass)] to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />

              {/* Card Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono tabular-nums text-xs font-bold text-[var(--ikka-brass)]">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink)] border border-[var(--ikka-line)]">
                  {card.discipline}
                </span>
              </div>

              {/* Interactive Card Presentation */}
              <div className="relative aspect-[3/4] max-h-[280px] w-full mx-auto my-4 flex items-center justify-center overflow-hidden rounded-xl bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]/50 p-2 group-hover:border-[var(--ikka-brass)] transition-colors duration-300">
                <img
                  src={card.image}
                  alt={card.suite}
                  className="w-full h-full object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Card Meta */}
              <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-1 group-hover:text-[var(--ikka-accent)] transition-colors">
                {card.suite}
              </h3>
              <p className="font-mono text-xs text-[var(--ikka-brass)] mb-2 font-medium">
                {card.title}
              </p>
              <p className="text-xs text-[var(--ikka-muted)] leading-relaxed">
                {card.copy}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="pt-28 pb-24 md:pt-36 md:pb-32 bg-transparent border-b border-[var(--ikka-line)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="eyebrow">CAPABILITIES</span>
            <EditorialReveal
              as="h1"
              className="text-4xl md:text-6xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mb-6 overflow-wrap-break-word min-w-0"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Services tailored for{" "}
              <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">
                customer conversion.
              </span>
            </EditorialReveal>
            <p className="text-lg text-[var(--ikka-muted)] leading-relaxed font-normal">
              Whether launching a new hospitality venue, scaling a travel agency, or establishing
              consistent campus buzz, we bring technical rigor and creative flair to every output.
            </p>
          </div>

          {/* Interactive 3-Card Playing Card Collector Spread */}
          <CardCollectorSpread />

          {/* 6 Core Services as an Editorial Numbered Index with Hairline Dividers */}
          <div className="mb-24">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--ikka-line)] mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--ikka-muted)] font-semibold">
                Core Capabilities Matrix
              </span>
              <span className="font-mono tabular-nums text-xs text-[var(--ikka-brass)] font-semibold">
                01 — 06
              </span>
            </div>

            <div className="divide-y divide-[var(--ikka-line)]">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="group py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:bg-[var(--ikka-surface)]/50 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl transition-colors duration-200"
                >
                  {/* Left Column: Number + Title */}
                  <div className="md:col-span-5 flex items-start gap-5">
                    <span className="font-mono tabular-nums text-lg font-bold text-[var(--ikka-brass)] shrink-0">
                      0{index + 1}
                    </span>
                    <div>
                      <h2 className="text-2xl font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors mb-2">
                        {service.title}
                      </h2>
                      <p className="text-xs font-mono text-[var(--ikka-muted)]">
                        Notable work:{" "}
                        <span className="text-[var(--ikka-ink)] font-semibold">
                          {service.references}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Middle Column: Copy */}
                  <div className="md:col-span-5">
                    <p className="text-[var(--ikka-muted)] text-sm sm:text-base leading-relaxed">
                      {service.copy}
                    </p>
                  </div>

                  {/* Right Column: CTA */}
                  <div className="md:col-span-2 flex md:justify-end items-center">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="rounded-full border-[var(--ikka-line)] hover:border-[var(--ikka-accent)] hover:bg-[var(--ikka-surface)] text-[var(--ikka-ink)] font-semibold text-xs px-5 py-4 transition-colors"
                    >
                      <Link to="/contact" search={{ service: service.enquiry }}>
                        Inquire <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content Formats Showcase */}
          <div className="rounded-3xl bg-[var(--ikka-surface)] text-[var(--ikka-ink)] border border-[var(--ikka-line)] p-8 md:p-14 mb-24 shadow-sm">
            <div className="max-w-2xl mb-12">
              <span className="eyebrow">CONTENT PRODUCTION SPECS</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] text-[var(--ikka-ink)] mb-4 overflow-wrap-break-word min-w-0">
                High-converting reel &amp;{" "}
                <span className="font-editorial text-[1.1em] font-normal">static formats.</span>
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
                    <p className="text-xs text-[var(--ikka-muted)] font-mono">Short-form vertical video</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {reelStyles.map((style) => (
                    <span
                      key={style}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-xs text-[var(--ikka-ink)] font-medium font-mono tabular-nums"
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
                    <h3 className="text-lg font-bold text-[var(--ikka-ink)]">Static &amp; Carousel Formats</h3>
                    <p className="text-xs text-[var(--ikka-muted)] font-mono">Feed assets &amp; campaign graphics</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {staticStyles.map((style) => (
                    <span
                      key={style}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-xs text-[var(--ikka-ink)] font-medium font-mono tabular-nums"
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
