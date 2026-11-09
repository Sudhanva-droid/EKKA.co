import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Layers,
  Megaphone,
  Palette,
  Search,
  Sparkles,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spade } from "./site";
import { ExpandingCarousel } from "./expanding-carousel";
import { FaqAccordion } from "./faq-accordion";
import { ContactForm } from "./contact-form";

export function FounderHomeExperience() {
  const [showDirectForm, setShowDirectForm] = useState<boolean>(true);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Skip to Content for screen-reader and keyboard accessibility */}
      <a
        href="#featured-work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--ikka-surface)] focus:text-[var(--ikka-ink)] focus:border focus:border-[var(--ikka-accent)] focus:rounded-full focus:shadow-xl"
      >
        Skip directly to featured work
      </a>

      {/* ── 1. Hero Section ── */}
      <section
        aria-label="Studio Hero"
        className="relative min-h-[92vh] flex items-center pt-32 sm:pt-40 md:pt-44 pb-20 px-4 sm:px-6 md:px-10 lg:px-12 max-w-[1440px] mx-auto"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-center relative">
          {/* Left Column: Semantic Typographic Hierarchy (7 Cols on desktop) */}
          <div className="lg:col-span-7 xl:col-span-7 z-10 flex flex-col items-start justify-center">
            {/* Eyebrow / Studio Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--ikka-line)] bg-[var(--ikka-surface)]/80 backdrop-blur-sm shadow-xs mb-7 sm:mb-8">
              <Spade className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
              <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-ink)]">
                Your Ace in Business
              </span>
            </div>

            {/* Main Headline: Exact wording, large, intact, two balanced lines on desktop */}
            <h1 className="text-3xl sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem] xl:text-[2.95rem] 2xl:text-[3.25rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-[1.12] max-w-3xl">
              <span className="text-[var(--ikka-muted)] font-medium">We build </span>
              <span className="text-[var(--ikka-ink)] font-extrabold">platforms,</span>
              <br className="hidden md:inline" />{" "}
              <span className="text-[var(--ikka-ink)] font-extrabold">brands, and content </span>
              <br className="inline sm:hidden" />
              <span className="text-[var(--ikka-accent)] font-extrabold whitespace-nowrap">
                that convert.
              </span>
            </h1>

            {/* Supporting Copy: Exact wording, generous measure, comfortable reading */}
            <p className="text-lg sm:text-[1.14rem] md:text-[1.22rem] text-[var(--ikka-muted)] leading-relaxed max-w-[34rem] sm:max-w-[38rem] mt-6 mb-10">
              ekka partners directly with ambitious founders to build high-performance web
              platforms, social content, enduring brand identities, and growth campaigns.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="h-13 sm:h-14 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold px-8 text-base shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <a href="#featured-work">
                  Explore our work <ArrowDown className="ml-1 w-4 h-4" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-13 sm:h-14 rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)]/80 hover:bg-[var(--ikka-surface)] text-[var(--ikka-ink)] font-semibold px-8 text-base hover:border-[var(--ikka-accent)] transition-all"
              >
                <a href="#contact">
                  Start a project <ArrowUpRight className="ml-1 w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column: Striking, Original Editorial Studio Visual (5 Cols on desktop) */}
          <div className="lg:col-span-5 xl:col-span-5 relative flex items-center justify-center w-full min-h-[380px] sm:min-h-[440px] md:min-h-[480px]">
            {/* Ambient Studio Backlight Halo */}
            <div
              className="absolute inset-0 -m-8 sm:-m-12 rounded-full pointer-events-none opacity-60 dark:opacity-30 blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, color-mix(in srgb, var(--ikka-accent) 24%, transparent) 0%, color-mix(in srgb, var(--ikka-gold) 14%, transparent) 45%, transparent 72%)",
              }}
              aria-hidden="true"
            />

            {/* Original Sculptural Studio Emblem Composition */}
            <div className="relative w-full max-w-[460px] aspect-square rounded-3xl bg-[var(--ikka-surface)]/85 border border-[var(--ikka-line)] shadow-2xl p-8 sm:p-10 flex flex-col justify-between backdrop-blur-sm overflow-hidden group">
              {/* Subtle Background Tactile Noise / Radial Illumination */}
              <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, color-mix(in srgb, var(--ikka-accent) 15%, transparent) 0%, transparent 60%)",
                }}
              />

              {/* Top Row: Branded Monogram Badge & Status */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[var(--ikka-accent)]/15 border border-[var(--ikka-accent)]/30 flex items-center justify-center text-[var(--ikka-accent)] font-bold text-xs">
                    ✦
                  </span>
                  <span className="text-xs font-mono tracking-widest uppercase font-semibold text-[var(--ikka-ink)]">
                    IKKA STUDIO
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[var(--ikka-surface-muted)] text-[var(--ikka-accent)] border border-[var(--ikka-line)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Direct Sprint Studio
                </span>
              </div>

              {/* Centerpiece: Sculptural IKKA Spade Brand Mark */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
                <div className="relative flex items-center justify-center">
                  {/* Subtle Glow Ring */}
                  <div className="absolute w-44 h-44 rounded-full bg-[var(--ikka-accent)]/10 blur-xl pointer-events-none" />
                  <Spade className="w-28 h-32 sm:w-32 sm:h-36 text-[var(--ikka-accent)] drop-shadow-[0_12px_24px_rgba(226,111,45,0.25)] transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>
                <span className="mt-4 text-xs font-mono tracking-[0.28em] uppercase text-[var(--ikka-muted)]">
                  BANGALORE · GLOBAL CLIENTS
                </span>
              </div>

              {/* Bottom Row: Core Studio Pillars */}
              <div className="relative z-10 pt-4 border-t border-[var(--ikka-line)]/60 grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono text-[var(--ikka-muted)] uppercase">
                    Build
                  </span>
                  <span className="text-xs font-bold text-[var(--ikka-ink)]">Platforms</span>
                </div>
                <div className="flex flex-col border-x border-[var(--ikka-line)]/60 px-1">
                  <span className="text-[11px] font-mono text-[var(--ikka-muted)] uppercase">
                    Craft
                  </span>
                  <span className="text-xs font-bold text-[var(--ikka-ink)]">Identities</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono text-[var(--ikka-muted)] uppercase">
                    Produce
                  </span>
                  <span className="text-xs font-bold text-[var(--ikka-ink)]">Viral Reels</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Featured IKKA Work (Expanding Carousel) ── */}
      <section
        id="featured-work"
        aria-label="Featured Work"
        className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
              01 / FEATURED WORK
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-tight">
              Selected platforms, identities, and content.
            </h2>
            <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
              Explore recent projects engineered for ambitious founders, independent cafés, and
              growing businesses.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)] hover:bg-[var(--ikka-surface)] text-[var(--ikka-ink)] self-start md:self-end px-6 hover:border-[var(--ikka-accent)]"
          >
            <Link to="/work">
              View all work <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Integrated Expanding Carousel Component */}
        <ExpandingCarousel />

        {/* Required Project Facts Note / Caveat */}
        <div className="mt-8 flex items-start gap-2.5 p-4 rounded-xl bg-[var(--ikka-surface)]/60 border border-[var(--ikka-line)] text-xs text-[var(--ikka-muted)] leading-relaxed max-w-3xl">
          <span className="text-[var(--ikka-accent)] font-bold">ℹ</span>
          <span>
            Figures and scope notes are supplied by ekka and summarize completed project milestones;
            they are not live analytics or independently verified.
          </span>
        </div>
      </section>

      {/* ── 3. Capabilities Section (Editorial Numbered Rows — NOT 6 identical cards) ── */}
      <section
        id="capabilities"
        aria-label="Capabilities"
        className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
              02 / CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-tight">
              What we build for founders and businesses.
            </h2>
            <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
              Six focused disciplines delivered with speed, creative clarity, and high performance.
            </p>
          </div>

          <Button
            asChild
            className="rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 px-6 font-semibold self-start md:self-end"
          >
            <Link to="/services">
              Explore services <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Distinctive Editorial Numbered List (Two-Column Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {[
            {
              num: "01",
              title: "Websites",
              icon: Code2,
              desc: "Landing pages and multi-page business websites engineered for speed, conversions, and clean editorial presentation.",
              tags: ["Custom Code", "Responsive", "High Conversion"],
            },
            {
              num: "02",
              title: "Social media and reels",
              icon: Video,
              desc: "Planning, shooting, editing, publishing, and growth strategies designed to turn casual viewers into loyal community members.",
              tags: ["Script to Shoot", "Color & Audio", "Reels Growth"],
            },
            {
              num: "03",
              title: "Brand identity",
              icon: Palette,
              desc: "A considered, enduring identity: distinctive logo mark, tailored color palette, brand voice, and flexible design system.",
              tags: ["Visual Identity", "Design System", "Brand Voice"],
            },
            {
              num: "04",
              title: "Google presence",
              icon: Search,
              desc: "Google Business Profile optimization, local search visibility, and customer review strategy for independent venues.",
              tags: ["Local Search", "Google Maps", "Reputation"],
            },
            {
              num: "05",
              title: "Ads and marketing",
              icon: Megaphone,
              desc: "Meta and Google ad campaigns designed and tested to bring relevant customer inquiries directly to your team.",
              tags: ["Meta Ads", "Google Ads", "Direct WhatsApp Leads"],
            },
            {
              num: "06",
              title: "Apps and other projects",
              icon: Layers,
              desc: "Custom digital tools and tailored web applications built directly around your operational workflow needs.",
              tags: ["Web Applications", "Custom Tools", "API Integrations"],
            },
          ].map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.num}
                className="group relative p-8 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] hover:border-[var(--ikka-accent)]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-[var(--ikka-accent)] px-2.5 py-1 rounded-full bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]">
                      {cap.num}
                    </span>
                    <Icon className="w-5 h-5 text-[var(--ikka-muted)] group-hover:text-[var(--ikka-accent)] transition-colors" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--ikka-ink)] mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ikka-muted)] leading-relaxed mb-6">
                    {cap.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--ikka-line)]/50">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-[var(--ikka-muted)] bg-[var(--ikka-surface-muted)] px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 4. How IKKA Works (Process) ── */}
      <section
        id="process"
        aria-label="How We Work"
        className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="space-y-3 max-w-2xl mb-16">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
            03 / HOW WE WORK
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-tight">
            Four steps from discovery to growth.
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
            A calm, predictable process with zero hidden surprises and direct founder communication.
          </p>
        </div>

        {/* 4 Steps Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {[
            {
              step: "01",
              title: "Understand",
              summary: "Your business, customers, and goals.",
              details:
                "We dive deep into your market position, target audience, and primary commercial objectives before writing a line of code.",
            },
            {
              step: "02",
              title: "Plan",
              summary: "One roadmap, timeline, and price.",
              details:
                "You receive a single fixed-scope sprint plan with clear milestones, transparent pricing, and predictable delivery dates.",
            },
            {
              step: "03",
              title: "Build",
              summary: "Website, content, and campaigns.",
              details:
                "Design and engineering run in synchronized sprints. We iterate rapidly with direct weekly demos and feedback.",
            },
            {
              step: "04",
              title: "Grow",
              summary: "Ongoing results and improvements.",
              details:
                "Post-launch support, ongoing social reels publishing, search optimization, and performance campaigns that drive inquiries.",
            },
          ].map((item, idx) => (
            <div
              key={item.step}
              className="p-7 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono font-extrabold text-[var(--ikka-accent)]">
                    {item.step}
                  </span>
                  <span className="text-xs font-mono text-[var(--ikka-muted)]">
                    Phase {idx + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-1">{item.title}</h3>
                <p className="text-xs font-mono text-[var(--ikka-accent)] font-semibold mb-3">
                  {item.summary}
                </p>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. Founder Perspective / Studio Ethos ── */}
      <section
        id="about"
        aria-label="Founder Perspective"
        className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
              04 / FOUNDER PERSPECTIVE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-tight">
              Direct partnership. No middle layers.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
              <p>
                ekka works directly with founders and core decision-makers. We do not employ account
                executives or multi-layered handover chains.
              </p>
              <p>
                The people designing your brand identity, engineering your platform, and editing
                your social reels are the exact people in the room with you. This keeps
                communication fast, decisions decisive, and creative intent 100% undiluted.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                <CheckCircle2 className="w-5 h-5 text-[var(--ikka-accent)] mb-2" />
                <h4 className="font-bold text-[var(--ikka-ink)] text-sm mb-1">
                  Direct Founder Access
                </h4>
                <p className="text-xs text-[var(--ikka-muted)]">
                  Speak directly with builders and creators.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                <CheckCircle2 className="w-5 h-5 text-[var(--ikka-accent)] mb-2" />
                <h4 className="font-bold text-[var(--ikka-ink)] text-sm mb-1">
                  Unified Digital Scope
                </h4>
                <p className="text-xs text-[var(--ikka-muted)]">
                  Code, brand, search, and video under one roof.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-8 sm:p-12 rounded-3xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-64 h-64 bg-[var(--ikka-accent)]/10 rounded-full blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <blockquote className="relative space-y-6">
                <p className="text-xl sm:text-2xl font-medium text-[var(--ikka-ink)] leading-relaxed italic">
                  “When founders build with us, they don’t get an agency deck. They get a working
                  flagship product, enduring creative assets, and genuine momentum.”
                </p>
                <footer className="flex items-center gap-4 pt-4 border-t border-[var(--ikka-line)]/60">
                  <div className="w-11 h-11 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] font-bold flex items-center justify-center font-mono text-sm">
                    IK
                  </div>
                  <div>
                    <div className="font-bold text-[var(--ikka-ink)]">ekka Studio Team</div>
                    <div className="text-xs text-[var(--ikka-muted)]">Bangalore, India</div>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Insights & Notes (Curated Resources Placeholder) ── */}
      <section
        id="insights"
        aria-label="Insights and Notes"
        className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="space-y-3 max-w-2xl mb-12">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
            05 / INSIGHTS & NOTES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-tight">
            Practical ideas for ambitious businesses.
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
            Frameworks and studio notes on platforms, local search dominance, and enduring branding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tag: "Digital Strategy",
              title: "Why bespoke founder-led platforms convert higher than generic templates.",
              desc: "How bespoke typography, lightning load times, and custom inquiry flows build authentic customer trust.",
            },
            {
              tag: "Search & Maps",
              title: "The local search and Google reviews playbook for independent venues.",
              desc: "Step-by-step guidance on capturing high-intent nearby customers through Google Business Profile optimization.",
            },
            {
              tag: "Video Production",
              title: "The anatomy of viral social reels that build real brand equity.",
              desc: "Moving beyond superficial trends to craft short-form video content that reflects your brand's genuine caliber.",
            },
          ].map((note, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] flex flex-col justify-between group hover:border-[var(--ikka-accent)]/50 transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)] px-2.5 py-1 rounded-full bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] inline-block mb-4">
                  {note.tag}
                </span>
                <h3 className="text-lg font-bold text-[var(--ikka-ink)] mb-3 group-hover:text-[var(--ikka-accent)] transition-colors">
                  {note.title}
                </h3>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">{note.desc}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--ikka-line)]/50 flex items-center justify-between text-xs text-[var(--ikka-muted)] font-mono">
                <span>Studio Notes</span>
                <span className="text-[var(--ikka-accent)] font-semibold">Coming Soon</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. Frequently Asked Questions (Accordion) ── */}
      <section
        id="faq"
        aria-label="Frequently Asked Questions"
        className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
            06 / FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-tight">
            Clear answers before we start.
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
            Straightforward answers to the most common questions founders ask about working with
            ekka.
          </p>
        </div>

        {/* Integrated FAQ Accordion Component */}
        <FaqAccordion />
      </section>

      {/* ── 8. Contact Section & Closing CTA ── */}
      <section
        id="contact"
        aria-label="Start a Project"
        className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Invitation & Studio Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
              07 / START A PROJECT
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[2.85rem] font-bold tracking-tight text-[var(--ikka-ink)] leading-tight">
              Ready to build your next flagship?
            </h2>
            <p className="text-lg text-[var(--ikka-muted)] leading-relaxed">
              Tell us what you have in mind. We formulate one transparent roadmap, price, and
              timeline.
            </p>

            <div className="p-6 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] space-y-4">
              <div className="flex items-center gap-3">
                <Spade className="w-5 h-5 text-[var(--ikka-accent)]" />
                <span className="font-bold text-[var(--ikka-ink)] text-sm">Direct Inquiries</span>
              </div>
              <p className="text-xs text-[var(--ikka-muted)] leading-relaxed">
                We respond within 24–48 hours with thoughtful feedback, initial feasibility, and
                scheduling options.
              </p>
              <div className="pt-2 text-sm font-mono text-[var(--ikka-accent)] font-semibold">
                hello@ikka.studio
              </div>
            </div>
          </div>

          {/* Right Column: Functional Validated Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] shadow-xl">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-[var(--ikka-ink)]">Project Inquiry</h3>
              <p className="text-sm text-[var(--ikka-muted)]">
                Fill in your details below and we’ll reach out to set up an introductory discussion.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
