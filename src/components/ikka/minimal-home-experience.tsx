import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExpandingCarousel, defaultIKKASlides } from "./expanding-carousel";
import { type GridMotionItem } from "./grid-motion";
import { Spade } from "./site";
import { ScrollMorphHero } from "./scroll-morph-hero";
import {
  projectFactsNote,
} from "@/lib/ikka-data";

export const ikkaGridItems: GridMotionItem[] = [
  "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
  "Memora Vacations",
  "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  "Kings Coffee Co.",
  "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  "/projects/kings-coffee-co/IMG_8551.jpg",
  "/brand/png/3d/Ikka_3D_spade_copper.png",
  "Nayak Labs & Under25",
  "/brand/png/cards/Ikka_Card_Back.png",
  "/brand/png/3d/Ikka_3D_logo_copper.png",
  "Platforms · Brands · Content",
  "/brand/png/3d/Ikka_3D_spade_orange.png",
  "Ace of Build",
  "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
  "/brand/png/elements/Ikka_Card_Front.png",
  "King of Growth",
  "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  "/brand/png/3d/Ikka_3D_logo_orange.png",
  "Queen of Automation",
  "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  "/brand/png/elements/Ikka_Spade_Pattern.png",
  "Creative Direction",
];

export function MinimalHomeExperience() {
  const [isRevealed, setIsRevealed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const isSeen =
        window.sessionStorage.getItem("ikka-intro-seen") === "1" ||
        document.documentElement.dataset["ikkaIntroSeen"] === "true" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isSeen) {
        setIsRevealed(true);
      }
    } catch {
      setIsRevealed(true);
    }

    const handleReveal = () => setIsRevealed(true);
    const handleReplay = () => setIsRevealed(false);
    window.addEventListener("ikka:scene-reveal", handleReveal);
    window.addEventListener("ikka:replay-intro", handleReplay);
    return () => {
      window.removeEventListener("ikka:scene-reveal", handleReveal);
      window.removeEventListener("ikka:replay-intro", handleReplay);
    };
  }, []);

  return (
    <div className="relative w-full overflow-x-clip">
      {/* ── Accessible Skip to Content Link ── */}
      <a
        href="#page-overview"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--ikka-surface)] focus:text-[var(--ikka-ink)] focus:border focus:border-[var(--ikka-accent)] focus:rounded-full focus:shadow-xl"
      >
        Skip card table experience and jump to page overview
      </a>

      {/* ── 1. HERO SECTION: 210vh Scroll Track with Sticky Stage ── */}
      <section
        id="hero"
        ref={heroRef}
        aria-label="Studio Overview"
        className="relative w-full h-[210vh] overflow-visible"
      >
        {/* Ambient hero atmospheric illumination */}
        <div className="hero-glow pointer-events-none" aria-hidden="true" />

        <ScrollMorphHero targetRef={heroRef} />

        {/* Page Overview Anchor for accessibility */}
        <div id="page-overview" tabIndex={-1} className="outline-none sr-only" />
      </section>

      {/* ── 2. SELECTED-WORK SECTION: Obsidian Card-Matched Architectural Stage ── */}
      <div id="work" className="scroll-mt-28 pointer-events-none" aria-hidden="true" />
      <div id="featured-work" className="scroll-mt-28 pointer-events-none" aria-hidden="true" />
      <section
        id="selected-work"
        aria-label="Selected Work"
        className="relative z-20 mt-12 pt-10 md:pt-14 pb-24 sm:pb-32 scroll-mt-28 transition-colors duration-300"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 relative z-10">
          <div className="rounded-[32px] bg-[#141413] text-[#FAF8F5] border border-black/15 dark:border-white/12 shadow-[0_32px_90px_-20px_rgba(20,20,19,0.38)] p-6 sm:p-10 md:p-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="space-y-3 max-w-2xl">
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.025em] text-[#FAF8F5] overflow-wrap-break-word min-w-0"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Selected platforms, identities, and{" "}
                  <span className="font-editorial text-[1.08em] font-normal text-[#E06D35]">content</span>
                </h2>
                <p className="text-base sm:text-lg text-[#B8B2A8] leading-relaxed">
                  Platforms, digital flagships, and community content built for hospitality, travel, and
                  founder-led businesses.
                </p>
              </div>

              <Button
                asChild
                variant="ghost"
                className="self-start md:self-end text-sm font-semibold text-[#E06D35] hover:text-[#E06D35]/80 hover:bg-transparent p-0 group"
              >
                <Link to="/work">
                  <span>View all 4 case studies</span>
                  <ArrowRight className="ml-1.5 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" />
                </Link>
              </Button>
            </div>

            {/* ── Selected-Work Expanding Carousel ── */}
            <div className="w-full">
              <ExpandingCarousel slides={defaultIKKASlides} />
            </div>

            {/* Approved Data Caveat Note */}
            <p className="mt-8 text-xs text-[#B8B2A8]/80 text-center sm:text-left">
              * {projectFactsNote}
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. CONTACT CTA BANNER SECTION (#contact anchor) ── */}
      <section
        id="contact"
        aria-label="Start a project"
        className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto"
      >
        <div className="rounded-[2.25rem] border border-[var(--ikka-line)]/60 bg-[var(--ikka-surface)]/80 backdrop-blur-2xl p-8 sm:p-14 md:p-20 shadow-2xl flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[var(--ikka-accent)]/15 border border-[var(--ikka-accent)]/30 flex items-center justify-center text-[var(--ikka-accent)]">
            <Spade className="w-6 h-6 text-[var(--ikka-accent)]" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)] max-w-2xl overflow-wrap-break-word min-w-0">
            Ready to build your next flagship?
          </h2>

          <p className="text-base sm:text-lg text-[var(--ikka-muted)] max-w-xl leading-relaxed">
            Tell us what your business needs. We reply with initial thoughts, realistic scope, and
            transparent pricing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold px-8 h-12 sm:h-13 text-base shadow-lg hover:shadow-xl transition-colors duration-200 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] motion-reduce:transform-none"
            >
              <Link to="/contact">
                Let’s talk <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)] hover:bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink)] font-semibold px-8 h-12 sm:h-13 text-base transition-colors duration-200 motion-reduce:transform-none"
            >
              <Link to="/work">Explore all work</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
