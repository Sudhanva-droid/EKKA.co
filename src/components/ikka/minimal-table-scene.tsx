import { useEffect, useState, lazy, Suspense } from "react";

export interface MinimalTableSceneProps {
  className?: string;
  isReducedMotion?: boolean;
  activeSlideIndex?: number;
}

/**
 * Checks whether WebGL is truly available and functional in the current browser/device.
 */
function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

// Lazy dynamic import of heavy Three.js scene - zero Three.js code in critical path
const LazyWebGLScene = lazy(() => import("./lazy-webgl-table-scene"));

/**
 * Minimal atmospheric 3D round table scene with standing upright IKKA cards.
 * Performance Architecture:
 * - Immediately renders StaticTableFallback on initial paint / SSR (LCP is never blocked by WebGL).
 * - Dynamically imports Three.js WebGL scene after hydration / idle.
 * - Caps devicePixelRatio at 2.
 * - Seamlessly degrades to StaticTableFallback if WebGL is unavailable or during reduced motion.
 */
export function MinimalTableScene({
  className = "",
  isReducedMotion = false,
  activeSlideIndex = 0,
}: MinimalTableSceneProps) {
  const [readyForWebGL, setReadyForWebGL] = useState(false);

  useEffect(() => {
    // Only attempt WebGL load on client after initial paint and when WebGL is available
    if (typeof window === "undefined" || !isWebGLAvailable()) return;

    // Use requestIdleCallback or brief defer to ensure initial paint & LCP complete first
    if ("requestIdleCallback" in window) {
      const handle = (window as Window).requestIdleCallback(
        () => {
          setReadyForWebGL(true);
        },
        { timeout: 800 },
      );
      return () => (window as Window).cancelIdleCallback(handle);
    } else {
      const timer = setTimeout(() => {
        setReadyForWebGL(true);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!readyForWebGL) {
    return <StaticTableFallback className={className} activeSlideIndex={activeSlideIndex} />;
  }

  return (
    <Suspense
      fallback={<StaticTableFallback className={className} activeSlideIndex={activeSlideIndex} />}
    >
      <LazyWebGLScene
        className={className}
        isReducedMotion={isReducedMotion}
        activeSlideIndex={activeSlideIndex}
      />
    </Suspense>
  );
}

/**
 * Deliberate, high-fidelity SVG/CSS static fallback for initial paint, SSR, and when WebGL is disabled.
 * Renders the round table with two upright standing cards displaying authentic IKKA artwork.
 */
export function StaticTableFallback({
  className = "",
  activeSlideIndex = 0,
}: {
  className?: string;
  activeSlideIndex?: number;
}) {
  const fallbackCardImages = [
    "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
    "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    "/brand/png/cards/Ikka_Card_Back.png",
  ];
  const activeImage = fallbackCardImages[activeSlideIndex % fallbackCardImages.length];

  return (
    <div
      className={`relative w-full h-[290px] sm:h-[330px] md:h-[360px] flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative w-[88vw] max-w-[540px] aspect-[16/11] flex items-center justify-center">
        {/* Soft radial drop shadow */}
        <div className="absolute inset-x-4 bottom-2 h-20 rounded-[100%] bg-black/30 blur-2xl transform scale-y-60" />

        {/* Round table rim */}
        <div className="absolute inset-x-2 bottom-4 h-[72%] rounded-[100%] border-[8px] sm:border-[10px] border-[var(--ikka-line)] bg-[var(--ikka-felt)] shadow-2xl flex items-center justify-center overflow-hidden">
          {/* Inner felt surface */}
          <div className="w-[96%] h-[92%] rounded-[100%] border border-[var(--ikka-line)]/20 shadow-inner flex items-center justify-center relative">
            <div className="absolute inset-0 bg-radial from-white/[0.04] to-transparent rounded-[100%]" />
          </div>
        </div>

        {/* Standing Upright Cards Display */}
        <div className="relative z-10 flex items-center justify-center perspective-[1000px]">
          {/* Secondary Standing Card (Back right) */}
          <div className="w-28 h-40 sm:w-36 sm:h-50 rounded-[8px] overflow-hidden border border-[var(--ikka-line)] shadow-2xl flex items-center justify-center transform rotate-y-[-18deg] rotate-x-[-10deg] translate-x-6 -translate-y-3">
            <img
              src="/brand/png/cards/Ikka_Card_Back.png"
              alt="IKKA Card Pattern"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          {/* Hero Standing Card (Front left) */}
          <div className="w-28 h-40 sm:w-36 sm:h-50 -ml-10 rounded-[8px] overflow-hidden border border-[var(--ikka-line)] shadow-2xl flex items-center justify-center transform rotate-y-[12deg] rotate-x-[-12deg] -translate-x-4 translate-y-3 transition-all duration-300">
            <img
              src={activeImage}
              alt="IKKA Active Featured Project Card"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
