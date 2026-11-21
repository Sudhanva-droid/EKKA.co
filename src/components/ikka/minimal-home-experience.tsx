import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExpandingCarousel, defaultIKKASlides } from "./expanding-carousel";
import { type GridMotionItem } from "./grid-motion";
import { Spade } from "./site";
import {
  projectFactsNote,
} from "@/lib/ikka-data";
import memoraCover from "@/assets/projects/memora.webp.asset.json";
import dyuCover from "@/assets/projects/dyu-art-cafe.webp.asset.json";
import cafeCover from "@/assets/projects/cafe-here-now.webp.asset.json";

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
    <div className="relative w-full overflow-hidden">
      {/* ── Accessible Skip to Content Link ── */}
      <a
        href="#page-overview"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--ikka-surface)] focus:text-[var(--ikka-ink)] focus:border focus:border-[var(--ikka-accent)] focus:rounded-full focus:shadow-xl"
      >
        Skip card table experience and jump to page overview
      </a>

      {/* ── 1. HERO SECTION: Centered Editorial Hero with Peripheral Side Motion ── */}
      <section
        id="hero"
        aria-label="Studio Overview"
        className="relative w-full min-h-[100svh] flex items-center justify-center pt-24 sm:pt-28 md:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14 overflow-hidden"
      >
        {/* Ambient hero atmospheric illumination */}
        <div className="hero-glow pointer-events-none" aria-hidden="true" />

        {/* ── Floating Peripheral Side Elements (hidden lg:block pointer-events-none) ── */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-0">
          {/* 1. Top-Left: Ace of Build Playing Card */}
          <div
            className={`hero-float-card hero-float-card--1 top-32 left-8 xl:left-14 w-36 h-44 rounded-2xl transition-all duration-700 delay-100 ${
              isRevealed ? "opacity-100" : "opacity-0 scale-95"
            }`}
          >
            <img
              src="/brand/png/cards/Ikka_Card_Ace_of_Build.png"
              alt="Ace of Build card"
              className="w-full h-full object-cover"
            />
          </div>

          {/* 2. Bottom-Left: Memora Vacations Preview Card */}
          <div
            className={`hero-float-card hero-float-card--2 bottom-20 left-14 xl:left-24 w-48 h-32 rounded-2xl relative overflow-hidden transition-all duration-700 delay-200 ${
              isRevealed ? "opacity-100" : "opacity-0 scale-95"
            }`}
          >
            <img
              src={memoraCover.url}
              alt="Memora Vacations preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono tracking-wider text-white/90 uppercase font-medium">
              TRAVEL
            </div>
          </div>

          {/* 3. Top-Right: Kings Coffee Co. Preview Card */}
          <div
            className={`hero-float-card hero-float-card--3 top-36 right-8 xl:right-14 w-48 h-32 rounded-2xl relative overflow-hidden transition-all duration-700 delay-150 ${
              isRevealed ? "opacity-100" : "opacity-0 scale-95"
            }`}
          >
            <img
              src="/projects/kings-coffee-co/IMG_8551.jpg"
              alt="Kings Coffee Co. preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono tracking-wider text-white/90 uppercase font-medium">
              HOSPITALITY
            </div>
          </div>

          {/* 4. Bottom-Right: 3D Copper Spade Tile */}
          <div
            className={`hero-float-card hero-float-card--4 bottom-24 right-14 xl:right-24 w-36 h-36 rounded-2xl flex items-center justify-center p-3 transition-all duration-700 delay-300 ${
              isRevealed ? "opacity-100" : "opacity-0 scale-95"
            }`}
          >
            <img
              src="/brand/png/3d/Ikka_3D_spade_copper.png"
              alt="3D Copper Spade emblem"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* ── Center Anchor (max-w-3xl mx-auto text-center relative z-10) ── */}
        <div className="max-w-3xl mx-auto text-center relative z-10 flex flex-col items-center">
          {/* High-Contrast Main Headline with Editorial Serif Emphasis */}
          <h1
            className={`text-4xl sm:text-5xl md:text-[3.75rem] lg:text-[4.35rem] font-normal tracking-[-0.03em] leading-[1.06] text-[var(--ikka-ink)] overflow-wrap-break-word min-w-0 transition-all duration-700 delay-[70ms] ease-out ${
              isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            We build platforms, brands, and content{" "}
            <span className="font-editorial text-[var(--ikka-accent)]">
              that convert.
            </span>
          </h1>

          {/* Centered Subtitle */}
          <p
            className={`max-w-xl mx-auto text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed mt-6 mb-9 transition-all duration-700 delay-[140ms] ease-out ${
              isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            ekka partners directly with ambitious founders to engineer high-performance web
            platforms, viral reels, enduring brand identities, and growth campaigns.
          </p>

          {/* Centered CTA Row */}
          <div
            className={`flex flex-wrap items-center justify-center gap-3.5 transition-all duration-700 delay-[210ms] ease-out ${
              isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Button
              asChild
              size="lg"
              className="h-12 sm:h-13 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 disabled:opacity-50 disabled:pointer-events-none font-semibold px-8 text-base shadow-lg hover:shadow-xl transition-all duration-200 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] motion-reduce:transform-none"
            >
              <a href="#selected-work">
                Explore our work <ArrowDown className="ml-1 w-4 h-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 sm:h-13 rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)]/80 hover:bg-[var(--ikka-surface)] disabled:opacity-50 disabled:pointer-events-none text-[var(--ikka-ink)] font-semibold px-8 text-base hover:border-[var(--ikka-accent)] transition-all duration-200 motion-reduce:transform-none"
            >
              <Link to="/contact">
                Start a project <ArrowUpRight className="ml-1 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Page Overview Anchor for accessibility */}
        <div id="page-overview" tabIndex={-1} className="outline-none sr-only" />
      </section>

      {/* ── 2. SELECTED-WORK SECTION: Seamless Borderless Flow into Expanding Carousel ── */}
      <div id="featured-work" className="relative -top-24 pointer-events-none" aria-hidden="true" />
      <section
        id="selected-work"
        aria-label="Selected Work"
        className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 transition-colors duration-300 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="space-y-3 max-w-2xl">
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] overflow-wrap-break-word min-w-0"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Selected platforms, identities, and{" "}
                <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">content</span>
              </h2>
              <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
                Platforms, digital flagships, and community content built for hospitality, travel, and
                founder-led businesses.
              </p>
            </div>

            <Button
              asChild
              variant="ghost"
              className="self-start md:self-end text-sm font-semibold text-[var(--ikka-accent)] hover:text-[var(--ikka-accent)]/80 hover:bg-transparent p-0 group"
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
          <p className="mt-8 text-xs text-[var(--ikka-muted)] text-center sm:text-left">
            * {projectFactsNote}
          </p>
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
