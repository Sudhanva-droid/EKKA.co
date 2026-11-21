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
  Image as ImageIcon,
} from "lucide-react";
import { Spade } from "./site";
import memoraCover from "@/assets/projects/memora.webp.asset.json";

export interface CarouselSlide {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  imageAlt?: string;
  link: string;
  stats?: string;
}

export const defaultIKKASlides: CarouselSlide[] = [
  {
    id: "memora-vacations",
    title: "Memora Vacations",
    category: "Identity · Website · Digital marketing",
    description:
      "A connected travel brand experience across 20 destination pages, Google presence, ads, and WhatsApp lead flow.",
    image: memoraCover.url,
    imageAlt: "Preview of the Memora Vacations website",
    link: "/work/memora-vacations",
    stats: "20 destination pages · 4 service lines",
  },
  {
    id: "under25-svu",
    title: "Under25 SVU",
    category: "Campus community · Viral social engine",
    description:
      "A campus creator community built through a steady stream of social media content, live events, and viral reels.",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    imageAlt: "Preview of Under25 SVU campus creator community",
    link: "/work/under25-svu",
    stats: "7.7M top reel views · 937+ followers",
  },
  {
    id: "nayak-labs",
    title: "Nayak Labs",
    category: "AI venture studio · Platform engineering",
    description:
      "AI-native venture studio building intelligent platforms, automated systems, and high-fidelity technical storytelling.",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    imageAlt: "Preview of Nayak Labs platform",
    link: "/work/nayak-labs",
    stats: "AI platform engineering · 6K views/reel",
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
  },
];

interface ExpandingCarouselProps {
  slides?: CarouselSlide[];
  className?: string;
  autoplayDefault?: boolean;
}

function ProjectPlaceholderCard({ slide, isOpen }: { slide: CarouselSlide; isOpen: boolean }) {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-[var(--ikka-surface)] to-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]">
      {/* Top watermark indicator */}
      <div className="flex items-center justify-between">
        {isOpen ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)] bg-[var(--ikka-surface)]/80 border border-[var(--ikka-line)] backdrop-blur-xs">
            <ImageIcon className="w-3 h-3 text-[var(--ikka-accent)]" />
            Case Study Visual
          </span>
        ) : (
          <div />
        )}
        <Spade className="w-5 h-5 text-[var(--ikka-muted)]/40" />
      </div>

      {/* Center Decorative Brand Composition */}
      <div className="my-auto flex flex-col items-center justify-center text-center select-none py-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] flex items-center justify-center shadow-inner">
          <Spade className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--ikka-accent)]" />
        </div>
      </div>

      {/* Subtle bottom accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--ikka-accent)]/40 via-transparent to-[var(--ikka-accent)]/40 opacity-40" />
    </div>
  );
}

/**
 * Accessible Expanding Carousel component.
 * Provides the same expanding panel physics as the Framer expanding-carousels component:
 * - One active panel expands (`flex-grow: 5.5`) while inactive panels collapse (`flex-grow: 1`).
 * - Opens on hover, click, or keyboard focus (`Enter` / `Space` / `ArrowLeft` / `ArrowRight`).
 * - Image smoothly transitions from muted grayscale to luminous color.
 * - Respects `prefers-reduced-motion` and provides touch-friendly mobile navigation.
 * - Optional slow autoplay with pause on hover/focus and explicit play/pause button.
 */
export function ExpandingCarousel({
  slides = defaultIKKASlides,
  className = "",
  autoplayDefault = false,
}: ExpandingCarouselProps) {
  const [active, setActive] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoplayDefault);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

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
          <div className="flex items-center gap-1 text-xs font-mono font-bold tracking-widest text-[var(--ikka-muted)]">
            <NumberFlow value={active + 1} format={{ minimumIntegerDigits: 2 }} />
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
        className="hidden md:flex flex-row gap-3 lg:gap-4 w-full h-[520px] lg:h-[560px] overflow-hidden rounded-3xl"
      >
        {slides.map((slide, i) => {
          const isOpen = active === i;
          return (
            <div
              key={slide.id}
              role="tab"
              tabIndex={0}
              aria-selected={isOpen}
              aria-label={`${slide.title} — ${slide.category}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              style={{
                flexGrow: isOpen ? 5.5 : 1,
                flexBasis: 0,
                transition: reducedMotion
                  ? "none"
                  : "flex-grow 0.55s cubic-bezier(0.25, 1, 0.5, 1)",
              }}
              className="relative h-full rounded-3xl overflow-hidden cursor-pointer select-none bg-[var(--ikka-surface)]/80 backdrop-blur-md border border-[var(--ikka-line)]/60 will-change-[flex-grow] group outline-none focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] shadow-sm hover:shadow-xl"
            >
              {/* Background Image or Editorial Fallback */}
              <ProjectPlaceholderCard slide={slide} isOpen={isOpen} />
              {slide.image && !failedImages[slide.id] && (
                <img
                  src={slide.image}
                  alt={slide.imageAlt || slide.title}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  onLoad={(e) => {
                    (e.currentTarget as HTMLElement).classList.remove("opacity-0");
                    (e.currentTarget as HTMLElement).classList.add("opacity-100");
                  }}
                  onError={() => handleImageError(slide.id)}
                  style={{
                    filter: isOpen
                      ? "grayscale(0%) brightness(1)"
                      : "grayscale(0%) brightness(0.92)",
                    transition: reducedMotion
                      ? "none"
                      : "filter 0.55s ease, opacity 0.5s ease",
                  }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-700 ease-out opacity-0"
                />
              )}

              {/* Gradient Backdrop Mask for Text Contrast */}
              <div
                className="absolute inset-x-0 bottom-0 h-72 pointer-events-none transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(to top, rgba(14, 9, 6, 0.95) 0%, rgba(14, 9, 6, 0.6) 45%, transparent 100%)",
                  opacity: isOpen ? 1 : 0.85,
                }}
              />

              {/* Collapsed Inactive Indicator: Crisp Vertical Title & Number Strip */}
              {!isOpen && (
                <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none transition-opacity duration-300">
                  <span className="text-[11px] font-mono font-bold text-[var(--ikka-accent)] bg-black/60 px-2 py-0.5 rounded-md self-start border border-white/10 shadow-xs">
                    0{i + 1}
                  </span>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-white/90 drop-shadow-sm rotate-[-90deg] origin-bottom-left translate-x-2 -translate-y-4 whitespace-nowrap">
                    {slide.title}
                  </span>
                </div>
              )}

              {/* Expanded Active Panel Content */}
              <div
                className={`absolute inset-x-0 bottom-0 p-6 lg:p-8 flex flex-col justify-end gap-3 pointer-events-none transition-[opacity,transform] duration-500 ${
                  isOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                {/* Category & Scope Tag */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider uppercase bg-[var(--ikka-surface)]/90 text-[var(--ikka-accent)] border border-[var(--ikka-line)] backdrop-blur-md">
                    {slide.category}
                  </span>
                  {slide.stats && (
                    <span className="text-xs text-[#ecdcc9]/80 font-medium hidden sm:inline">
                      {slide.stats}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-[#fbf5ed]">
                  {slide.title}
                </h3>

                {/* Description */}
                <p className="text-sm lg:text-base text-[#ecdcc9]/90 max-w-xl leading-relaxed">
                  {slide.description}
                </p>

                {/* Action Link Button */}
                <div className="pt-2 pointer-events-auto">
                  <Link
                    to={slide.link}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] text-sm font-semibold hover:bg-[var(--ikka-accent)]/90 transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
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

        {/* Active Mobile Card */}
        {slides.map((slide, i) => {
          const isOpen = active === i;
          return (
            <div
              key={slide.id}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={() => setActive(isOpen ? -1 : i)}
              className={`relative w-full rounded-3xl overflow-hidden bg-[var(--ikka-surface)]/80 backdrop-blur-md border border-[var(--ikka-line)]/60 transition-[border-color,box-shadow,opacity] duration-300 ${
                isOpen
                  ? "border-[var(--ikka-accent)] shadow-xl"
                  : "border-[var(--ikka-line)]/60 opacity-85"
              }`}
            >
              <div className="relative h-56 w-full overflow-hidden">
                <ProjectPlaceholderCard slide={slide} isOpen={true} />
                {slide.image && !failedImages[slide.id] && (
                  <img
                    src={slide.image}
                    alt={slide.imageAlt || slide.title}
                    loading="lazy"
                    decoding="async"
                    onLoad={(e) => {
                      (e.currentTarget as HTMLElement).classList.remove("opacity-0");
                      (e.currentTarget as HTMLElement).classList.add("opacity-100");
                    }}
                    onError={() => handleImageError(slide.id)}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500"
                  />
                )}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(14, 9, 6, 0.92) 0%, transparent 65%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ikka-accent)]">
                    {slide.category}
                  </span>
                  <h3 className="text-xl font-bold text-[#fbf5ed]">{slide.title}</h3>
                </div>
              </div>

              {/* Mobile Card Details (expanded when selected) */}
              {isOpen && (
                <div className="p-4 flex flex-col gap-3 bg-[var(--ikka-surface)] border-t border-[var(--ikka-line)]">
                  <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                    {slide.description}
                  </p>
                  {slide.stats && (
                    <span className="text-xs text-[var(--ikka-accent)] font-medium font-mono">
                      {slide.stats}
                    </span>
                  )}
                  <div className="pt-1">
                    <Link
                      to={slide.link}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ikka-accent)] hover:underline"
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
