import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Play, Sparkles } from "lucide-react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { SiteLayout, Spade } from "@/components/ikka/site";
import { GridMotion } from "@/components/ikka/grid-motion";
import { ikkaGridItems } from "@/components/ikka/minimal-home-experience";
import { projects, projectFactsNote, type Project } from "@/lib/ikka-data";
import { EditorialReveal } from "@/components/ikka/editorial-reveal";
import memoraCover from "@/assets/projects/memora.webp.asset.json";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Selected Work & Case Studies — ekka" },
      {
        name: "description",
        content:
          "Browse case studies across hospitality, travel, and viral social content produced by ekka.",
      },
      { property: "og:title", content: "Selected Work — ekka" },
      {
        property: "og:description",
        content:
          "Explore platforms, creative campaigns, and hospitality touchpoints engineered by ekka.",
      },
    ],
  }),
  component: WorkPage,
});

const PROJECT_BRAND_FALLBACKS: Record<string, string> = {
  "memora-vacations": "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
  "under25-svu": "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  "nayak-labs": "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  "kings-coffee-co": "/brand/png/3d/Ikka_3D_spade_copper.png",
};

const FLOATING_PREVIEWS = [
  {
    slug: "memora-vacations",
    title: "Memora Vacations",
    discipline: "TRAVEL PLATFORM",
    subtitle: "Headless Booking Architecture",
    image: memoraCover.url,
    placement: "top-6 left-2 xl:left-8 -rotate-3",
  },
  {
    slug: "under25-svu",
    title: "Under25 SVU",
    discipline: "CAMPUS COMMUNITY",
    subtitle: "7.7M+ Organic Viral Views",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    placement: "bottom-4 left-6 xl:left-12 rotate-2",
  },
  {
    slug: "nayak-labs",
    title: "Nayak Labs",
    discipline: "AI VENTURE STUDIO",
    subtitle: "Platform & Tool Engineering",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    placement: "top-8 right-2 xl:right-8 rotate-3",
  },
  {
    slug: "kings-coffee-co",
    title: "Kings Coffee Co.",
    discipline: "HOSPITALITY",
    subtitle: "Specialty Café & Heritage",
    image: "/projects/kings-coffee-co/IMG_8551.jpg",
    placement: "bottom-6 right-6 xl:right-12 -rotate-2",
  },
];

function ProjectCardVisual({ project, isFirst }: { project: Project; isFirst: boolean }) {
  const [imgSrc, setImgSrc] = useState<string | null>(
    project.image || PROJECT_BRAND_FALLBACKS[project.slug] || null
  );
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    const fallback = PROJECT_BRAND_FALLBACKS[project.slug];
    if (imgSrc !== fallback && fallback) {
      setImgSrc(fallback);
    } else {
      setHasError(true);
    }
  };

  if (!imgSrc || hasError) {
    return (
      <div className="relative aspect-[16/10] w-full rounded-2xl mb-6 bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink)] flex flex-col justify-center items-center p-6 text-center border border-[var(--ikka-line)] shadow-inner">
        <Spade className="w-10 h-10 text-[var(--ikka-accent)] mb-2.5 drop-shadow-sm" />
        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--ikka-accent)]">
          {project.category}
        </p>
        <h4 className="text-lg font-bold mt-1 text-[var(--ikka-ink)]">{project.title}</h4>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-6 bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] p-1 flex items-center justify-center">
      <div className="w-full h-full rounded-xl overflow-hidden relative">
        <img
          src={imgSrc}
          alt={project.imageAlt || project.title}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          loading={isFirst ? "eager" : "lazy"}
          {...(isFirst ? { fetchPriority: "high" as const } : {})}
          onError={handleError}
        />
      </div>
    </div>
  );
}

function WorkPage() {
  const [filter, setFilter] = useState<string>("All");
  const [gridRef] = useAutoAnimate<HTMLDivElement>({
    duration: 320,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  });

  const categories = ["All", "Travel", "Content", "Platforms", "Hospitality"] as const;

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category.toLowerCase() === filter.toLowerCase());

  return (
    <SiteLayout>
      {/* ── 1. Claude Startups-Inspired Editorial Hero with Floating Peripheral Media Cards ── */}
      <section className="relative pt-28 pb-14 md:pt-36 md:pb-20 overflow-hidden bg-[var(--ikka-page)] border-b border-[var(--ikka-line)]">
        {/* Floating Peripheral Cards Container (Desktop Only) */}
        <div className="absolute inset-0 max-w-[1440px] mx-auto pointer-events-none hidden lg:block overflow-hidden" aria-hidden="true">
          {FLOATING_PREVIEWS.map((card) => (
            <Link
              key={card.slug}
              to="/work/$slug"
              params={{ slug: card.slug }}
              className={`absolute ${card.placement} w-56 xl:w-64 p-3 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line-strong)] shadow-lg hover:shadow-2xl hover:scale-105 hover:rotate-0 transition-all duration-300 pointer-events-auto group cursor-pointer z-10`}
            >
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[var(--ikka-surface-muted)] mb-2.5 border border-[var(--ikka-line)]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[var(--ikka-surface)]/90 backdrop-blur-sm border border-[var(--ikka-line)] flex items-center justify-center text-[var(--ikka-ink)] opacity-80 group-hover:opacity-100 group-hover:text-[var(--ikka-accent)] transition-all">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold text-[var(--ikka-accent)]">
                  {card.discipline}
                </span>
                <span className="font-mono text-[10px] text-[var(--ikka-muted)]">
                  Case study
                </span>
              </div>
              <h4 className="text-sm font-bold text-[var(--ikka-ink)] mt-0.5 truncate group-hover:text-[var(--ikka-accent)] transition-colors">
                {card.title}
              </h4>
            </Link>
          ))}
        </div>

        {/* Centered Editorial Hero Block */}
        <div className="max-w-4xl mx-auto px-6 relative z-20 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-4 text-xs font-semibold text-[var(--ikka-accent)]">
            <Spade className="w-3.5 h-3.5" />
            <span>Selected work & proof of craft</span>
          </div>

          <EditorialReveal
            as="h1"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mb-5 leading-[1.08] overflow-wrap-break-word min-w-0"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Shipped platforms &{" "}
            <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">
              standout brands.
            </span>
          </EditorialReveal>

          <p className="text-base sm:text-lg md:text-xl text-[var(--ikka-muted)] leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
            We partner directly with ambitious founders to engineer high-converting digital platforms,
            viral reels, and category-defining brand identities.
          </p>

          {/* Centered Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] active:scale-[0.98] cursor-pointer ${
                  filter === cat
                    ? "bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] border border-[var(--ikka-accent)] shadow-sm"
                    : "bg-[var(--ikka-surface)] border border-[var(--ikka-line-strong)] text-[var(--ikka-ink)] hover:border-[var(--ikka-accent)] hover:text-[var(--ikka-accent)]"
                }`}
              >
                {cat} {cat === "All" ? `(${projects.length})` : ""}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Full-Width Kinetic Showcase Strip (100vw Edge-to-Edge) ── */}
      <div
        className="w-full relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-[340px] sm:h-[400px] md:h-[460px] border-y border-[var(--ikka-line-strong)] bg-[var(--ikka-surface)]/80 backdrop-blur-md mb-16 overflow-hidden select-none"
        aria-label="Interactive Project Showcase Carousel"
      >
        <GridMotion
          items={ikkaGridItems}
          rows={5}
          aspectRatio={1.2}
          gap={10}
          angle={-4}
          tilt={0}
          speed={9}
          dim={0}
          grayscale={false}
          spotlight={0.2}
          fade={0}
          className="w-full h-full"
        />
      </div>

      {/* ── 3. High-Contrast Case Study Grid ── */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {filtered.map((project: Project, idx: number) => (
              <article
                key={project.slug}
                className="group ikka-card ikka-card--project flex flex-col justify-between rounded-[1.75rem] overflow-hidden p-6 md:p-8 hover:shadow-2xl hover:-translate-y-1.5 motion-reduce:transform-none transition-[transform,box-shadow,border-color] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--ikka-muted)] mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono tabular-nums text-sm font-bold text-[var(--ikka-brass)]">
                        0{idx + 1}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-[var(--ikka-surface-muted)] text-[11px] font-mono font-semibold text-[var(--ikka-ink)] border border-[var(--ikka-line)]">
                        {project.category}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[var(--ikka-muted)]">{project.descriptor}</span>
                  </div>

                  <ProjectCardVisual project={project} isFirst={idx === 0} />

                  <h2 className="text-2xl font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors mb-3">
                    {project.title}
                  </h2>

                  <p className="text-[var(--ikka-muted)] text-sm md:text-base leading-relaxed mb-6 font-normal">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-block px-3 py-1 rounded-full bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] text-xs font-mono tabular-nums font-medium text-[var(--ikka-ink)]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--ikka-line)] flex items-center justify-between">
                  <Link
                    to="/work/$slug"
                    params={{ slug: project.slug }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors group-hover:underline focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] rounded-md outline-none"
                  >
                    Read case study <ArrowRight className="w-4 h-4" />
                  </Link>

                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-medium text-[var(--ikka-muted)] hover:text-[var(--ikka-accent)] inline-flex items-center gap-1 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] rounded-md outline-none"
                    >
                      Visit live site <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 p-6 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-center">
            <p className="text-xs text-[var(--ikka-muted)] italic mb-2">* {projectFactsNote}</p>
            <p className="text-xs text-[var(--ikka-muted)] font-normal">
              Need a similar outcome for your business?{" "}
              <Link to="/contact" className="text-[var(--ikka-accent)] underline font-semibold">
                Start a discussion with our team
              </Link>
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
