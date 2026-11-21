import { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import NumberFlow from "@number-flow/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Sparkles,
  CheckCircle2,
  Compass,
  Radio,
  Terminal,
  Coffee,
  ExternalLink,
} from "lucide-react";
import { projects as ikkaProjects, type Project } from "@/lib/ikka-data";

export interface AppleCardProject {
  id: string;
  slug: string;
  indexTag: string;
  categoryTag: string;
  title: string;
  category: string;
  descriptor: string;
  summary: string;
  outcomePill: string;
  services: string[];
  highlights: string[];
  image?: string;
  imageAlt?: string;
  externalUrl?: string;
  galleryImages?: string[];
  metrics?: { label: string; value: number; suffix?: string; prefix?: string }[];
}

export const portfolioProjects: AppleCardProject[] = [
  {
    id: "memora-vacations",
    slug: "memora-vacations",
    indexTag: "01",
    categoryTag: "TRAVEL",
    title: "Memora Vacations",
    category: "Travel",
    descriptor: "Identity · Website · Digital marketing",
    summary:
      "A connected travel brand experience spanning 20 bespoke destination pages, Google presence, ads, and WhatsApp lead flow.",
    outcomePill: "20 destination pages · WhatsApp lead flow",
    services: [
      "Website development",
      "Branding and identity",
      "Google Business Profile & local SEO",
      "Meta & Google Ads",
    ],
    highlights: [
      "20 destination pages across India and international routes",
      "11 international trips · 9 India trips",
      "Unified WhatsApp lead generation & automated booking concierge",
      "Six digital touchpoints managed under one design system",
    ],
    externalUrl: "https://memoravacations.com",
    metrics: [
      { label: "Destination pages", value: 20 },
      { label: "Itineraries curated", value: 20, suffix: "+" },
      { label: "Touchpoints unified", value: 6 },
    ],
  },
  {
    id: "under25-svu",
    slug: "under25-svu",
    indexTag: "02",
    categoryTag: "CONTENT",
    title: "Under25 SVU",
    category: "Content",
    descriptor: "Campus community · Viral social engine",
    summary:
      "A vibrant campus creator community built through a steady stream of social media content, live student events, and viral reels.",
    outcomePill: "1.4M+ organic reach · 3,200+ attendees",
    services: ["Social media & reels", "Reels and content production", "Live event creative direction"],
    highlights: [
      "7.7M views on signature viral reel",
      "789K views on secondary viral hit",
      "1.4M+ cumulative organic campaign reach",
      "3,200+ student attendees mobilized across campus creator showcases",
    ],
    metrics: [
      { label: "Peak viral reach", value: 7.7, suffix: "M" },
      { label: "Secondary viral hit", value: 789, suffix: "K" },
      { label: "Avg reel views", value: 20, suffix: "K" },
    ],
  },
  {
    id: "nayak-labs",
    slug: "nayak-labs",
    indexTag: "03",
    categoryTag: "PLATFORMS",
    title: "Nayak Labs",
    category: "Platforms",
    descriptor: "AI venture studio · Platform engineering",
    summary:
      "AI-native venture studio building intelligent platform architectures, automated workflow pipelines, and high-fidelity technical storytelling.",
    outcomePill: "AI-native products & full-stack flagships",
    services: ["Website development", "AI platform architecture", "Social media & reels", "Technical brand strategy"],
    highlights: [
      "AI-native venture studio product engineering",
      "Automated platform pipelines with sub-15ms execution",
      "Full-stack developer storytelling & interactive interface design",
      "Zero-latency distributed agent runtime telemetry",
    ],
    metrics: [
      { label: "Execution latency", value: 14, suffix: "ms" },
      { label: "System reliability", value: 99.9, suffix: "%" },
      { label: "Automated workflows", value: 42 },
    ],
  },
  {
    id: "kings-coffee-co",
    slug: "kings-coffee-co",
    indexTag: "04",
    categoryTag: "HOSPITALITY",
    title: "Kings Coffee Co.",
    category: "Hospitality",
    descriptor: "Specialty café · Interior storytelling",
    summary:
      "Specialty café brand identity, interior visual storytelling, digital menu architecture, and local discovery experience celebrating heritage and craft.",
    outcomePill: "Signature circular crown wall & timber bar",
    services: [
      "Branding and identity",
      "Website development",
      "Social media & reels",
      "Google Business Profile and local SEO",
    ],
    highlights: [
      "Signature circular crown wall & arched window bar visual curation",
      "Main dining room arched timber paneling & heritage storytelling",
      "Kannada heritage wall typography installation",
      "Digital menu architecture and paired beverage discovery",
    ],
    image: "/projects/kings-coffee-co/IMG_8551.jpg",
    imageAlt: "Kings Coffee Co. specialty café interior featuring signature circular crown wall and arched bar",
    galleryImages: [
      "/projects/kings-coffee-co/IMG_8551.jpg",
      "/projects/kings-coffee-co/IMG_8550.jpg",
      "/projects/kings-coffee-co/IMG_8552(1).jpg",
      "/projects/kings-coffee-co/drinks_paired.jpg",
      "/projects/kings-coffee-co/FullSizeRender.jpg",
    ],
    externalUrl: "https://kingscoffeeco.in",
    metrics: [
      { label: "Heritage installations", value: 3 },
      { label: "Craft beverage lines", value: 12, suffix: "+" },
    ],
  },
];

/**
 * 01 — Memora Vacations Portrait Visual:
 * Guaranteed local luxury travel editorial backdrop with topographic elevation contours & booking preview.
 */
function MemoraPortraitVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#071924]">
      {/* Deep Mediterranean gradient & golden hour bloom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 75% 20%, rgba(217, 119, 70, 0.45) 0%, transparent 55%), linear-gradient(155deg, #071924 0%, #0d3246 50%, #17485f 100%)",
        }}
      />

      {/* SVG Topographic Elevation Contour Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 350 490"
        preserveAspectRatio="none"
      >
        <path
          d="M -20,180 Q 80,140 180,190 T 380,160"
          fill="none"
          stroke="#e89a5b"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          d="M -20,230 Q 100,200 200,250 T 380,220"
          fill="none"
          stroke="#e89a5b"
          strokeWidth="1"
        />
        <path
          d="M -20,280 Q 90,260 210,310 T 380,270"
          fill="none"
          stroke="#ffffff"
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />
        <path
          d="M -20,330 Q 120,310 220,360 T 380,320"
          fill="none"
          stroke="#ffffff"
          strokeWidth="0.6"
          strokeOpacity="0.4"
        />
      </svg>

      {/* Embedded Luxury Travel Preview Card */}
      <div className="absolute inset-x-5 top-32 z-10 p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/15 text-white shadow-xl pointer-events-none">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)] font-semibold">
            <Compass className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
            Bespoke Travel
          </span>
          <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            20 Destinations
          </span>
        </div>
        <div className="pt-2.5 space-y-1">
          <p className="text-xs font-semibold text-white/95">Amalfi Coast · Dolomites · Bali</p>
          <p className="text-[11px] text-white/60 font-mono">Boutique Itineraries &amp; Concierge</p>
        </div>
        <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/70">
          <span>WhatsApp Lead Engine</span>
          <span className="text-[var(--ikka-accent)] font-semibold">Live ↗</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 02 — Under25 SVU Portrait Visual:
 * Guaranteed local vibrant campus creator festival & live stage visual.
 */
function Under25PortraitVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#180928]">
      {/* Electric violet & magenta stage flare */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 25%, rgba(255, 77, 109, 0.45) 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(124, 58, 237, 0.4) 0%, transparent 60%), linear-gradient(155deg, #180928 0%, #2e104d 45%, #4a155f 100%)",
        }}
      />

      {/* SVG Stage Light Beams & Soundwaves */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 350 490"
        preserveAspectRatio="none"
      >
        <polygon points="175,-20 80,490 270,490" fill="url(#violet-beam)" opacity="0.6" />
        <defs>
          <linearGradient id="violet-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff4d6d" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Soundwave bars */}
        <line x1="40" y1="280" x2="40" y2="340" stroke="#ff4d6d" strokeWidth="2" strokeLinecap="round" />
        <line x1="55" y1="260" x2="55" y2="360" stroke="#ff4d6d" strokeWidth="2" strokeLinecap="round" />
        <line x1="70" y1="290" x2="70" y2="330" stroke="#ff4d6d" strokeWidth="2" strokeLinecap="round" />
        <line x1="85" y1="250" x2="85" y2="370" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Embedded Live Creator Engine Card */}
      <div className="absolute inset-x-5 top-32 z-10 p-4 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/15 text-white shadow-xl pointer-events-none">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-rose-400 font-semibold">
            <Radio className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            Creator Broadcast
          </span>
          <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Engine
          </span>
        </div>
        <div className="pt-2.5 space-y-1">
          <p className="text-xs font-semibold text-white/95">1.4M+ Reach · 3,200+ Attendees</p>
          <p className="text-[11px] text-white/60 font-mono">7.7M Views on Top Viral Reel</p>
        </div>
        <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/70">
          <span>Campus Stage Events</span>
          <span className="text-[var(--ikka-accent)] font-semibold">35+ Creators ↗</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 03 — Nayak Labs Portrait Visual:
 * Guaranteed local dark-obsidian AI venture studio architectural interface visual.
 */
function NayakLabsPortraitVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#080a0f]">
      {/* Precision architectural dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Warm terracotta & brass radial ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 75% 20%, rgba(217, 119, 70, 0.35) 0%, rgba(232, 154, 91, 0.15) 35%, transparent 65%), linear-gradient(155deg, #080a0f 0%, #10121a 50%, #161824 100%)",
        }}
      />

      {/* Embedded Architectural Code Terminal */}
      <div className="absolute inset-x-5 top-32 z-10 p-4 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/15 text-white shadow-xl pointer-events-none font-mono">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
            <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[9px] text-white/50 tracking-wider">nayak-core // engine.v3</span>
        </div>
        <div className="pt-2.5 space-y-1 text-[10px] leading-relaxed">
          <p className="text-white/45">// AI platform runtime</p>
          <p className="text-white/90">
            <span className="text-[var(--ikka-accent)]">dispatch:</span> neural_mesh
          </p>
          <p className="text-emerald-400">latency: 14.2ms [zero-wait]</p>
          <p className="text-amber-300">workflows: 42 autonomous</p>
        </div>
        <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-white/70">
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
          <span className="text-[var(--ikka-accent)] font-semibold">99.98% Reliability</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — Kings Coffee Co. Portrait Visual:
 * Guaranteed local real café interior hero photograph with warm contrast grading.
 */
function KingsCoffeePortraitVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#120a06]">
      {/* Real interior photograph */}
      <img
        src="/projects/kings-coffee-co/IMG_8551.jpg"
        alt="Kings Coffee Co. specialty café interior featuring signature circular crown wall"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center brightness-95 contrast-105 saturate-105 group-hover:scale-105 transition-transform duration-700 ease-out"
      />

      {/* Amber contrast grading tint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(217, 119, 70, 0.28) 0%, transparent 60%), linear-gradient(to bottom, rgba(18, 10, 6, 0.2) 0%, rgba(18, 10, 6, 0.75) 100%)",
        }}
      />

      {/* Embedded Café Architecture Badge */}
      <div className="absolute inset-x-5 top-32 z-10 p-4 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/15 text-white shadow-xl pointer-events-none">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)] font-semibold">
            <Coffee className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
            Specialty Café
          </span>
          <span className="text-[10px] font-mono text-amber-300">Heritage Bar</span>
        </div>
        <div className="pt-2.5 space-y-1">
          <p className="text-xs font-semibold text-white/95">Circular Crown Wall · Timber Bar</p>
          <p className="text-[11px] text-white/60 font-mono">Arched Windows &amp; Heritage Craft</p>
        </div>
        <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/70">
          <span>Bengaluru Flagship</span>
          <span className="text-[var(--ikka-accent)] font-semibold">Roastery ↗</span>
        </div>
      </div>
    </div>
  );
}

function ProjectCardVisual({ project }: { project: AppleCardProject }) {
  switch (project.id) {
    case "memora-vacations":
      return <MemoraPortraitVisual />;
    case "under25-svu":
      return <Under25PortraitVisual />;
    case "nayak-labs":
      return <NayakLabsPortraitVisual />;
    case "kings-coffee-co":
    default:
      return <KingsCoffeePortraitVisual />;
  }
}

/**
 * AppleCardsCarousel:
 * Custom zero-collapse horizontal portrait card carousel with Focus Cards hover-isolation,
 * top-anchored typography, and an interactive expandable project detail modal.
 */
export function AppleCardsCarousel({
  className = "",
}: {
  className?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<AppleCardProject | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: "left" | "right") => {
    if (!trackRef.current) return;
    const cardWidth = trackRef.current.querySelector("div[role='tab']")?.clientWidth ?? 350;
    const scrollAmount = (cardWidth + 24) * (direction === "left" ? -1 : 1);
    trackRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <div className={`w-full relative ${className}`}>
      {/* ── Sub-header Toolbar & Direct Carousel Controls ── */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--ikka-muted)]">
          <span className="font-bold text-[var(--ikka-ink)]">04 Flagship Case Studies</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">Hover to isolate · Click to expand details</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous portfolio project"
            title="Previous project (Left arrow)"
            className="w-9 h-9 rounded-full bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-[var(--ikka-ink)] hover:text-[var(--ikka-accent)] hover:border-[var(--ikka-accent)]/50 flex items-center justify-center transition-colors shadow-xs focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next portfolio project"
            title="Next project (Right arrow)"
            className="w-9 h-9 rounded-full bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-[var(--ikka-ink)] hover:text-[var(--ikka-accent)] hover:border-[var(--ikka-accent)]/50 flex items-center justify-center transition-colors shadow-xs focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Smooth Horizontal Scroll Track (Apple Cards + Focus Cards Hover Choreography) ── */}
      <div
        ref={trackRef}
        role="tablist"
        aria-label="Selected ekka Projects"
        className="flex gap-5 md:gap-7 overflow-x-auto scroll-smooth py-4 px-1 items-stretch"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {portfolioProjects.map((project, i) => {
          const isHovered = hoveredIndex === i;
          const isOtherHovered = hoveredIndex !== null && !isHovered;

          return (
            <div
              key={project.id}
              role="tab"
              tabIndex={0}
              aria-selected={isHovered}
              aria-label={`${project.title} — ${project.category}`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(i)}
              onBlur={() => setHoveredIndex(null)}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className={`
                group w-[270px] sm:w-[310px] md:w-[350px] h-[420px] md:h-[490px] shrink-0
                rounded-3xl overflow-hidden relative border border-white/12 bg-[var(--ikka-surface)]
                cursor-pointer select-none text-left flex flex-col justify-between
                transition-all duration-300 ease-out will-change-transform outline-none
                focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]
                ${
                  isHovered
                    ? "opacity-100 md:scale-[1.015] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] z-10 border-white/25"
                    : isOtherHovered
                    ? "md:opacity-60 md:scale-[0.985] shadow-sm z-0"
                    : "opacity-100 scale-100 shadow-md z-0"
                }
              `}
            >
              {/* Full-Bleed Guaranteed Local / Bespoke Visual Layer */}
              <ProjectCardVisual project={project} />

              {/* Top Gradient Scrim for Editorial Typography Contrast */}
              <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/85 via-black/40 to-transparent pointer-events-none z-10" />

              {/* Top-Anchored Editorial Header */}
              <div className="relative z-20 p-5 sm:p-6 flex flex-col gap-1 pointer-events-none">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--ikka-accent)] uppercase">
                  {project.indexTag} · {project.categoryTag}
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-normal tracking-tight text-white drop-shadow-sm"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
                <p className="text-xs text-white/70 font-mono line-clamp-1">
                  {project.descriptor}
                </p>
              </div>

              {/* Bottom Gradient Scrim & Glass Pill */}
              <div className="relative z-20 p-4 sm:p-5 pointer-events-none">
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none -z-10" />
                <div className="p-3 sm:p-3.5 flex items-center justify-between gap-2 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 text-white shadow-lg">
                  <span className="text-xs text-white/90 font-medium truncate">
                    {project.outcomePill}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--ikka-accent)] shrink-0 font-semibold">
                    Explore <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Accessible Interactive Expandable Detail Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[var(--ikka-surface)] border border-[var(--ikka-line)] rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl text-[var(--ikka-ink)] flex flex-col gap-6"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[var(--ikka-surface-muted)] hover:bg-[var(--ikka-line)] border border-[var(--ikka-line)] text-[var(--ikka-ink)] flex items-center justify-center transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 pr-12">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--ikka-accent)] font-semibold">
                  {selectedProject.indexTag} · {selectedProject.categoryTag} · CASE STUDY
                </span>
                <h2
                  id="modal-project-title"
                  className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[var(--ikka-ink)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {selectedProject.title}
                </h2>
                <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed font-light">
                  {selectedProject.summary}
                </p>
              </div>

              {/* Key Metrics Grid */}
              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {selectedProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-4 rounded-2xl bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]/70 flex flex-col justify-between"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ikka-muted)] font-semibold mb-1">
                        {metric.label}
                      </span>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[var(--ikka-accent)] flex items-baseline gap-0.5">
                        {metric.prefix && <span>{metric.prefix}</span>}
                        <NumberFlow value={metric.value} />
                        {metric.suffix && <span>{metric.suffix}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Deliverables & Services Scope */}
              <div className="space-y-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--ikka-muted)] font-semibold block">
                  Deliverables &amp; Scope
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.services.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1 rounded-full text-xs font-mono font-medium text-[var(--ikka-ink)] bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Highlights / Outcomes */}
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--ikka-muted)] font-semibold block">
                  Key Outcomes &amp; Deliverables
                </span>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--ikka-ink)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--ikka-accent)] shrink-0 mt-1" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real Project Gallery (Kings Coffee Co. & Multi-Photo Showcase) */}
              {selectedProject.galleryImages && selectedProject.galleryImages.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--ikka-accent)]" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--ikka-muted)] font-semibold">
                      Interior &amp; Architecture Gallery
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {selectedProject.galleryImages.map((imgSrc, imgIndex) => (
                      <div
                        key={imgSrc}
                        className="rounded-2xl overflow-hidden border border-[var(--ikka-line)] bg-black/10 aspect-[4/3] relative group"
                      >
                        <img
                          src={imgSrc}
                          alt={`${selectedProject.title} interior gallery photo ${imgIndex + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--ikka-line)] mt-2">
                {selectedProject.externalUrl ? (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] transition-colors"
                  >
                    <span>Visit live external site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2.5 rounded-full border border-[var(--ikka-line)] text-xs font-semibold text-[var(--ikka-ink)] hover:bg-[var(--ikka-surface-muted)] transition-colors"
                  >
                    Close
                  </button>
                  <Link
                    to="/work/$slug"
                    params={{ slug: selectedProject.slug }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--ikka-accent)] text-white text-xs font-semibold hover:bg-[var(--ikka-accent)]/90 transition-all shadow-md hover:shadow-lg"
                  >
                    <span>Open full case study page</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
