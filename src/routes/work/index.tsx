import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteLayout, Spade } from "@/components/ikka/site";
import { GridMotion } from "@/components/ikka/grid-motion";
import { ikkaGridItems } from "@/components/ikka/minimal-home-experience";
import { projects, projectFactsNote, type Project } from "@/lib/ikka-data";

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
  "dyu-art-cafe": "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  "cafe-here-and-now": "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  "nayak-labs": "/brand/png/3d/Ikka_3D_spade_copper.png",
  "under25-universe": "/brand/png/cards/Ikka_Card_Back.png",
};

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

  const categories = ["All", "Hospitality", "Travel", "Content"] as const;

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category.toLowerCase() === filter.toLowerCase());

  return (
    <SiteLayout>
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden border-b border-[var(--ikka-line)]">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 mb-3 text-xs font-semibold text-[var(--ikka-accent)]">
              <Spade className="w-3.5 h-3.5" />
              <span>Selected portfolio</span>
            </div>
            <h1
              className="text-4xl md:text-6xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mb-4 overflow-wrap-break-word min-w-0"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Case studies &{" "}
              <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">
                shipped work.
              </span>
            </h1>
            <p className="text-lg text-[var(--ikka-muted)] leading-relaxed">
              Every business has its own edge. Here is how we helped travel platforms, literary
              cafés, campus communities, and creative labs tell their story and scale their
              audience.
            </p>
          </div>
        </div>

        {/* ── Standout Work Showcase Carousel: Full Page-Wide 100vw Showcase ── */}
        <div
          className="w-full relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-[340px] sm:h-[400px] md:h-[460px] border-y border-[var(--ikka-line)] bg-[var(--ikka-surface)]/60 backdrop-blur-md my-12 overflow-hidden select-none"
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

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          {/* Filter Pills with Specific Transitions & High Contrast */}
          <div className="flex flex-wrap items-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none motion-reduce:transform-none ${
                  filter === cat
                    ? "bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] border border-[var(--ikka-accent)] shadow-sm"
                    : "bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-[var(--ikka-ink)] hover:border-[var(--ikka-accent)] hover:text-[var(--ikka-accent)]"
                }`}
              >
                {cat} {cat === "All" ? `(${projects.length})` : ""}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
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

                  <p className="text-[var(--ikka-muted)] text-sm md:text-base leading-relaxed mb-6">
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

          <div className="mt-16 p-6 rounded-xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-center">
            <p className="text-xs text-[var(--ikka-muted)] italic mb-2">* {projectFactsNote}</p>
            <p className="text-xs text-[var(--ikka-muted)]">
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
