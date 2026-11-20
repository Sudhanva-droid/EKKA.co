import { useEffect, useRef, useState } from "react";
import { IKKA_SPADE_PATH } from "./brand-paths";

/**
 * GPU-Locked Elastic Ace Cursor
 * Features:
 * - Natural OS cursor tilt (-22deg) pointing up-left with exact apex hotspot alignment.
 * - (pointer: fine) media query guard: completely unmounts and skips rAF loop on touch devices.
 * - rAF loop exclusively mutates `transform: translate3d(...) rotate(...) scale(...)` with ZERO layout reads.
 * - Elastic trailing inertia with velocity-based squash & stretch and organic sway.
 * - Pure vector graphics with zero blurry drop-shadow glow.
 * - High-contrast theme adaptation between Light and Dark modes.
 */
export function AceCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const spadeRef = useRef<SVGSVGElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const [isTextInput, setIsTextInput] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const finePointerMedia = window.matchMedia("(pointer: fine)");
    if (!finePointerMedia.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMediaChange = (e: MediaQueryListEvent) => {
      setEnabled(e.matches);
      if (!e.matches) {
        document.documentElement.classList.remove("has-custom-cursor");
      } else {
        document.documentElement.classList.add("has-custom-cursor");
      }
    };
    finePointerMedia.addEventListener("change", onMediaChange);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Theme detection
    const getTheme = (): "light" | "dark" => {
      return document.documentElement.dataset["ikkaTheme"] === "light" ? "light" : "dark";
    };
    setTheme(getTheme());

    const handleThemeChange = (e: Event) => {
      const custom = e as CustomEvent<{ theme: "light" | "dark" }>;
      if (custom.detail?.theme) {
        setTheme(custom.detail.theme);
      } else {
        setTheme(getTheme());
      }
    };

    const observer = new MutationObserver(() => {
      setTheme(getTheme());
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-ikka-theme"],
    });

    window.addEventListener("ikka:theme-change", handleThemeChange);

    // Pure numerical physics state (NO layout reads in rAF)
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let prevTargetX = -100;
    let prevTargetY = -100;

    let currentStretch = 0;
    let currentSway = 0;
    let rafId = 0;

    const updatePhysics = () => {
      if (reducedMotion) {
        currentX = targetX;
        currentY = targetY;
        currentStretch = 0;
        currentSway = 0;
      } else {
        // 1. Elastic spring trailing interpolation
        const lerpFactor = 0.42;
        currentX += (targetX - currentX) * lerpFactor;
        currentY += (targetY - currentY) * lerpFactor;

        // 2. Velocity calculation
        const vx = targetX - prevTargetX;
        const vy = targetY - prevTargetY;
        prevTargetX = targetX;
        prevTargetY = targetY;

        const speed = Math.hypot(vx, vy);

        // 3. Elastic squash & stretch (elongates slightly with speed, then springs back)
        const targetStretch = Math.min(speed * 0.009, 0.28);
        currentStretch += (targetStretch - currentStretch) * 0.28;

        // 4. Flexible tilt sway (sways into horizontal curves and rebounds to -22deg)
        const targetSway = Math.max(-12, Math.min(12, vx * 0.28));
        currentSway += (targetSway - currentSway) * 0.22;
      }

      // Hotspot positioning: GPU-locked translate3d exclusively
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      // Elastic deformation transform on the spade itself via GPU translate3d, rotate, and scale
      if (spadeRef.current) {
        const baseAngle = -22;
        const totalAngle = baseAngle + currentSway;
        const stretchY = 1 + currentStretch;
        const stretchX = 1 - currentStretch * 0.45;

        spadeRef.current.style.transform = `translate3d(-11px, 0px, 0) rotate(${totalAngle}deg) scale(${stretchX}, ${stretchY})`;
      }

      rafId = requestAnimationFrame(updatePhysics);
    };

    rafId = requestAnimationFrame(updatePhysics);

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (currentX === -100) {
        currentX = targetX;
        currentY = targetY;
        prevTargetX = targetX;
        prevTargetY = targetY;
      }
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsPressing(true);
    const handleMouseUp = () => setIsPressing(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, [tabindex="0"], label, .cursor-pointer, [data-interactive]',
      );
      setIsHovering(!!interactive);

      const isText = target.closest('input, textarea, [contenteditable="true"]');
      setIsTextInput(!!isText);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
      setIsPressing(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-custom-cursor");
      finePointerMedia.removeEventListener("change", onMediaChange);
      observer.disconnect();
      window.removeEventListener("ikka:theme-change", handleThemeChange);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  if (!enabled) return null;

  const isDark = theme === "dark";

  return (
    <div
      className={`ace-cursor-root pointer-events-none fixed inset-0 z-[999999] overflow-hidden transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {/* Elastic Ace Spade Pointer (Natural Tilt, Elastic Stretch & Sway, Zero Glow) */}
      <div
        ref={cursorRef}
        className={`ace-cursor__pointer will-change-transform absolute left-0 top-0 pointer-events-none transition-opacity duration-150 ${
          isTextInput ? "opacity-25" : "opacity-100"
        }`}
      >
        <div
          className={`ace-cursor__tilt-wrapper will-change-transform transition-transform duration-200 ease-out ${
            isPressing ? "scale-95" : isHovering ? "scale-115" : "scale-100"
          }`}
          style={{
            transformOrigin: "0 0", // Scales outward from apex so the hotspot tip never shifts!
          }}
        >
          <svg
            ref={spadeRef}
            viewBox="0 0 247 285"
            className={`ace-cursor__svg will-change-transform w-[22px] h-[25.4px] ${
              isDark ? "ace-cursor--dark" : "ace-cursor--light"
            }`}
            style={{
              transformOrigin: "11px 0px", // Rotates and stretches around the apex
              transform: "translate3d(-11px, 0px, 0) rotate(-22deg)",
            }}
            fill="currentColor"
            fillRule="evenodd"
          >
            {/* Crisp highlight outline ensuring contrast without fuzzy glow */}
            <path
              d={IKKA_SPADE_PATH}
              stroke="#ffffff"
              strokeWidth={isDark ? "7" : "8"}
              strokeLinejoin="round"
              className={isDark ? "opacity-85" : "opacity-95"}
            />
            {/* Main Ace spade silhouette */}
            <path d={IKKA_SPADE_PATH} />
          </svg>
        </div>
      </div>
    </div>
  );
}
