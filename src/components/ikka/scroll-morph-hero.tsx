import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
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

const TOTAL_CARDS = 20;
const CARD_WIDTH = 76;
const CARD_HEIGHT = 108;

interface FlipCardProps {
  card: DeckCard;
  index: number;
  x: number;
  y: number;
  rot: number;
  scale: number;
  opacity: number;
  zIndex: number;
  isMobile: boolean;
  reducedMotion: boolean;
  introDone: boolean;
}

function FlipCard({
  card,
  index,
  x,
  y,
  rot,
  scale,
  opacity,
  zIndex,
  isMobile,
  reducedMotion,
  introDone,
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageError, setImageError] = useState(false);

  const cardWidth = isMobile ? 54 : CARD_WIDTH;
  const cardHeight = isMobile ? 76 : CARD_HEIGHT;

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none"
      style={{
        width: cardWidth,
        height: cardHeight,
        zIndex,
        perspective: 1000,
      }}
      animate={{
        x,
        y,
        rotate: reducedMotion ? 0 : rot,
        scale,
        opacity,
      }}
      transition={
        introDone
          ? {
              duration: 0.15,
              ease: "linear",
            }
          : {
              type: "spring",
              stiffness: 55,
              damping: 16,
              delay: reducedMotion ? 0 : index * 0.025,
            }
      }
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
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* ── FRONT FACE ── */}
        <div
          className="absolute inset-0 w-full h-full rounded-xl overflow-hidden shadow-md border border-[var(--ikka-line)] bg-[var(--ikka-surface)] flex flex-col items-center justify-center p-1"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {imageError ? (
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-[var(--ikka-surface)] to-[var(--ikka-page)] flex flex-col items-center justify-center p-1.5 text-center border border-[var(--ikka-line)]">
              <Spade className="w-5 h-5 text-[var(--ikka-accent)] mb-1" />
              <span className="text-[9px] font-semibold text-[var(--ikka-ink)] line-clamp-1">
                {card.title}
              </span>
            </div>
          ) : (
            <div className="w-full h-full rounded-lg overflow-hidden relative bg-[var(--ikka-page)] flex items-center justify-center">
              <img
                src={card.image}
                alt={card.title}
                onError={() => setImageError(true)}
                className={`w-full h-full ${
                  card.isEmblem ? "object-contain p-2" : "object-cover"
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-30" />
            </div>
          )}
        </div>

        {/* ── BACK FACE (3D Flip) ── */}
        <div
          className="absolute inset-0 w-full h-full rounded-xl p-2.5 flex flex-col justify-between bg-[var(--ikka-surface)] border border-[var(--ikka-line-strong)] text-[var(--ikka-ink)] shadow-xl"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] tracking-wider text-[var(--ikka-accent)] font-semibold uppercase">
              {card.category}
            </span>
            <Spade className="w-3 h-3 text-[var(--ikka-muted)]" />
          </div>

          <div className="my-auto text-left">
            <h4
              className="text-[10px] font-semibold text-[var(--ikka-ink)] line-clamp-1 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {card.title}
            </h4>
          </div>

          <Link
            to="/work/$slug"
            params={{ slug: card.slug }}
            className="inline-flex items-center gap-0.5 text-[8px] font-medium text-[var(--ikka-ink)] hover:text-[var(--ikka-accent)] transition-colors pt-1 border-t border-[var(--ikka-line)] group"
          >
            <span>View</span>
            <ArrowUpRight className="w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

export interface ScrollMorphHeroProps {
  targetRef?: React.RefObject<HTMLElement | null>;
}

export function ScrollMorphHero({ targetRef }: ScrollMorphHeroProps) {
  const [containerSize, setContainerSize] = useState({ width: 1200, height: 800 });
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDealt, setIsDealt] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [scrollYProgressVal, setScrollYProgressVal] = useState(0);
  const [mouseX, setMouseX] = useState(0);

  const fallbackRef = useRef<HTMLDivElement>(null);
  const scrollTarget = targetRef || fallbackRef;

  const { scrollYProgress } = useScroll({
    target: scrollTarget as React.RefObject<HTMLElement>,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollYProgressVal(latest);
  });

  // Responsive & container size tracking
  useEffect(() => {
    const updateSize = () => {
      if (typeof window !== "undefined") {
        setContainerSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
        setIsMobile(window.innerWidth < 768);
        setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Crisp Intro Deal Sequence:
  // Starts stacked tightly at center (x: 0, y: 0, scale: 0.4, opacity: 0) for 120ms,
  // then spring-deals directly into the wide circle ring.
  useEffect(() => {
    const dealTimer = setTimeout(() => {
      setIsDealt(true);
    }, 120);

    const doneTimer = setTimeout(() => {
      setIntroDone(true);
    }, 900);

    return () => {
      clearTimeout(dealTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  // Mouse horizontal parallax tracking on the fanned arc
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (fallbackRef.current) {
      const rect = fallbackRef.current.getBoundingClientRect();
      const norm = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      setMouseX(norm);
    }
  };

  // 1. Monumental Circle Ring Radius (Zero Text Overlap, scale = 1)
  const circleRadius = isMobile
    ? Math.min(containerSize.width * 0.41, 195)
    : Math.min(containerSize.width * 0.36, containerSize.height * 0.43, 460);
  const circleCenterOffsetY = isMobile ? 12 : 22;

  // 2. Exact Original Bottom-Arc Scale & Arch Geometry
  const baseRadius = Math.min(containerSize.width, containerSize.height * 1.5);
  const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1);
  const arcApexY = containerSize.height * (isMobile ? 0.08 : 0.05);
  const arcCenterY = arcApexY + arcRadius;
  const spreadAngle = isMobile ? 100 : 130;
  const startAngle = -90 - spreadAngle / 2;
  const step = spreadAngle / (TOTAL_CARDS - 1);
  const maxRotation = spreadAngle * 0.45;

  // Scroll sweep through 0.40 -> 1.0
  const sweepFactor = Math.min(1, Math.max(0, (scrollYProgressVal - 0.4) / 0.6));
  const scrollRotation = (sweepFactor - 0.5) * maxRotation;

  // Scroll Morphing:
  // 0.0 -> 0.45: morphs from circle ring (0) into fanned bottom arc (1)
  const morphValue = reducedMotion
    ? 1.0
    : Math.min(1, Math.max(0, scrollYProgressVal / 0.45));

  // Parallax active on fanned arc
  const parallaxValue = mouseX * (isMobile ? 24 : 50) * morphValue;

  // Headings & CTA Opacity bindings:
  // Headline in circle ring fades out from 0.0 -> 0.25
  const ringOpacity = Math.max(0, 1 - scrollYProgressVal / 0.25);
  const ringScale = 1 - scrollYProgressVal * 0.12;

  // Fanned-arc sub-hero fades in from 0.35 -> 0.55
  const subHeroOpacity = Math.min(1, Math.max(0, (scrollYProgressVal - 0.35) / 0.2));

  // Smooth scroll down trigger for the "Scroll to explore" cue
  const handleScrollCue = () => {
    if (typeof window !== "undefined") {
      window.scrollBy({ top: window.innerHeight * 1.1, behavior: "smooth" });
    }
  };

  return (
    <div
      ref={fallbackRef}
      onMouseMove={handleMouseMove}
      className="sticky top-0 w-full h-[100svh] flex items-center justify-center overflow-hidden bg-transparent select-none"
      style={{ perspective: 1200 }}
      role="region"
      aria-label="Interactive Card Deck Hero"
    >
      {/* ── 20-Card Morphing Stage ── */}
      <div className="absolute inset-0 pointer-events-auto">
        {DECK_CARDS.map((card, index) => {
          // A. Circle Ring geometry (scale: 1, distributed in 360 circle, offset downward by circleCenterOffsetY)
          const circleAngle = (2 * Math.PI * index) / TOTAL_CARDS - Math.PI / 2;
          const circleX = Math.cos(circleAngle) * circleRadius;
          const circleY = Math.sin(circleAngle) * circleRadius * 0.88 + circleCenterOffsetY;
          const circleRot = (circleAngle * 180) / Math.PI + 90;
          const circleScale = 1.0;

          // B. Fanned Bottom Arc geometry (1.95x scale on desktop, 1.45x on mobile)
          const currentAngle = startAngle + index * step + scrollRotation;
          const arcRad = (currentAngle * Math.PI) / 180;
          const arcX = Math.cos(arcRad) * arcRadius + parallaxValue;
          const arcY = Math.sin(arcRad) * arcRadius + arcCenterY;
          const arcRot = currentAngle + 90;
          const arcScale = isMobile ? 1.45 : 1.95;

          // Interpolation based on morphValue (Circle -> Arc)
          const targetX = circleX + (arcX - circleX) * morphValue;
          const targetY = circleY + (arcY - circleY) * morphValue;
          const targetRot = circleRot + (arcRot - circleRot) * morphValue;
          const targetScale = circleScale + (arcScale - circleScale) * morphValue;

          // Initial pre-deal state: stacked tightly at center
          const x = isDealt ? targetX : 0;
          const y = isDealt ? targetY : 0;
          const rot = isDealt ? targetRot : 0;
          const scale = isDealt ? targetScale : 0.4;
          const opacity = isDealt ? 1 : 0;

          const distFromApex = Math.abs(currentAngle - -90);
          const zIndex = Math.round(
            10 + (morphValue > 0.5 ? Math.max(1, 35 - Math.round(distFromApex * 0.3)) : index),
          );

          return (
            <FlipCard
              key={card.id}
              card={card}
              index={index}
              x={x}
              y={y}
              rot={rot}
              scale={scale}
              opacity={opacity}
              zIndex={zIndex}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              introDone={introDone}
            />
          );
        })}
      </div>

      {/* ── State 1: Wide Circle Ring Center Headline (max-w-[460px] md:max-w-[540px] px-4) ── */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20 pointer-events-none transition-transform duration-300 ease-out"
        style={{
          opacity: ringOpacity,
          transform: `translateY(${circleCenterOffsetY + scrollYProgressVal * -40}px) scale(${ringScale})`,
          pointerEvents: ringOpacity > 0.5 ? "auto" : "none",
        }}
      >
        <div className="max-w-[460px] md:max-w-[540px] px-4 flex flex-col items-center">
          <h1
            className="text-3xl sm:text-4xl md:text-[3.35rem] font-normal tracking-[-0.03em] leading-[1.05] text-[var(--ikka-ink)] overflow-wrap-break-word"
            style={{ fontFamily: "var(--font-display)" }}
          >
            We build platforms, brands, and content{" "}
            <span className="font-editorial text-[var(--ikka-accent)]">that convert.</span>
          </h1>

          <p className="text-sm md:text-base text-[var(--ikka-muted)] leading-relaxed mt-4 mb-6 max-w-md mx-auto">
            ekka partners directly with ambitious founders to engineer high-performance platforms, enduring identities, and growth engines.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
            <Button
              asChild
              size="lg"
              className="h-10 sm:h-11 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold px-6 text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200"
            >
              <a href="#selected-work">
                Explore our work <ArrowDown className="ml-1 w-3.5 h-3.5" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-10 sm:h-11 rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)]/80 hover:bg-[var(--ikka-surface)] text-[var(--ikka-ink)] font-semibold px-6 text-xs sm:text-sm hover:border-[var(--ikka-accent)] transition-all duration-200"
            >
              <Link to="/contact">
                Start a project <ArrowUpRight className="ml-1 w-3.5 h-3.5" />
              </Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={handleScrollCue}
            className="mt-5 pointer-events-auto inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] uppercase transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3 h-3 animate-bounce text-[var(--ikka-accent)]" />
          </button>
        </div>
      </div>

      {/* ── State 2: Fanned Arc Sub-Hero & Dual CTAs (Visible as morphValue -> 1) ── */}
      <div
        className="absolute inset-x-0 top-[16%] md:top-[18%] flex flex-col items-center justify-center text-center px-4 sm:px-6 z-20 transition-all duration-300 ease-out"
        style={{
          opacity: subHeroOpacity,
          transform: `translateY(${(1 - morphValue) * 20}px)`,
          pointerEvents: subHeroOpacity > 0.6 ? "auto" : "none",
        }}
      >
        <div className="text-xs sm:text-sm font-mono tracking-widest text-[var(--ikka-accent)] uppercase mb-2 font-medium">
          Shipped platforms &amp; standout brands.
        </div>

        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.03em] leading-[1.12] text-[var(--ikka-ink)] max-w-2xl overflow-wrap-break-word"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Partnering with ambitious founders to engineer high-performance platforms and enduring identities.
        </h2>

        <p className="max-w-xl mx-auto text-xs sm:text-sm text-[var(--ikka-muted)] leading-relaxed mt-3 mb-6">
          A technology, digital, and creative studio partnering with ambitious founders and legacy operators to craft exceptional digital experiences.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
          <Button
            asChild
            size="lg"
            className="h-11 sm:h-12 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold px-7 text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200"
          >
            <a href="#selected-work">
              Explore our work <ArrowDown className="ml-1 w-3.5 h-3.5" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 sm:h-12 rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)]/80 hover:bg-[var(--ikka-surface)] text-[var(--ikka-ink)] font-semibold px-7 text-xs sm:text-sm hover:border-[var(--ikka-accent)] transition-all duration-200"
          >
            <Link to="/contact">
              Start a project <ArrowUpRight className="ml-1 w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
