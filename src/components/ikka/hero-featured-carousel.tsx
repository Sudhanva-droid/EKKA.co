import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";
import { MinimalTableScene } from "./minimal-table-scene";
import memoraCover from "@/assets/projects/memora.webp.asset.json";
import dyuCover from "@/assets/projects/dyu-art-cafe.webp.asset.json";
import cafeCover from "@/assets/projects/cafe-here-now.webp.asset.json";

export interface HeroSlide {
  id: string;
  name: string;
  category: string;
  descriptor: string;
  highlight: string;
  image?: string;
  imageAlt?: string;
  link: string;
  externalUrl?: string;
}

export const heroFeaturedSlides: HeroSlide[] = [
  {
    id: "memora-vacations",
    name: "Memora Vacations",
    category: "TRAVEL",
    descriptor: "IDENTITY · WEBSITE · DIGITAL MARKETING",
    highlight: "20 destination pages · 4 service lines · WhatsApp lead flow",
    image: memoraCover.url,
    imageAlt: "Preview of the Memora Vacations website",
    link: "/work/memora-vacations",
    externalUrl: "https://memoravacations.com",
  },
  {
    id: "under25-svu",
    name: "Under25 SVU",
    category: "CONTENT",
    descriptor: "CAMPUS COMMUNITY · VIRAL SOCIAL ENGINE",
    highlight: "7.7M views on top reel · 937+ followers · 20K avg reel views",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    imageAlt: "Under25 SVU campus creator community",
    link: "/work/under25-svu",
  },
  {
    id: "nayak-labs",
    name: "Nayak Labs",
    category: "PLATFORMS",
    descriptor: "AI VENTURE STUDIO · PLATFORM ENGINEERING",
    highlight: "AI platform architecture · Developer showcase · 6K views/reel",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    imageAlt: "Nayak Labs AI venture and platform studio",
    link: "/work/nayak-labs",
  },
  {
    id: "kings-coffee-co",
    name: "Kings Coffee Co.",
    category: "HOSPITALITY",
    descriptor: "SPECIALTY CAFÉ · INTERIOR STORYTELLING",
    highlight: "Signature circular crown wall · Arched bar · Heritage narrative",
    image: "/projects/kings-coffee-co/IMG_8551.jpg",
    imageAlt: "Kings Coffee Co. specialty café interior",
    link: "/work/kings-coffee-co",
    externalUrl: "https://kingscoffeeco.in",
  },
];

interface HeroFeaturedCarouselProps {
  className?: string;
  autoplayDefault?: boolean;
}

/**
 * Featured Story Carousel in the Hero.
 * Matches authentic IKKA brand architecture:
 * - Top header line: `01 / 04` slide counter + category on left, play/pause & prev/next chevrons on right.
 * - Center interactive 3D table turntable featuring upright project cards.
 * - Bottom hierarchy: Large title + Live site link, uppercase category tags, highlight line,
 *   and bottom action row with "Explore case study →" on left and progress indicators on right.
 */
export function HeroFeaturedCarousel({
  className = "",
  autoplayDefault = false,
}: HeroFeaturedCarouselProps) {
  const [active, setActive] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoplayDefault);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const total = heroFeaturedSlides.length;

  // Handle prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + total) % total);
  };

  // Autoplay timer
  useEffect(() => {
    if (!isPlaying || reducedMotion) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPlaying, reducedMotion, total]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === " ") {
      e.preventDefault();
      setIsPlaying((prev) => !prev);
    }
  };

  // Touch swipe support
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

  const current = heroFeaturedSlides[active]!;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured ekka Projects Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full max-w-[560px] mx-auto flex flex-col gap-4 sm:gap-6 outline-none focus-visible:ring-1 focus-visible:ring-[var(--ikka-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent ${className}`}
    >
      {/* ── 1. Top Header Line: Slide Counter + Category (Left) and Nav Controls (Right) ── */}
      <div className="flex items-center justify-between px-1 select-none">
        <div className="flex items-center gap-6 sm:gap-8">
          <span className="font-mono tabular-nums text-sm sm:text-base font-bold tracking-widest text-[var(--ikka-ink)]">
            0{active + 1} / 0{total}
          </span>
          <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--ikka-accent)]">
            {current.category}
          </span>
        </div>

        {/* Top-Right Playback & Navigation Controls: Play/Pause, Prev, Next */}
        <div className="flex items-center gap-4 sm:gap-5 text-[var(--ikka-muted)]">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause automatic carousel" : "Play automatic carousel"}
            title={isPlaying ? "Pause autoplay" : "Play autoplay"}
            className="p-1 hover:text-[var(--ikka-ink)] transition-colors focus:outline-none focus-visible:text-[var(--ikka-accent)] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2]" />
            ) : (
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2]" />
            )}
          </button>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured project"
            title="Previous project"
            className="p-1 hover:text-[var(--ikka-ink)] transition-colors focus:outline-none focus-visible:text-[var(--ikka-accent)] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured project"
            title="Next project"
            className="p-1 hover:text-[var(--ikka-ink)] transition-colors focus:outline-none focus-visible:text-[var(--ikka-accent)] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
          </button>
        </div>
      </div>

      {/* ── 2. Center Project Artwork: Interactive 3D Card / Table Scene ── */}
      <div className="relative w-full overflow-visible flex items-center justify-center">
        <div
          role="button"
          tabIndex={0}
          onClick={handleNext}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleNext();
            }
          }}
          aria-label="Click to switch featured project card"
          title="Click card to view next project"
          className="w-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.015] active:scale-[0.99] select-none"
        >
          <MinimalTableScene activeSlideIndex={active} isReducedMotion={reducedMotion} />
        </div>
      </div>

      {/* ── 3. Bottom Project Hierarchy: Title, Live Link, Tags, Highlights & Progress ── */}
      <div
        role="group"
        aria-label={`Featured Project: ${current.name}`}
        className="flex flex-col gap-2.5 px-1"
      >
        {/* Row 1: Project Title & Live Site Link */}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ikka-ink)] leading-snug">
            {current.name}
          </h3>
          {current.externalUrl && (
            <a
              href={current.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live website for ${current.name}`}
              className="text-xs sm:text-sm font-mono text-[var(--ikka-muted)] hover:text-[var(--ikka-accent)] flex items-center gap-1 shrink-0 transition-colors"
            >
              <span>Live site</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          )}
        </div>

        {/* Row 2: Category Tags in Terracotta Accent */}
        <p className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[var(--ikka-accent)]">
          {current.descriptor}
        </p>

        {/* Row 3: Deliverables & Metrics Highlight */}
        <p className="text-xs sm:text-sm text-[var(--ikka-muted)] leading-relaxed">
          {current.highlight}
        </p>

        {/* Row 4: Action Link (Left) & Pagination Indicator Dots (Right) */}
        <div className="pt-2 flex items-center justify-between">
          <Link
            to={current.link}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--ikka-accent)] hover:underline group"
          >
            <span>Explore case study</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Pagination Indicators matching brand design */}
          <div
            role="tablist"
            aria-label="Slide navigation"
            className="flex items-center gap-2 select-none"
          >
            {heroFeaturedSlides.map((slide, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Jump to slide ${idx + 1}: ${slide.name}`}
                  onClick={() => setActive(idx)}
                  className={`h-1.5 transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ikka-accent)] ${
                    isCurrent
                      ? "w-8 bg-[var(--ikka-accent)]"
                      : "w-1.5 bg-[var(--ikka-line)] hover:bg-[var(--ikka-muted)] cursor-pointer"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
