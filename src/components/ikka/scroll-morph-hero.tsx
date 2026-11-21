import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spade } from "./site";

export interface DeckCard {
  id: number;
  title: string;
  category: string;
  slug: string;
  image: string;
  fallbackText?: string;
  isEmblem?: boolean;
}

export const DECK_CARDS: DeckCard[] = [
  {
    id: 1,
    title: "Kings Coffee Co.",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/IMG_8551.jpg",
  },
  {
    id: 2,
    title: "Memora Vacations",
    category: "TRAVEL",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
    fallbackText: "Memora Vacations",
  },
  {
    id: 3,
    title: "Main Dining Room",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/IMG_8550.jpg",
  },
  {
    id: 4,
    title: "Under25 SVU",
    category: "CONTENT",
    slug: "under25-svu",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    fallbackText: "Under25 SVU",
  },
  {
    id: 5,
    title: "Nayak Labs",
    category: "PLATFORMS",
    slug: "nayak-labs",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    fallbackText: "Nayak Labs",
  },
  {
    id: 6,
    title: "Heritage Arches",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/IMG_8552(1).jpg",
  },
  {
    id: 7,
    title: "Signature Pairings",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/drinks_paired.jpg",
  },
  {
    id: 8,
    title: "Ace of Build",
    category: "FOUNDATION",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
    isEmblem: true,
  },
  {
    id: 9,
    title: "3D Spade Emblem",
    category: "STUDIO",
    slug: "kings-coffee-co",
    image: "/brand/png/3d/Ikka_3D_spade_copper.png",
    isEmblem: true,
  },
  {
    id: 10,
    title: "King of Growth",
    category: "VELOCITY",
    slug: "under25-svu",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    isEmblem: true,
  },
  {
    id: 11,
    title: "Queen of Automation",
    category: "INTELLIGENCE",
    slug: "nayak-labs",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    isEmblem: true,
  },
  {
    id: 12,
    title: "Arched Window Bar",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/IMG_8551.jpg",
  },
  {
    id: 13,
    title: "Travel Platform",
    category: "TRAVEL",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Back.png",
    fallbackText: "Memora Vacations",
  },
  {
    id: 14,
    title: "Campus Engine",
    category: "CONTENT",
    slug: "under25-svu",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  },
  {
    id: 15,
    title: "Autonomous Workflows",
    category: "PLATFORMS",
    slug: "nayak-labs",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  },
  {
    id: 16,
    title: "Timber Craft",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/IMG_8550.jpg",
  },
  {
    id: 17,
    title: "Artisan Brews",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/drinks_paired.jpg",
  },
  {
    id: 18,
    title: "Kannada Heritage",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/projects/kings-coffee-co/IMG_8552(1).jpg",
  },
  {
    id: 19,
    title: "Copper Identity",
    category: "STUDIO",
    slug: "kings-coffee-co",
    image: "/brand/png/3d/Ikka_3D_spade_copper.png",
    isEmblem: true,
  },
  {
    id: 20,
    title: "Signature Deck",
    category: "STUDIO",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Back.png",
    isEmblem: true,
  },
];

const MAX_SCROLL = 2400;

interface CardTransform {
  x: number;
  y: number;
  rot: number;
  scale: number;
  zIndex: number;
}

function computeTransform(
  i: number,
  total: number,
  morph: number,
  isMobile: boolean,
): CardTransform {
  // Deterministic seed calculations (no Math.random() for SSR safety)
  const seedX = Math.sin((i + 1) * 1.8) * (isMobile ? 120 : 360);
  const seedY = Math.cos((i + 1) * 2.3) * (isMobile ? 100 : 220);
  const seedRot = ((i * 47) % 50) - 25;
  const seedScale = 0.85 + (i % 4) * 0.04;

  // Ring formation (around center display)
  const angle = (2 * Math.PI * i) / total - Math.PI / 2;
  const radius = isMobile ? 150 : 320;
  const circleX = Math.cos(angle) * radius;
  const circleY = Math.sin(angle) * radius * 0.72; // slight perspective tilt
  const circleRot = (angle * 180) / Math.PI + 90;
  const circleScale = 0.88;

  // Bottom fanned arc formation
  const norm = (i - (total - 1) / 2) / ((total - 1) / 2); // -1 to 1
  const arcWidth = isMobile ? 300 : 680;
  const arcX = norm * arcWidth;
  const arcY = (1 - Math.cos((norm * Math.PI) / 3)) * 70 + (isMobile ? 150 : 210);
  const arcRot = norm * 24;
  const arcScale = 1.0 - Math.abs(norm) * 0.12;

  let x: number, y: number, rot: number, scale: number;
  if (morph <= 0.4) {
    const t = morph / 0.4;
    x = seedX + (circleX - seedX) * t;
    y = seedY + (circleY - seedY) * t;
    rot = seedRot + (circleRot - seedRot) * t;
    scale = seedScale + (circleScale - seedScale) * t;
  } else {
    const t = (morph - 0.4) / 0.6;
    x = circleX + (arcX - circleX) * t;
    y = circleY + (arcY - circleY) * t;
    rot = circleRot + (arcRot - circleRot) * t;
    scale = circleScale + (arcScale - circleScale) * t;
  }

  return {
    x,
    y,
    rot,
    scale,
    zIndex: Math.round(10 + (morph > 0.6 ? 20 - Math.abs(norm * 10) : i)),
  };
}

interface FlipCardProps {
  card: DeckCard;
  transform: CardTransform;
  reducedMotion: boolean;
}

function FlipCard({ card, transform, reducedMotion }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none"
      style={{
        width: "clamp(120px, 14vw, 170px)",
        height: "clamp(168px, 19.6vw, 238px)",
        zIndex: transform.zIndex,
        perspective: 1000,
      }}
      animate={{
        x: transform.x,
        y: transform.y,
        rotate: reducedMotion ? 0 : transform.rot,
        scale: transform.scale,
      }}
      transition={{
        type: "spring",
        stiffness: 40,
        damping: 15,
      }}
      onMouseEnter={() => !reducedMotion && setIsFlipped(true)}
      onMouseLeave={() => !reducedMotion && setIsFlipped(false)}
      onClick={() => setIsFlipped((prev) => !prev)}
      role="article"
      aria-label={`${card.title} - ${card.category}`}
    >
      <motion.div
        className="w-full h-full relative"
        style={{
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateY: isFlipped ? 180 : 0,
        }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* ── FRONT FACE ── */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[var(--ikka-line)] bg-[var(--ikka-surface)] flex flex-col items-center justify-center p-2.5"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {imageError ? (
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-[var(--ikka-surface)] to-[var(--ikka-page)] flex flex-col items-center justify-center p-3 text-center border border-[var(--ikka-line)]">
              <Spade className="w-8 h-8 text-[var(--ikka-accent)] mb-2" />
              <span className="text-xs font-semibold text-[var(--ikka-ink)] line-clamp-1">
                {card.title}
              </span>
              <span className="text-[10px] font-mono text-[var(--ikka-muted)] tracking-wider mt-1 uppercase">
                {card.category}
              </span>
            </div>
          ) : (
            <div className="w-full h-full rounded-xl overflow-hidden relative bg-[var(--ikka-page)] flex items-center justify-center">
              <img
                src={card.image}
                alt={card.title}
                onError={() => setImageError(true)}
                className={`w-full h-full ${
                  card.isEmblem ? "object-contain p-3" : "object-cover"
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 hover:opacity-10 transition-opacity" />
              <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[9px] font-mono text-white/90 uppercase tracking-wider">
                {card.category}
              </div>
            </div>
          )}
        </div>

        {/* ── BACK FACE (3D Flip) ── */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl p-4 flex flex-col justify-between bg-[var(--ikka-surface)] border border-[var(--ikka-line-strong)] text-[var(--ikka-ink)] shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider text-[var(--ikka-accent)] font-semibold uppercase">
              {card.category}
            </span>
            <Spade className="w-3.5 h-3.5 text-[var(--ikka-muted)]" />
          </div>

          <div className="my-auto text-left">
            <h4
              className="text-sm font-semibold text-[var(--ikka-ink)] line-clamp-2 leading-snug"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {card.title}
            </h4>
            <p className="text-[11px] text-[var(--ikka-muted)] mt-1 line-clamp-2">
              Featured client engagement and digital craft.
            </p>
          </div>

          <Link
            to="/work/$slug"
            params={{ slug: card.slug }}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ikka-ink)] hover:text-[var(--ikka-accent)] transition-colors pt-2 border-t border-[var(--ikka-line)] group"
          >
            <span>View case</span>
            <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ScrollMorphHero() {
  const [virtualScroll, setVirtualScroll] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartYRef = useRef(0);

  // Responsive and motion preference checks
  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Smooth virtual scroll with seamless Lenis handoff
  const handleWheel = useCallback((e: React.WheelEvent) => {
    // Top handoff: if at top and user scrolls up, let page scroll up naturally
    if (virtualScroll <= 0 && e.deltaY < 0) {
      return;
    }
    // Bottom handoff: if at max and user scrolls down, let page scroll down to #selected-work
    if (virtualScroll >= MAX_SCROLL && e.deltaY > 0) {
      return;
    }

    // Within bounds: consume virtual scroll
    e.preventDefault();
    setVirtualScroll((prev) => {
      const next = prev + e.deltaY * 1.15;
      return Math.max(0, Math.min(MAX_SCROLL, next));
    });
  }, [virtualScroll]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (touch) {
      touchStartYRef.current = touch.clientY;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    const currentY = touch.clientY;
    const deltaY = touchStartYRef.current - currentY;

    if (virtualScroll <= 0 && deltaY < 0) return;
    if (virtualScroll >= MAX_SCROLL && deltaY > 0) return;

    e.preventDefault();
    touchStartYRef.current = currentY;
    setVirtualScroll((prev) => {
      const next = prev + deltaY * 1.6;
      return Math.max(0, Math.min(MAX_SCROLL, next));
    });
  };

  const morphValue = reducedMotion ? 1.0 : virtualScroll / MAX_SCROLL;
  const isRingState = morphValue < 0.55;
  const isArcState = morphValue > 0.45;

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      className="relative w-full min-h-[100svh] h-[100svh] flex items-center justify-center overflow-hidden bg-transparent select-none touch-none"
      style={{ perspective: 1200 }}
      role="region"
      aria-label="Interactive Card Deck Hero"
    >
      {/* ── 20-Card Morphing Stage ── */}
      <div className="absolute inset-0 pointer-events-auto">
        {DECK_CARDS.map((card, index) => {
          const transform = computeTransform(index, DECK_CARDS.length, morphValue, isMobile);
          return (
            <FlipCard
              key={card.id}
              card={card}
              transform={transform}
              reducedMotion={reducedMotion}
            />
          );
        })}
      </div>

      {/* ── State 1: Ring Display Headline & Mono Cue (Visible at morphValue < 0.55) ── */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 z-20 pointer-events-none transition-all duration-500 ease-out"
        style={{
          opacity: Math.max(0, 1 - morphValue * 2.2),
          transform: `translateY(${morphValue * -30}px) scale(${1 - morphValue * 0.1})`,
        }}
      >
        <h1
          className="text-4xl sm:text-5xl md:text-[3.75rem] lg:text-[4.35rem] font-normal tracking-[-0.03em] leading-[1.06] text-[var(--ikka-ink)] max-w-3xl overflow-wrap-break-word"
          style={{ fontFamily: "var(--font-display)" }}
        >
          We build platforms, brands, and content{" "}
          <span className="font-editorial text-[var(--ikka-accent)]">that convert.</span>
        </h1>

        <button
          type="button"
          onClick={() => setVirtualScroll(MAX_SCROLL)}
          className="mt-8 pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--ikka-surface)]/80 backdrop-blur-md border border-[var(--ikka-line)] text-xs font-mono tracking-widest text-[var(--ikka-ink)] uppercase shadow-sm hover:border-[var(--ikka-accent)] transition-all cursor-pointer"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[var(--ikka-accent)]" />
        </button>
      </div>

      {/* ── State 2: Fanned Arc Sub-Hero & Dual CTAs (Visible at morphValue > 0.45) ── */}
      <div
        className="absolute inset-x-0 top-[18%] sm:top-[22%] flex flex-col items-center justify-center text-center px-4 sm:px-6 z-20 transition-all duration-500 ease-out"
        style={{
          opacity: Math.max(0, Math.min(1, (morphValue - 0.45) / 0.35)),
          transform: `translateY(${(1 - morphValue) * 30}px)`,
          pointerEvents: morphValue > 0.7 ? "auto" : "none",
        }}
      >
        <div className="text-xs sm:text-sm font-mono tracking-widest text-[var(--ikka-accent)] uppercase mb-3 font-medium">
          Shipped platforms &amp; standout brands.
        </div>

        <h2
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-[-0.03em] leading-[1.12] text-[var(--ikka-ink)] max-w-2xl overflow-wrap-break-word"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Partnering with ambitious founders to engineer high-performance platforms and enduring identities.
        </h2>

        <p className="max-w-xl mx-auto text-sm sm:text-base text-[var(--ikka-muted)] leading-relaxed mt-4 mb-7">
          A technology, digital, and creative studio partnering with ambitious founders and legacy operators to craft exceptional digital experiences.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pointer-events-auto">
          <Button
            asChild
            size="lg"
            className="h-12 sm:h-13 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold px-8 text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <a href="#selected-work">
              Explore our work <ArrowDown className="ml-1 w-4 h-4" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 sm:h-13 rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)]/80 hover:bg-[var(--ikka-surface)] text-[var(--ikka-ink)] font-semibold px-8 text-sm sm:text-base hover:border-[var(--ikka-accent)] transition-all duration-200"
          >
            <Link to="/contact">
              Start a project <ArrowUpRight className="ml-1 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* ── Virtual Scroll Progress Rail ── */}
      <div
        className="absolute bottom-5 sm:bottom-8 inset-x-0 flex justify-center items-center gap-3 z-30 pointer-events-auto px-4"
        aria-hidden="true"
      >
        <button
          type="button"
          onClick={() => setVirtualScroll(0)}
          className={`text-[10px] font-mono uppercase tracking-wider transition-colors ${
            morphValue < 0.5 ? "text-[var(--ikka-accent)] font-semibold" : "text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)]"
          }`}
        >
          Formation
        </button>

        <div
          className="w-24 sm:w-36 h-1 rounded-full bg-[var(--ikka-line)] overflow-hidden cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const progress = Math.max(0, Math.min(1, clickX / rect.width));
            setVirtualScroll(progress * MAX_SCROLL);
          }}
        >
          <div
            className="h-full bg-[var(--ikka-accent)] transition-all duration-150 rounded-full"
            style={{ width: `${Math.round(morphValue * 100)}%` }}
          />
        </div>

        <button
          type="button"
          onClick={() => setVirtualScroll(MAX_SCROLL)}
          className={`text-[10px] font-mono uppercase tracking-wider transition-colors ${
            morphValue >= 0.5 ? "text-[var(--ikka-accent)] font-semibold" : "text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)]"
          }`}
        >
          Fanned Deck
        </button>
      </div>
    </div>
  );
}
