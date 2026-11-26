import { useEffect, useState, useRef, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import NumberFlow from "@number-flow/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Compass,
  Radio,
  Terminal,
  Coffee,
} from "lucide-react";

export interface CarouselSlide {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  imageAlt?: string;
  link: string;
  stats?: string;
  metricsPill?: string;
}

export const defaultIKKASlides: CarouselSlide[] = [
  {
    id: "memora-vacations",
    title: "Memora Vacations",
    category: "Identity · Website · Digital marketing",
    description:
      "A connected travel brand experience across 20 destination pages, Google presence, ads, and WhatsApp lead flow.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Preview of the Memora Vacations luxury travel platform",
    link: "/work/memora-vacations",
    stats: "20 destination pages · 4 service lines",
    metricsPill: "20 Destinations · WhatsApp Lead Flow",
  },
  {
    id: "under25-svu",
    title: "Under25 SVU",
    category: "Campus community · Social content",
    description:
      "A campus community built through a steady stream of social media content, live student creator events, and viral reels.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Under25 SVU campus creator festival and viral social engine",
    link: "/work/under25-svu",
    stats: "1.4M+ Organic Reach · 3,200+ Attendees",
    metricsPill: "7.7M Viral Reel · 35+ Student Creators",
  },
  {
    id: "nayak-labs",
    title: "Nayak Labs",
    category: "AI venture studio · Platform engineering",
    description:
      "AI-native venture studio building intelligent platforms, automated systems, and high-fidelity technical storytelling.",
    imageAlt: "Preview of Nayak Labs platform",
    link: "/work/nayak-labs",
    stats: "AI-Native Flagships · Full-Stack Systems",
    metricsPill: "14ms Latency · 42 Active Workflows",
  },
  {
    id: "kings-coffee-co",
    title: "Kings Coffee Co.",
    category: "Specialty café · Interior storytelling",
    description:
      "Specialty café brand identity, interior visual storytelling, digital menu architecture, and local discovery experience.",
    image: "/projects/kings-coffee-co/IMG_8551.jpg",
    imageAlt: "Preview of Kings Coffee Co. specialty café interior",
    link: "/work/kings-coffee-co",
    stats: "Signature crown wall · Arched timber bar · Heritage",
    metricsPill: "Specialty Roastery · Heritage Timber Bar",
  },
];

interface ExpandingCarouselProps {
  slides?: CarouselSlide[];
  className?: string;
  autoplayDefault?: boolean;
}

/**
 * 01 — Memora Vacations Visual:
 * Curated luxury destination visual with dark-glass booking & itinerary UI preview overlay.
 */
function MemoraVacationsVisual({ isOpen, reducedMotion }: { isOpen: boolean; reducedMotion: boolean }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#071720]">
      {/* High-resolution curated destination visual with graceful fallback */}
      <img
        src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80"
        alt="Memora Vacations Luxury Destination"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
        onError={(e) => {
          // Graceful fallback to styled atmospheric gradient
          (e.currentTarget as HTMLElement).style.display = "none";
        }}
      />

      {/* Atmospheric Mediterranean coastal gradient backup & tint */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 75% 20%, rgba(217, 119, 70, 0.45) 0%, transparent 60%), linear-gradient(to bottom, rgba(7, 23, 32, 0.3) 0%, rgba(7, 23, 32, 0.9) 100%)",
        }}
      />

      {/* Sleek Dark-Glass Booking & Itinerary Preview Overlay (anchored top-right when expanded) */}
      <div
        style={{ backgroundColor: "rgba(14, 13, 12, 0.75)" }}
        className={`absolute top-6 right-6 z-20 hidden sm:flex flex-col gap-2 p-3.5 sm:p-4 rounded-2xl backdrop-blur-xl border border-white/15 text-white max-w-xs shadow-2xl pointer-events-none transition-all duration-500 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span
            style={{ backgroundColor: "rgba(14, 13, 12, 0.6)" }}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)] border border-white/10"
          >
            <Compass className="w-3 h-3 text-[var(--ikka-accent)]" />
            Curated Itinerary
          </span>
          <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Confirmed
          </span>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-white/95">Amalfi Coast &amp; Capri Island</p>
          <p className="text-[11px] text-white/60 font-mono">8 Days · Boutique Villa &amp; Yacht Transfers</p>
        </div>
        <div className="pt-1 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/75">
          <span>20 Destinations Live</span>
          <span className="text-[var(--ikka-accent)]">WhatsApp Flow ↗</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 02 — Under25 SVU Visual:
 * Vibrant editorial campus festival & creator showcase visual with sleek live-campaign metrics pill.
 */
function Under25Visual({ isOpen, reducedMotion }: { isOpen: boolean; reducedMotion: boolean }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#16092b]">
      {/* High-resolution concert & festival stage visual */}
      <img
        src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80"
        alt="Under25 SVU Campus Creator Festival"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-700 ease-out"
        onError={(e) => {
          (e.currentTarget as HTMLElement).style.display = "none";
        }}
      />

      {/* Electric violet & ember stage lighting gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 25%, rgba(225, 29, 72, 0.45) 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(124, 58, 237, 0.4) 0%, transparent 60%), linear-gradient(to bottom, rgba(22, 9, 43, 0.25) 0%, rgba(22, 9, 43, 0.85) 100%)",
        }}
      />

      {/* Sleek Live-Campaign Metrics Pill (top-right when expanded) */}
      <div
        style={{ backgroundColor: "rgba(14, 13, 12, 0.78)" }}
        className={`absolute top-6 right-6 z-20 hidden sm:flex flex-col gap-2 p-3.5 sm:p-4 rounded-2xl backdrop-blur-xl border border-white/15 text-white max-w-xs shadow-2xl pointer-events-none transition-all duration-500 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-white w-fit">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-semibold">Live Festival Engine</span>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-white/95">1.4M+ Organic Reach · 3,200+ Attendees</p>
          <p className="text-[11px] text-white/60 font-mono">7.7M Viral Reel · 35+ Student Creators</p>
        </div>
        <div className="pt-1 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/75">
          <span>Broadcast Engine</span>
          <span className="text-[var(--ikka-accent)]">Viral Pipeline ↗</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 03 — Nayak Labs Visual:
 * Dark-obsidian AI engineering & product studio visual with architectural terminal and warm terracotta glow.
 */
function NayakLabsVisual({ isOpen, reducedMotion }: { isOpen: boolean; reducedMotion: boolean }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#090a0f]">
      {/* Isometric micro-grid background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Warm brass & terracotta radial ambient bloom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 75% 20%, rgba(217, 119, 70, 0.28) 0%, rgba(232, 154, 91, 0.12) 40%, transparent 65%), linear-gradient(to bottom, rgba(9, 10, 15, 0.4) 0%, rgba(9, 10, 15, 0.95) 100%)",
        }}
      />

      {/* Architectural Schematics Terminal Preview (top-right when expanded) */}
      <div
        style={{ backgroundColor: "rgba(14, 13, 12, 0.78)" }}
        className={`absolute top-6 right-6 z-20 hidden sm:flex flex-col gap-2.5 p-4 rounded-xl backdrop-blur-xl border border-white/15 text-white max-w-sm shadow-2xl pointer-events-none transition-all duration-500 font-mono ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[10px] text-white/50 tracking-wider">nayak-core // engine.v3</span>
        </div>
        <div className="space-y-1 text-[11px] leading-relaxed">
          <p className="text-white/45">// AI platform runtime initialized</p>
          <p className="text-white/85">
            <span className="text-[var(--ikka-accent)]">dispatch:</span> neural_workflow_mesh
          </p>
          <p className="text-emerald-400">
            <span className="text-white/45">latency:</span> 14.2ms [zero-wait]
          </p>
          <p className="text-white/80">
            <span className="text-amber-300">workflows:</span> 42 autonomous pipelines
          </p>
        </div>
        <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-white/60">
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Active Swarm
          </span>
          <span className="text-[var(--ikka-accent)]">99.98% Uptime</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — Kings Coffee Co. Visual:
 * Real interior photograph with subtle warm contrast grading and amber heritage styling.
 */
function KingsCoffeeVisual({ isOpen, reducedMotion }: { isOpen: boolean; reducedMotion: boolean }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#120a06]">
      {/* Real interior photograph */}
      <img
        src="/projects/kings-coffee-co/IMG_8551.jpg"
        alt="Kings Coffee Co. Specialty Café Interior"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center brightness-90 contrast-105 saturate-105 group-hover:scale-105 transition-transform duration-700 ease-out"
      />

      {/* Warm amber contrast grading backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(217, 119, 70, 0.22) 0%, transparent 60%), linear-gradient(to bottom, rgba(18, 10, 6, 0.2) 0%, rgba(18, 10, 6, 0.85) 100%)",
        }}
      />

      {/* Floating heritage roastery pill (top-right when expanded) */}
      <div
        style={{ backgroundColor: "rgba(14, 13, 12, 0.78)" }}
        className={`absolute top-6 right-6 z-20 hidden sm:flex flex-col gap-2 p-3.5 sm:p-4 rounded-2xl backdrop-blur-xl border border-white/15 text-white max-w-xs shadow-2xl pointer-events-none transition-all duration-500 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span
            style={{ backgroundColor: "rgba(14, 13, 12, 0.6)" }}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)] border border-white/10"
          >
            <Coffee className="w-3 h-3 text-[var(--ikka-accent)]" />
            Specialty Café
          </span>
          <span className="text-[10px] font-mono text-amber-300">Heritage Bar</span>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-white/95">Arched Timber Bar &amp; Roastery</p>
          <p className="text-[11px] text-white/60 font-mono">Custom Crown Wall · Heritage Wood Craft</p>
        </div>
        <div className="pt-1 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/75">
          <span>Bengaluru Flagship</span>
          <span className="text-[var(--ikka-accent)]">Digital Menu ↗</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Dispatches to the bespoke visual craft component for each flagship project.
 */
function ProjectVisualLayer({
  slide,
  isOpen,
  reducedMotion,
}: {
  slide: CarouselSlide;
  isOpen: boolean;
  reducedMotion: boolean;
}) {
  switch (slide.id) {
    case "memora-vacations":
      return <MemoraVacationsVisual isOpen={isOpen} reducedMotion={reducedMotion} />;
    case "under25-svu":
      return <Under25Visual isOpen={isOpen} reducedMotion={reducedMotion} />;
    case "nayak-labs":
      return <NayakLabsVisual isOpen={isOpen} reducedMotion={reducedMotion} />;
    case "kings-coffee-co":
    default:
      return <KingsCoffeeVisual isOpen={isOpen} reducedMotion={reducedMotion} />;
  }
}

/**
 * Accessible Expanding Carousel component.
 * Provides the same expanding panel physics as the Framer expanding-carousels component:
 * - One active panel expands while inactive panels collapse into refined vertical strips.
 * - Opens on hover, click, or keyboard focus (`Enter` / `Space` / `ArrowLeft` / `ArrowRight`).
 * - Bespoke, museum-grade visuals for all 4 flagship projects.
 * - Respects `prefers-reduced-motion` and provides touch-friendly mobile navigation.
 * - Optional slow autoplay with pause on hover/focus and explicit play/pause button.
 */
export function ExpandingCarousel({
  slides = defaultIKKASlides,
  className = "",
  autoplayDefault = false,
}: ExpandingCarouselProps) {
  const [active, setActive] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoplayDefault);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const total = slides.length;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay effect (defaults to false; pauses on hover and focus)
  useEffect(() => {
    if (!isPlaying || isHovered || reducedMotion || total <= 1) return;
    const interval = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(interval);
  }, [isPlaying, isHovered, reducedMotion, total, handleNext]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      className={`w-full ${className}`}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── Sub-header Toolbar: Slide Navigation & Counter ── */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs font-mono font-bold tracking-widest tabular-nums text-[var(--ikka-muted)]">
            <span className="text-[var(--ikka-ink)]">
              <NumberFlow value={active + 1} format={{ minimumIntegerDigits: 2 }} />
            </span>
            <span>/</span>
            <span>0{total}</span>
          </div>
          <span className="hidden sm:inline text-xs text-[var(--ikka-muted)] font-mono">
            — {slides[active]?.title}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause portfolio slideshow" : "Play portfolio slideshow"}
            title={isPlaying ? "Pause slideshow" : "Play slideshow"}
            className="w-8 h-8 rounded-full text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous portfolio project"
            title="Previous project (Left arrow)"
            className="w-8 h-8 rounded-full text-[var(--ikka-muted)] hover:text-[var(--ikka-accent)] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next portfolio project"
            title="Next project (Right arrow)"
            className="w-8 h-8 rounded-full text-[var(--ikka-muted)] hover:text-[var(--ikka-accent)] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Desktop & Tablet: Horizontal Expanding Accordion Panels ── */}
      <div
        role="tablist"
        aria-label="Selected ekka Projects"
        aria-orientation="horizontal"
        onMouseLeave={() => setHoveredIndex(null)}
        className="hidden md:flex flex-row gap-3 lg:gap-4 w-full h-[540px] lg:h-[600px] overflow-visible rounded-[24px] py-1"
      >
        {slides.map((slide, i) => {
          const isOpen = active === i;
          const isCardHovered = hoveredIndex === i;
          const isDimmed = hoveredIndex !== null && hoveredIndex !== i;
          return (
            <div
              key={slide.id}
              role="tab"
              tabIndex={0}
              aria-selected={isOpen}
              aria-label={`${slide.title} — ${slide.category}`}
              onMouseEnter={() => {
                setActive(i);
                setHoveredIndex(i);
              }}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              style={{
                flexGrow: isOpen ? 6 : 0,
                flexShrink: isOpen ? 1 : 0,
                flexBasis: isOpen ? "0px" : undefined,
                transition: reducedMotion
                  ? "none"
                  : "flex-grow 0.55s cubic-bezier(0.25, 1, 0.5, 1), width 0.55s cubic-bezier(0.25, 1, 0.5, 1), transform 0.3s ease-out, opacity 0.3s ease-out",
              }}
              className={`relative h-full rounded-[22px] overflow-hidden cursor-pointer select-none border border-white/14 hover:border-[#C6531A]/70 will-change-[flex-grow,width,transform,opacity] group outline-none focus-visible:ring-2 focus-visible:ring-[#E06D35] shadow-md hover:shadow-2xl ${
                isOpen
                  ? "flex-1 min-w-[340px]"
                  : "flex-none w-20 md:w-24 lg:w-28 xl:w-32"
              } ${isCardHovered ? "scale-[1.015] z-10" : isDimmed ? "opacity-65" : "opacity-100"}`}
            >
              {/* Bespoke Project Visual Artwork Layer */}
              <ProjectVisualLayer slide={slide} isOpen={isOpen} reducedMotion={reducedMotion} />

              {/* Bottom Gradient Scrim across lower 55% for Razor-Sharp Text Contrast */}
              <div
                className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none transition-opacity duration-500 z-10"
                style={{
                  background: isOpen
                    ? "linear-gradient(to top, rgba(10, 9, 8, 0.94) 0%, rgba(10, 9, 8, 0.58) 55%, transparent 100%)"
                    : "linear-gradient(to top, rgba(10, 9, 8, 0.85) 0%, rgba(10, 9, 8, 0.35) 55%, transparent 100%)",
                }}
              />

              {/* Active Card Top-Left Index / Brand Pill */}
              {isOpen && (
                <div className="absolute top-6 left-6 z-20 pointer-events-none">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold tracking-widest uppercase text-white/90 border border-white/15 backdrop-blur-md shadow-sm"
                    style={{ backgroundColor: "rgba(14, 13, 12, 0.72)" }}
                  >
                    <span className="text-[var(--ikka-accent)]">0{i + 1}</span>
                    <span className="text-white/40">·</span>
                    <span>{slide.title}</span>
                  </span>
                </div>
              )}

              {/* Collapsed Inactive Indicator: Top-center index badge + unobstructed vertical label at bottom-center */}
              {!isOpen && (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-between pt-4 pb-5 px-2 pointer-events-none transition-opacity duration-300 z-20 group-hover:opacity-95"
                  style={{
                    backgroundColor: "rgba(12, 11, 10, 0.46)",
                  }}
                >
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[11px] font-mono font-bold text-white border border-white/20 shadow-sm shrink-0"
                    style={{ backgroundColor: "rgba(14, 13, 12, 0.85)" }}
                  >
                    0{i + 1}
                  </span>

                  <span
                    className="text-sm lg:text-base font-semibold tracking-wide text-white/95 drop-shadow-md whitespace-nowrap rotate-180"
                    style={{
                      fontFamily: "var(--font-display)",
                      writingMode: "vertical-rl",
                    }}
                  >
                    {slide.title}
                  </span>
                </div>
              )}

              {/* Expanded Active Panel Content (anchored lower-left, clear of top-right UI overlays) */}
              <div
                className={`absolute inset-x-0 bottom-0 p-6 lg:p-10 flex flex-col justify-end gap-3.5 z-20 pointer-events-none transition-[opacity,transform] duration-500 max-w-xl ${
                  isOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                {/* Category & Scope Tag */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider uppercase text-[var(--ikka-accent)] border border-white/20 backdrop-blur-md shadow-xs"
                    style={{ backgroundColor: "rgba(14, 13, 12, 0.85)" }}
                  >
                    {slide.category}
                  </span>
                  {slide.stats && (
                    <span
                      className="text-xs text-white/85 font-medium font-mono hidden sm:inline px-2.5 py-0.5 rounded-full border border-white/15 backdrop-blur-xs"
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                    >
                      {slide.stats}
                    </span>
                  )}
                </div>

                {/* Newsreader Project Title */}
                <h3
                  className="text-3xl lg:text-4xl xl:text-5xl font-normal tracking-tight text-white drop-shadow-sm"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {slide.title}
                </h3>

                {/* 1-line outcome summary */}
                <p className="text-sm lg:text-base text-white/85 max-w-2xl leading-relaxed drop-shadow-sm font-light">
                  {slide.description}
                </p>

                {/* View project details ↗ terracotta pill button */}
                <div className="pt-2 pointer-events-auto">
                  <Link
                    to={slide.link}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--ikka-accent)] text-white text-sm font-semibold hover:bg-[var(--ikka-accent)]/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-xl hover:shadow-[0_12px_28px_rgba(209,103,50,0.35)]"
                  >
                    <span>View project details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Mobile: Touch-Friendly Interactive Cards with Direct Selector ── */}
      <div className="flex md:hidden flex-col gap-4 w-full">
        {/* Direct Slide Selector Pills on Mobile */}
        <div className="flex items-center justify-center gap-2 py-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Select ${slide.title}`}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                active === i ? "w-8 bg-[var(--ikka-accent)]" : "w-2.5 bg-[var(--ikka-line)]"
              }`}
            />
          ))}
        </div>

        {/* Active Mobile Cards */}
        {slides.map((slide, i) => {
          const isOpen = active === i;
          return (
            <div
              key={slide.id}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={() => setActive(isOpen ? -1 : i)}
              className={`relative w-full rounded-[22px] overflow-hidden bg-[#141210] backdrop-blur-md border border-white/12 transition-[border-color,box-shadow,opacity] duration-300 shadow-md ${
                isOpen
                  ? "border-[var(--ikka-accent)] shadow-xl"
                  : "border-white/12 opacity-90"
              }`}
            >
              <div className="relative h-64 w-full overflow-hidden">
                <ProjectVisualLayer slide={slide} isOpen={true} reducedMotion={reducedMotion} />
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(14, 13, 12, 0.95) 0%, rgba(14, 13, 12, 0.5) 55%, transparent 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-1.5 z-20">
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)] px-2.5 py-0.5 rounded-full border border-white/20 w-fit backdrop-blur-md"
                    style={{ backgroundColor: "rgba(14, 13, 12, 0.85)" }}
                  >
                    {slide.category}
                  </span>
                  <h3
                    className="text-2xl font-normal text-white drop-shadow-sm"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {slide.title}
                  </h3>
                </div>
              </div>

              {/* Mobile Card Details (expanded when selected) */}
              {isOpen && (
                <div className="p-5 flex flex-col gap-3 bg-[#171513] border-t border-white/10 text-white">
                  <p className="text-sm text-white/80 leading-relaxed font-light">
                    {slide.description}
                  </p>
                  {slide.stats && (
                    <span className="text-xs text-[var(--ikka-accent)] font-medium font-mono">
                      {slide.stats}
                    </span>
                  )}
                  <div className="pt-2">
                    <Link
                      to={slide.link}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ikka-accent)] text-white text-xs font-semibold hover:bg-[var(--ikka-accent)]/90 transition-transform active:scale-[0.98] shadow-md"
                    >
                      <span>View project details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
