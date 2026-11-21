import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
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
  // ── 1. Memora Vacations (Travel) ──
  {
    id: 1,
    title: "Memora Vacations",
    category: "TRAVEL",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Back.png",
    fallbackText: "Memora Vacations",
  },
  {
    id: 2,
    title: "Travel Platform",
    category: "TRAVEL",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Back.png",
    fallbackText: "Memora Vacations",
  },
  {
    id: 3,
    title: "Booking Engine",
    category: "TRAVEL",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 4,
    title: "Ace of Build",
    category: "FOUNDATION",
    slug: "memora-vacations",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },

  // ── 2. Under25 SVU (Content) ──
  {
    id: 5,
    title: "Under25 SVU",
    category: "CONTENT",
    slug: "under25-svu",
    image: "/brand/png/cards/Ikka_Card_Back.png",
    fallbackText: "Under25 SVU",
  },
  {
    id: 6,
    title: "Campus Engine",
    category: "CONTENT",
    slug: "under25-svu",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 7,
    title: "Student Network",
    category: "CONTENT",
    slug: "under25-svu",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 8,
    title: "King of Growth",
    category: "VELOCITY",
    slug: "under25-svu",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },

  // ── 3. Nayak Labs (Platforms) ──
  {
    id: 9,
    title: "Nayak Labs",
    category: "PLATFORMS",
    slug: "nayak-labs",
    image: "/brand/png/cards/Ikka_Card_Back.png",
    fallbackText: "Nayak Labs",
  },
  {
    id: 10,
    title: "Autonomous Workflows",
    category: "PLATFORMS",
    slug: "nayak-labs",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 11,
    title: "Intelligence Engine",
    category: "PLATFORMS",
    slug: "nayak-labs",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 12,
    title: "Queen of Automation",
    category: "INTELLIGENCE",
    slug: "nayak-labs",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },

  // ── 4. Kings Coffee Co. (Hospitality) ──
  {
    id: 13,
    title: "Arched Window Bar",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 14,
    title: "Main Dining Room",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 15,
    title: "Heritage Arches",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
  {
    id: 16,
    title: "Signature Pairings",
    category: "HOSPITALITY",
    slug: "kings-coffee-co",
    image: "/brand/png/cards/Ikka_Card_Back.png",
  },
];

const TOTAL_CARDS = 16;
const CARD_WIDTH = 144;
const CARD_HEIGHT = 204;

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
  morphValue: number;
  isDark: boolean;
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
  morphValue,
  isDark,
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  const cardWidth = isMobile ? 88 : CARD_WIDTH;
  const cardHeight = isMobile ? 124 : CARD_HEIGHT;

  const ringBase = isDark ? 0.46 : 0.78;
  const arcBase = isDark ? 0.90 : 0.95;
  const baseOpacity = ringBase + (arcBase - ringBase) * morphValue;
  const finalOpacity = opacity === 0 ? 0 : isHovered ? 1.0 : baseOpacity;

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
        scale: isHovered ? scale * 1.05 : scale,
        opacity: finalOpacity,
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
      onMouseEnter={() => {
        setIsHovered(true);
        if (!reducedMotion) setIsFlipped(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (!reducedMotion) setIsFlipped(false);
      }}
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
          className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-[0_14px_34px_-10px_rgba(20,20,19,0.22)] dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)] border border-black/15 dark:border-white/15 bg-[var(--ikka-surface)] flex flex-col items-center justify-center p-1.5"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {imageError ? (
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-[var(--ikka-surface)] to-[var(--ikka-page)] flex flex-col items-center justify-center p-2 text-center border border-[var(--ikka-line)]">
              <Spade className="w-5 h-5 text-[var(--ikka-accent)] mb-1.5" />
              <span className="text-xs font-semibold text-[var(--ikka-ink)] line-clamp-1">
                {card.title}
              </span>
            </div>
          ) : (
            <div className="w-full h-full rounded-xl overflow-hidden relative bg-[var(--ikka-page)] flex items-center justify-center">
              <img
                src={card.image || "/brand/png/cards/Ikka_Card_Back.png"}
                alt={card.title}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-25 pointer-events-none" />
            </div>
          )}
        </div>

        {/* ── BACK FACE (3D Flip) ── */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl p-3 flex flex-col justify-between bg-[var(--ikka-surface)] border border-black/15 dark:border-white/15 text-[var(--ikka-ink)] shadow-[0_14px_34px_-10px_rgba(20,20,19,0.22)] dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)]"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-[var(--ikka-accent)] font-semibold uppercase">
              {card.category}
            </span>
            <Spade className="w-3 h-3 text-[var(--ikka-muted)]" />
          </div>

          <div className="my-auto text-left">
            <h4
              className="text-xs sm:text-sm font-semibold text-[var(--ikka-ink)] line-clamp-2 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {card.title}
            </h4>
          </div>

          <Link
            to="/work/$slug"
            params={{ slug: card.slug }}
            className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-medium text-[var(--ikka-ink)] hover:text-[var(--ikka-accent)] transition-colors pt-1.5 border-t border-[var(--ikka-line)] group"
          >
            <span>View project</span>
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
  const [isDark, setIsDark] = useState(true);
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

  const exitFade = useTransform(scrollYProgress, [0.88, 1.0], [1, 0.15]);
  const exitDrop = useTransform(scrollYProgress, [0.88, 1.0], [0, 24]);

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

  // Theme tracking for light/dark contrast adjustments
  useEffect(() => {
    const checkTheme = () => {
      if (typeof document !== "undefined") {
        const isThemeDark =
          document.documentElement.classList.contains("dark") ||
          document.documentElement.dataset["ikkaTheme"] === "dark" ||
          document.documentElement.getAttribute("data-theme") === "dark";
        setIsDark(isThemeDark);
      }
    };
    checkTheme();

    const onThemeChange = (e: Event) => {
      const custom = e as CustomEvent<{ theme: "light" | "dark" }>;
      if (custom.detail?.theme) {
        setIsDark(custom.detail.theme === "dark");
      } else {
        checkTheme();
      }
    };
    window.addEventListener("ikka:theme-change", onThemeChange);

    const observer = new MutationObserver(() => checkTheme());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-ikka-theme", "data-theme"],
    });

    return () => {
      window.removeEventListener("ikka:theme-change", onThemeChange);
      observer.disconnect();
    };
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

  // 1. True Perfect Circle Radius (Equal X/Y, middle sweet spot framing center headline)
  const perfectCircleRadius = isMobile
    ? Math.min(containerSize.width * 0.43, 225)
    : Math.min(Math.max(containerSize.width * 0.39, 480), containerSize.height * 0.52, 600);

  // 2. Fanned Horizontal Bottom Arc Geometry (morphValue = 1)
  const baseRadius = Math.min(containerSize.width, containerSize.height * 1.5);
  const arcRadius = baseRadius * (isMobile ? 1.35 : 1.15);
  const arcApexY = containerSize.height * (isMobile ? 0.24 : 0.20);
  const arcCenterY = arcApexY + arcRadius;
  const spreadAngle = isMobile ? 100 : 128;
  const startAngle = -90 - spreadAngle / 2;
  const step = spreadAngle / (TOTAL_CARDS - 1);
  const maxRotation = spreadAngle * 0.45;

  // Scroll sweep through 0.35 -> 1.0
  const sweepFactor = Math.min(1, Math.max(0, (scrollYProgressVal - 0.35) / 0.65));
  const scrollRotation = (sweepFactor - 0.5) * maxRotation;

  // Scroll Morphing (0.0 -> 0.45: morphs from circle ring into fanned bottom arc)
  const morphValue = reducedMotion
    ? 1.0
    : Math.min(1, Math.max(0, scrollYProgressVal / 0.45));

  // Parallax active on fanned arc
  const parallaxValue = mouseX * (isMobile ? 20 : 45) * morphValue;

  // Center Headline Opacity: fades out cleanly as scroll begins (0.0 -> 0.28)
  const ringOpacity = Math.max(0, 1 - scrollYProgressVal / 0.28);
  const ringScale = 1 - scrollYProgressVal * 0.10;

  // Fanned-arc editorial block: fades in smoothly from morphValue 0.55 -> 0.85, stays 1 through scrollYProgress 0.90
  const fannedIn = Math.min(1, Math.max(0, (morphValue - 0.55) / 0.30));
  const fannedOut =
    scrollYProgressVal > 0.90 ? Math.max(0, 1 - (scrollYProgressVal - 0.90) / 0.10) : 1;
  const fannedArcOpacity = fannedIn * fannedOut;

  // Smooth scroll down trigger for the "Scroll to explore" cue
  const handleScrollCue = () => {
    if (typeof window !== "undefined") {
      const el = document.getElementById("selected-work");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      }
    }
  };

  return (
    <div
      ref={fallbackRef}
      onMouseMove={handleMouseMove}
      className="sticky top-0 w-full h-[100svh] flex items-center justify-center overflow-visible bg-transparent select-none"
      style={{ perspective: 1200 }}
      role="region"
      aria-label="Interactive Card Deck Hero"
    >
      {/* ── 16-Card Morphing Stage (Soft exit dissolve + overflow-visible) ── */}
      <motion.div
        className={`absolute inset-0 z-0 transition-opacity duration-300 ${
          morphValue > 0.6 ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{
          opacity: exitFade,
          y: exitDrop,
        }}
      >
        {DECK_CARDS.map((card, index) => {
          // A. True Perfect Circle geometry (Equal X/Y radius)
          const angle = (index / TOTAL_CARDS) * 360;
          const rad = (angle * Math.PI) / 180;
          const circleX = Math.cos(rad) * perfectCircleRadius;
          const circleY = Math.sin(rad) * perfectCircleRadius + 14;
          const circleRot = angle + 90;
          const circleScale = 1.0;

          // B. Fanned Horizontal Bottom Arc geometry (1.32x scale on desktop, 1.15x on mobile)
          const currentAngle = startAngle + index * step + scrollRotation;
          const arcRad = (currentAngle * Math.PI) / 180;
          const arcX = Math.cos(arcRad) * arcRadius + parallaxValue;
          const arcY = Math.sin(arcRad) * arcRadius + arcCenterY;
          const arcRot = currentAngle + 90;
          const arcScale = isMobile ? 1.15 : 1.32;

          // Shortest-path angle interpolation to prevent 360-degree rotation flips
          let diffRot = (arcRot - circleRot) % 360;
          if (diffRot > 180) diffRot -= 360;
          if (diffRot < -180) diffRot += 360;
          const targetRot = circleRot + diffRot * morphValue;

          // Interpolation based on morphValue (Circle -> Arc)
          const targetX = circleX + (arcX - circleX) * morphValue;
          const targetY = circleY + (arcY - circleY) * morphValue;
          const targetScale = circleScale + (arcScale - circleScale) * morphValue;

          // Initial pre-deal state: stacked tightly at center
          const x = isDealt ? targetX : 0;
          const y = isDealt ? targetY : 0;
          const rot = isDealt ? targetRot : 0;
          const scale = isDealt ? targetScale : 0.4;
          const opacity = isDealt ? 1 : 0;

          const distFromApex = Math.abs(currentAngle - -90);
          const zIndex = Math.round(
            10 + (morphValue > 0.5 ? Math.max(1, 30 - Math.round(distFromApex * 0.3)) : index),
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
              morphValue={morphValue}
              isDark={isDark}
            />
          );
        })}
      </motion.div>

      {/* ── Center Headline (max-w-[460px] md:max-w-[540px] px-4, z-20) ── */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20 pointer-events-none transition-transform duration-300 ease-out"
        style={{
          opacity: ringOpacity,
          transform: `translateY(${scrollYProgressVal * -40}px) scale(${ringScale})`,
          pointerEvents: ringOpacity > 0.5 ? "auto" : "none",
        }}
      >
        <div className="max-w-[460px] md:max-w-[540px] px-6 py-6 sm:py-8 rounded-3xl bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--ikka-page)_78%,transparent)_0%,transparent_68%)] flex flex-col items-center">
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

      {/* ── State 2: Fanned-Arc Editorial Block (Visible throughout 0.40 -> 0.90, z-20) ── */}
      <div
        className="absolute inset-x-0 top-[17%] md:top-[19%] flex flex-col items-center justify-center text-center px-4 sm:px-6 z-20 transition-all duration-200 ease-out"
        style={{
          opacity: fannedArcOpacity,
          transform: `translateY(${(1 - fannedIn) * 16}px)`,
          pointerEvents: fannedArcOpacity > 0.6 ? "auto" : "none",
        }}
      >
        <div className="text-xs sm:text-sm font-mono tracking-widest text-[var(--ikka-accent)] uppercase mb-2.5 font-medium">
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
            className="h-10 sm:h-11 rounded-full border-[var(--ikka-line-strong)] bg-[var(--ikka-surface)]/90 hover:bg-[var(--ikka-surface)] text-[var(--ikka-ink)] font-semibold px-6 text-xs sm:text-sm hover:border-[var(--ikka-accent)] shadow-sm hover:shadow-md transition-all duration-200"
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
