import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import { Spade } from "./site";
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
    category: "Travel",
    descriptor: "Identity · Website · Digital marketing",
    highlight: "20 destination pages · 4 service lines · WhatsApp lead flow",
    image: memoraCover.url,
    imageAlt: "Preview of the Memora Vacations website",
    link: "/work/memora-vacations",
    externalUrl: "https://memoravacations.in",
  },
  {
    id: "dyu-art-cafe",
    name: "Dyu Art Cafe",
    category: "Hospitality",
    descriptor: "Café website · Koramangala",
    highlight: "Live menu with prices · Art gallery · Google rating & guest count",
    image: dyuCover.url,
    imageAlt: "Preview of the Dyu Art Cafe website",
    link: "/work/dyu-art-cafe",
    externalUrl: "https://dyu-art-cafe-landing.lovable.app",
  },
  {
    id: "cafe-here-now",
    name: "Cafe Here & Now",
    category: "Hospitality",
    descriptor: "Literary café · HSR Layout",
    highlight: "Café story and menu · On-site library · Visit details & directions",
    image: cafeCover.url,
    imageAlt: "Preview of the Cafe Here & Now website",
    link: "/work/cafe-here-and-now",
    externalUrl: "https://present-moment-cafe.lovable.app",
  },
  {
    id: "nayak-labs",
    name: "Nayak Labs & Under25",
    category: "Content",
    descriptor: "Social media · Reels · Community",
    highlight: "7.7M views on top reel · Steady publishing · 20K avg reel views",
    link: "/work",
    imageAlt: "Nayak Labs and Under25 social reels production",
  },
];

interface HeroFeaturedCarouselProps {
  className?: string;
  autoplayDefault?: boolean;
}

/**
 * Featured Story Carousel in the Hero.
 * Uses the authentic 3D card/table scene as its core interactive visual frame:
 * - Direct, synchronized controls (Previous / Next, slide counter "01 / 04", progress dots, play/pause).
 * - Changing slides updates the 3D card artwork, active project name, descriptor, and case-study link together.
 * - Controls are placed clearly around the visual frame at normal zoom without obscuring card artwork.
 * - Supports mouse, keyboard arrow keys, and touch swipe.
 */
export function HeroFeaturedCarousel({
  className = "",
  autoplayDefault = false,
}: HeroFeaturedCarouselProps) {
  const [active, setActive] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoplayDefault);
  const [isHovered, setIsHovered] = useState<boolean>(false);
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

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay handler (pause on hover and focus)
  useEffect(() => {
    if (!isPlaying || isHovered || reducedMotion) return;
    const interval = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(interval);
  }, [isPlaying, isHovered, reducedMotion, handleNext]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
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
      aria-label="Featured ekka Projects Carousel"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
      className={`relative w-full max-w-[560px] mx-auto flex flex-col gap-4 sm:gap-5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] focus-visible:ring-offset-8 focus-visible:ring-offset-transparent ${className}`}
    >
      {/* ── 1. Minimal Header Line: Slide Counter, Category, Controls ── */}
      <div className="flex items-center justify-between text-xs font-mono px-1">
        <div className="flex items-center gap-2 text-[var(--ikka-muted)]">
          <span className="font-bold tracking-widest text-[var(--ikka-ink)]">
            0{active + 1} / 0{total}
          </span>
          <span className="text-[var(--ikka-line)] font-light">·</span>
          <span className="uppercase tracking-wider font-semibold text-[var(--ikka-accent)]">
            {current.category}
          </span>
        </div>

        {/* Minimal Accessible Navigation Controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause project slideshow" : "Play project slideshow"}
            title={isPlaying ? "Pause slideshow" : "Play slideshow"}
            className="w-7 h-7 rounded-full text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured project"
            title="Previous project (Left arrow)"
            className="w-7 h-7 rounded-full text-[var(--ikka-muted)] hover:text-[var(--ikka-accent)] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured project"
            title="Next project (Right arrow)"
            className="w-7 h-7 rounded-full text-[var(--ikka-muted)] hover:text-[var(--ikka-accent)] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── 2. Project Artwork: 3D Card / Table Scene Sitting Cleanly on Grainient ── */}
      <div className="relative w-full overflow-visible flex items-center justify-center">
        <div className="w-full flex items-center justify-center">
          <MinimalTableScene activeSlideIndex={active} isReducedMotion={reducedMotion} />
        </div>
      </div>

      {/* ── 3. Minimal Project Hierarchy: Name, Descriptors, Case-Study Link & Selectors ── */}
      <div
        role="group"
        aria-roledescription="slide"
        aria-label={`Slide ${active + 1} of ${total}: ${current.name}`}
        className="flex flex-col gap-2 px-1"
      >
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ikka-ink)] leading-snug">
            {current.name}
          </h3>
          {current.externalUrl && (
            <a
              href={current.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live website for ${current.name}`}
              className="text-xs font-mono text-[var(--ikka-muted)] hover:text-[var(--ikka-accent)] flex items-center gap-1 shrink-0 transition-colors"
            >
              <span>Live site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--ikka-accent)]">
          {current.descriptor}
        </p>

        <p className="text-xs sm:text-sm text-[var(--ikka-muted)] leading-relaxed">
          {current.highlight}
        </p>

        <div className="pt-2 flex items-center justify-between">
          <Link
            to={current.link}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--ikka-accent)] hover:underline group"
          >
            <span>Explore case study</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Direct Slide Selector Dots */}
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Direct slide selectors"
          >
            {heroFeaturedSlides.map((slide, index) => {
              const isSelected = index === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Go to slide ${index + 1}: ${slide.name}`}
                  onClick={() => setActive(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] ${
                    isSelected
                      ? "w-6 bg-[var(--ikka-accent)]"
                      : "w-2 bg-[var(--ikka-line)] hover:bg-[var(--ikka-muted)]"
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
