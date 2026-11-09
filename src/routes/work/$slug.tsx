import { createFileRoute, notFound, Link } from "@tanstack/react-router";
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
        <div className="max-w-5xl mx-auto px-6">
          {/* Back to Work */}
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to all projects
          </Link>

          {/* Hero Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider uppercase text-[var(--ikka-muted)] mb-4">
              <span className="px-2.5 py-1 rounded bg-[var(--ikka-surface-muted)] font-mono text-[var(--ikka-ink)] border border-[var(--ikka-line)]">
                {project.category}
              </span>
              <span>·</span>
              <span>{project.descriptor}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[var(--ikka-ink)] mb-6 leading-tight overflow-wrap-break-word min-w-0">
              {project.title}
            </h1>

            <p className="text-lg md:text-xl text-[var(--ikka-muted)] leading-relaxed font-normal">
              {project.summary}
            </p>

            {project.externalUrl && (
              <div className="mt-8">
                <Button
                  asChild
                  className="rounded-full px-6 bg-[var(--ikka-ink)] hover:bg-[var(--ikka-ink)]/90 text-[var(--ikka-page)] font-semibold"
                >
                  <a href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                    Visit live website <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            )}
          </div>

          {/* Cover Media */}
          {project.image ? (
            <div className="rounded-2xl overflow-hidden border border-[var(--ikka-line)] shadow-lg mb-16 bg-[var(--ikka-surface)]">
              <img
                src={project.image}
                alt={project.imageAlt || project.title}
                className="w-full h-auto object-cover max-h-[640px]"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
            </div>
          ) : (
            <div className="rounded-2xl bg-[var(--ikka-surface)] text-[var(--ikka-ink)] p-12 md:p-20 text-center mb-16 border border-[var(--ikka-line)] flex flex-col items-center justify-center">
              <Spade className="w-16 h-16 text-[var(--ikka-muted)]/40 mb-4" />
              <p className="text-xs uppercase tracking-widest text-[var(--ikka-muted)] font-mono mb-2">
                Creative & Viral Production
              </p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--ikka-ink)] overflow-wrap-break-word min-w-0">
                {project.title}
              </h3>
            </div>
          )}

          {/* Highlights & Scope Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16">
            <div className="md:col-span-2 space-y-8">
              <div className="ikka-card bg-[var(--ikka-surface)] p-8 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
                <h2 className="text-xl font-extrabold text-[var(--ikka-ink)] mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[var(--ikka-accent)]" />
                  Key Outcomes & Highlights
                </h2>
                <ul className="space-y-4">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-[var(--ikka-ink)]">
                      <CheckCircle2 className="w-5 h-5 text-[var(--ikka-accent)] shrink-0 mt-0.5" />
                      <span className="font-medium text-base">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] text-xs text-[var(--ikka-muted)] italic">
                * {projectFactsNote}
              </div>
            </div>

            {/* Scope / Services Sidebar */}
            <div className="space-y-6">
              <div className="ikka-card bg-[var(--ikka-surface)] p-6 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
                <h3 className="text-xs font-bold text-[var(--ikka-muted)] uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Layers className="w-4 h-4" /> Scope of Work
                </h3>
                <div className="flex flex-col gap-2">
                  {project.services.map((service) => (
                    <div
                      key={service}
                      className="p-3 rounded-lg bg-[var(--ikka-surface-muted)] text-xs font-semibold text-[var(--ikka-ink)] border border-[var(--ikka-line)]"
                    >
                      {service}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[var(--ikka-surface)] text-[var(--ikka-ink)] p-6 rounded-2xl border border-[var(--ikka-line)] shadow-sm">
                <h3 className="text-sm font-bold mb-2">Want similar results?</h3>
                <p className="text-xs text-[var(--ikka-muted)] leading-relaxed mb-4">
                  We adapt our execution model to your specific domain and customer journey.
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
