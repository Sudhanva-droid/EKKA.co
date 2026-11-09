import { forwardRef } from "react";
import { Spade } from "./site";

/**
 * 2D Loading Animation: Tiny horizontal, rectangular pill beside the IKKA Ace emblem.
 * Small cards bearing the IKKA spade fall quickly from above into the pill, viewed from the side.
 * Compact, lightweight, 100% CSS-driven so it never blocks or stutters while
 * Three.js, textures, and geometry compile in the background.
 * Halts motion when `prefers-reduced-motion: reduce` is detected.
 */
export const CardDeckLoader = forwardRef<
  HTMLDivElement,
  {
    className?: string;
    isReducedMotion?: boolean;
    statusText?: string;
  }
>(function CardDeckLoader(
  { className = "", isReducedMotion = false, statusText = "Dealing the table" },
  ref,
) {
  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading card table experience"
      className={`card-deck-loader flex flex-col items-center justify-center gap-2 select-none pointer-events-none ${className}`}
    >
      {/* Upper Falling Cards Drop Zone */}
      <div className="relative w-24 h-14 flex items-center justify-center overflow-visible">
        {!isReducedMotion ? (
          <>
            {/* Card 1: Fast dropping side-view card with spade */}
            <div className="pill-falling-card pill-falling-card--1 absolute w-6 h-8 rounded-[4px] bg-[#fffdfa] border border-[#d5c5a8] shadow-sm flex flex-col items-center justify-between p-0.5 text-[#0c0805]">
              <span className="text-[6px] font-mono font-bold leading-none self-start text-[#b84c18]">
                A
              </span>
              <Spade className="w-2.5 h-2.5 text-[var(--ikka-accent)]" />
              <span className="text-[6px] font-mono font-bold leading-none self-end text-[#b84c18] rotate-180">
                A
              </span>
            </div>

            {/* Card 2: Second staggered dropping card */}
            <div className="pill-falling-card pill-falling-card--2 absolute w-6 h-8 rounded-[4px] bg-[#fffdfa] border border-[#d5c5a8] shadow-sm flex flex-col items-center justify-between p-0.5 text-[#0c0805]">
              <span className="text-[6px] font-mono font-bold leading-none self-start text-[#b84c18]">
                K
              </span>
              <Spade className="w-2.5 h-2.5 text-[var(--ikka-accent)]" />
              <span className="text-[6px] font-mono font-bold leading-none self-end text-[#b84c18] rotate-180">
                K
              </span>
            </div>

            {/* Card 3: Third staggered dropping card */}
            <div className="pill-falling-card pill-falling-card--3 absolute w-6 h-8 rounded-[4px] bg-[#fffdfa] border border-[#d5c5a8] shadow-sm flex flex-col items-center justify-between p-0.5 text-[#0c0805]">
              <span className="text-[6px] font-mono font-bold leading-none self-start text-[#b84c18]">
                Q
              </span>
              <Spade className="w-2.5 h-2.5 text-[var(--ikka-accent)]" />
              <span className="text-[6px] font-mono font-bold leading-none self-end text-[#b84c18] rotate-180">
                Q
              </span>
            </div>
          </>
        ) : (
          <div className="w-6 h-8 rounded-[4px] bg-[#fffdfa] border border-[#d5c5a8] shadow-sm flex items-center justify-center text-[#0c0805]">
            <Spade className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
          </div>
        )}

        {/* Tiny Horizontal Rectangular Pill Foundation */}
        <div className="absolute bottom-0 w-20 h-6 sm:w-22 sm:h-6.5 rounded-full border border-[#c4551b]/50 bg-[#22140a]/90 shadow-inner flex items-center justify-center">
          {/* Card collector slot */}
          <div className="w-12 h-1.5 rounded-full bg-[#0c0805]/90 border-t border-black/80" />
        </div>
      </div>

      {/* Accessible Subtitle Status Indicator */}
      <span className="text-[10px] font-mono font-semibold tracking-wider uppercase text-[var(--ikka-muted)]">
        {statusText}
      </span>
    </div>
  );
});
