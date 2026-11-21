import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import NumberFlow from "@number-flow/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
} from "lucide-react";
import { SiteLayout, Spade } from "@/components/ikka/site";
import { Button } from "@/components/ui/button";
import { projects, projectFactsNote } from "@/lib/ikka-data";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    return {
      meta: [
        { title: `${p?.title || "Case Study"} — ekka Portfolio` },
        {
          name: "description",
          content: p?.summary || "ekka Case Study",
        },
        { property: "og:title", content: `${p?.title} — ekka Case Study` },
        { property: "og:description", content: p?.summary },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { project } = Route.useLoaderData();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <SiteLayout>
      <article className="pt-28 pb-24 md:pt-36 md:pb-32 bg-transparent">
        <div className="max-w-6xl mx-auto px-6">
          {/* Back to Work */}
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to all projects
          </Link>

          {/* Grid Layout: Sticky Left Metadata Rail + Right Editorial Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Metadata Rail (4 Cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6 select-none order-2 lg:order-1">
              <div className="p-6 sm:p-7 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] backdrop-blur-xl shadow-sm space-y-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ikka-muted)] font-bold block mb-1">
                    Client &amp; Project
                  </span>
                  <h2 className="text-xl font-extrabold text-[var(--ikka-ink)]">{project.title}</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--ikka-line)]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ikka-muted)] font-bold block mb-1">
                      Year
                    </span>
                    <span className="font-mono text-xs font-semibold text-[var(--ikka-ink)]">2026</span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ikka-muted)] font-bold block mb-1">
                      Category
                    </span>
                    <span className="font-mono text-xs font-semibold text-[var(--ikka-brass)]">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--ikka-line)]">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ikka-muted)] font-bold block mb-3">
                    Deliverables &amp; Scope
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.services.map((service) => (
                      <span
                        key={service}
                        className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface-muted)] text-[11px] font-mono font-medium text-[var(--ikka-ink)] border border-[var(--ikka-line)]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {project.externalUrl && (
                  <div className="pt-4 border-t border-[var(--ikka-line)]">
                    <Button
                      asChild
                      className="w-full rounded-full bg-[var(--ikka-ink)] hover:bg-[var(--ikka-ink)]/90 text-[var(--ikka-page)] font-semibold text-xs py-5"
                    >
                      <a href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                        Visit live website <ExternalLink className="ml-2 w-3.5 h-3.5" />
                      </a>
                    </Button>
                  </div>
                )}
              </div>

              {/* Direct Inquire Card */}
              <div className="p-6 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink)] shadow-sm">
                <h3 className="text-sm font-bold mb-1.5">Want similar results?</h3>
                <p className="text-xs text-[var(--ikka-muted)] leading-relaxed mb-4">
                  We engineer bespoke platforms and campaigns tailored for founder-led growth.
                </p>
                <Button
                  asChild
                  size="sm"
                  className="w-full rounded-full bg-[var(--ikka-accent)] text-white hover:bg-[var(--ikka-accent)]/90 font-semibold text-xs"
                >
                  <Link to="/contact">
                    Talk with our team <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                  </Link>
                </Button>
              </div>
            </aside>

            {/* Right Editorial Column (8 Cols) */}
            <div className="lg:col-span-8 space-y-12 order-1 lg:order-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--ikka-accent)] font-semibold block mb-3">
                  {project.descriptor}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-[var(--ikka-ink)] leading-tight mb-6">
                  {project.title}
                </h1>
                <p className="text-lg md:text-xl text-[var(--ikka-muted)] leading-relaxed font-normal">
                  {project.summary}
                </p>
              </div>

              {/* Framed Cover Media */}
              {project.image ? (
                <div className="rounded-2xl overflow-hidden border border-[var(--ikka-line)] p-1 bg-[var(--ikka-surface)] shadow-xl">
                  <div className="rounded-xl overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      className="w-full h-auto object-cover max-h-[640px]"
                      onError={(e) => {
                        (e.currentTarget as HTMLElement).style.display = "none";
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-[var(--ikka-surface)] text-[var(--ikka-ink)] p-12 md:p-20 text-center border border-[var(--ikka-line)] flex flex-col items-center justify-center">
                  <Spade className="w-16 h-16 text-[var(--ikka-muted)]/40 mb-4" />
                  <p className="text-xs uppercase tracking-widest text-[var(--ikka-muted)] font-mono mb-2">
                    Creative &amp; Viral Production
                  </p>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--ikka-ink)]">
                    {project.title}
                  </h3>
                </div>
              )}

              {/* Key Metric Counters (NumberFlow Mechanical Transitions) */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-5 sm:p-6 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] shadow-xs flex flex-col justify-between"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ikka-muted)] block mb-2 font-semibold">
                        {metric.label}
                      </span>
                      <div className="text-3xl sm:text-4xl font-extrabold text-[var(--ikka-accent)] flex items-baseline gap-0.5 tracking-tight">
                        {metric.prefix && <span>{metric.prefix}</span>}
                        <NumberFlow value={metric.value} />
                        {metric.suffix && <span>{metric.suffix}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Outcomes & Highlights Card */}
              <div className="ikka-card bg-[var(--ikka-surface)] p-8 sm:p-10 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
                <h2 className="text-xl font-extrabold text-[var(--ikka-ink)] mb-6 flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-[var(--ikka-brass)]" />
                  Key Outcomes &amp; Deliverables
                </h2>
                <ul className="space-y-4">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3.5 text-[var(--ikka-ink)]">
                      <CheckCircle2 className="w-5 h-5 text-[var(--ikka-accent)] shrink-0 mt-0.5" />
                      <span className="font-medium text-base sm:text-lg">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Multi-Image Gallery Showcase */}
              {project.galleryImages && project.galleryImages.length > 0 && (
                <div className="space-y-6 pt-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--ikka-brass)]" />
                    <h2 className="text-xl font-extrabold text-[var(--ikka-ink)]">
                      Interior &amp; Visual Storytelling Gallery
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.galleryImages.map((img, i) => (
                      <div
                        key={img + i}
                        className={`rounded-2xl overflow-hidden border border-[var(--ikka-line)] bg-[var(--ikka-surface)] shadow-md group ${
                          i === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${project.title} photographic detail ${i + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] text-xs text-[var(--ikka-muted)] italic">
                * {projectFactsNote}
              </div>
            </div>
          </div>

          {/* Project Pagination */}
          <div className="pt-12 border-t border-[var(--ikka-line)] flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevProject ? (
              <Link
                to="/work/$slug"
                params={{ slug: prevProject.slug }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] self-start transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> {prevProject.title}
              </Link>
            ) : (
              <span />
            )}

            {nextProject ? (
              <Link
                to="/work/$slug"
                params={{ slug: nextProject.slug }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] self-end transition-colors"
              >
                {nextProject.title} <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
