import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Layers,
  Megaphone,
  Palette,
  Search,
  Sparkles,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroFeaturedCarousel } from "./hero-featured-carousel";
import { ExpandingCarousel, defaultIKKASlides } from "./expanding-carousel";
import { FaqAccordion, defaultIKKAFaqs } from "./faq-accordion";
import { type GridMotionItem } from "./grid-motion";
import { Spade, IkkaLogo } from "./site";
import {
  services,
  processSteps,
  projectFactsNote,
} from "@/lib/ikka-data";
import memoraCover from "@/assets/projects/memora.webp.asset.json";
import dyuCover from "@/assets/projects/dyu-art-cafe.webp.asset.json";
import cafeCover from "@/assets/projects/cafe-here-now.webp.asset.json";

export const ikkaGridItems: GridMotionItem[] = [
  "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
  "Memora Vacations",
  "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  "Dyu Art Cafe",
  "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  "Cafe Here & Now",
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
  const [, setCurrentTheme] = useState<"light" | "dark">("dark");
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

  useEffect(() => {
    const updateThemeColors = () => {
      if (typeof window === "undefined") return;
      const isDark =
        document.documentElement.dataset["ikkaTheme"] === "dark" ||
        document.documentElement.classList.contains("dark");
      setCurrentTheme(isDark ? "dark" : "light");
    };

    updateThemeColors();
    window.addEventListener("ikka:theme-change", updateThemeColors);
    const observer = new MutationObserver(updateThemeColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-ikka-theme"],
    });

    return () => {
      window.removeEventListener("ikka:theme-change", updateThemeColors);
      observer.disconnect();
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

      {/* ── 1. HERO SECTION: Grainient is the Hero with Integrated ekka Watermark ── */}
      <section
        id="hero"
        aria-label="Studio Overview"
        className="relative w-full min-h-[100svh] flex items-center justify-center pt-24 sm:pt-28 md:pt-28 pb-12 sm:pb-16 overflow-hidden"
      >
        {/* Ambient hero atmospheric illumination */}
        <div className="hero-glow pointer-events-none" aria-hidden="true" />

        {/* Hero Grid Container: Typography + Infused Badge on Left, Featured Showcase on Right */}
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center relative z-10">
          {/* ── Studio Hero Typography (Left 7 Cols) ── */}
          <div className="lg:col-span-7 xl:col-span-7 z-10 flex flex-col items-start justify-center relative">
            {/* Linked Announcement with ekka Brand Motto (Gate 54 Compliant) */}
            <Link
              to="/contact"
              className={`hero-infused-badge mb-5 sm:mb-6 group transition-all duration-700 ease-out ${
                isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Spade className="w-3.5 h-3.5 text-[var(--ikka-accent)] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[var(--ikka-ink)]">
                Your Ace in Business
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ikka-accent)] opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
            </Link>

            {/* High-Contrast Main Headline with Editorial Serif Emphasis */}
            <h1
              className={`text-3xl sm:text-4xl md:text-[2.85rem] lg:text-[3.25rem] xl:text-[3.65rem] font-normal tracking-[-0.025em] text-[var(--ikka-ink)] leading-[1.08] max-w-3xl overflow-wrap-break-word min-w-0 transition-all duration-700 delay-[70ms] ease-out ${
                isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              We build platforms, brands, and content{" "}
              <span className="font-editorial text-[1.08em] text-[var(--ikka-accent)] font-normal whitespace-nowrap ml-1">
                that convert.
              </span>
            </h1>

            {/* Supporting Statement */}
            <p
              className={`text-base sm:text-lg md:text-[1.15rem] text-[var(--ikka-muted)] leading-relaxed max-w-[34rem] sm:max-w-[38rem] mt-5 sm:mt-6 mb-8 sm:mb-9 transition-all duration-700 delay-[140ms] ease-out ${
                isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              ekka partners directly with ambitious founders to engineer high-performance web
              platforms, viral reels, enduring brand identities, and growth campaigns.
            </p>

            {/* Prominent Actions with Explicit Transitions */}
            <div
              className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-[210ms] ease-out ${
                isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Button
                asChild
                size="lg"
                className="h-12 sm:h-13 rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 disabled:opacity-50 disabled:pointer-events-none font-semibold px-8 text-base shadow-lg hover:shadow-xl transition-colors duration-200 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] motion-reduce:transform-none"
              >
                <a href="#selected-work">
                  Explore our work <ArrowDown className="ml-1 w-4 h-4" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 sm:h-13 rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)]/80 hover:bg-[var(--ikka-surface)] disabled:opacity-50 disabled:pointer-events-none text-[var(--ikka-ink)] font-semibold px-8 text-base hover:border-[var(--ikka-accent)] transition-colors duration-200 motion-reduce:transform-none"
              >
                <Link to="/contact">
                  Start a project <ArrowUpRight className="ml-1 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* ── Right 5 Cols: Hero Featured Carousel Integrated with Machined Specular Shell ── */}
          <div className="lg:col-span-5 xl:col-span-5 relative flex flex-col items-center justify-center z-10 w-full overflow-visible">
            <div
              className={`hero-carousel-shell relative w-full max-w-[540px] rounded-[32px] p-5 sm:p-7 backdrop-blur-xl transition-all duration-700 delay-[160ms] ease-out ${
                isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <HeroFeaturedCarousel className="w-full" />
            </div>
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
                <span>View all 5 case studies</span>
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

      {/* ── 3. SERVICES SECTION: Six Core Disciplines with Seamless Open Rhythm ── */}
      <section
        id="services"
        aria-label="Services and Core Disciplines"
        className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 transition-colors duration-300"
      >
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-3 max-w-2xl">
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] overflow-wrap-break-word min-w-0"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Six core disciplines.{" "}
                <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">One senior team.</span>
              </h2>
              <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
                Direct partnership without middle layers or account managers. We execute technical builds
                and creative campaigns under one unified roof.
              </p>
            </div>

            <Button
              asChild
              variant="outline"
              className="self-start md:self-end rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)] hover:border-[var(--ikka-accent)] text-sm font-semibold text-[var(--ikka-ink)] transition-colors duration-200"
            >
              <Link to="/services">
                Explore full service breakdown <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* 6 Disciplines Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => {
              const icons = [Code2, Video, Palette, Search, Megaphone, Sparkles];
              const IconComponent = icons[index % icons.length] || Layers;

              return (
                <article
                  key={service.title}
                  className="group p-8 sm:p-9 rounded-[1.75rem] border border-[var(--ikka-line)]/60 bg-[var(--ikka-surface)]/80 backdrop-blur-xl flex flex-col justify-between hover:border-[var(--ikka-accent)]/80 hover:-translate-y-1.5 transition-[transform,border-color,box-shadow] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-sm hover:shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[var(--ikka-surface-muted)]/80 text-[var(--ikka-accent)] flex items-center justify-center border border-[var(--ikka-line)]/60 shadow-xs">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-[var(--ikka-muted)]">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors duration-200">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                      {service.copy}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[var(--ikka-line)]/50 mt-6 flex items-center justify-between">
                    <span className="text-xs text-[var(--ikka-muted)]">
                      {service.references}
                    </span>
                    <Link
                      to="/contact"
                      className="text-xs font-semibold text-[var(--ikka-accent)] hover:underline flex items-center gap-1"
                    >
                      Inquire <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. SPRINT PROCESS SECTION: 4 Steps from Discovery to Growth (#process anchor) ── */}
      <div id="how-we-work" className="relative -top-24 pointer-events-none" aria-hidden="true" />
      <div id="about" className="relative -top-24 pointer-events-none" aria-hidden="true" />
      <section
        id="process"
        aria-label="Sprint Process Method"
        className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 transition-colors duration-300"
      >
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="space-y-4 max-w-2xl mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)] overflow-wrap-break-word min-w-0">
              Four steps from discovery to growth.
            </h2>
            <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
              Transparent sprint milestones, direct founder communication, and measurable shipping
              momentum.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {processSteps.map(([num, title, description]) => (
              <div
                key={num}
                className="p-8 sm:p-9 rounded-[1.75rem] border border-[var(--ikka-line)]/60 bg-[var(--ikka-surface)]/80 backdrop-blur-xl shadow-sm hover:border-[var(--ikka-accent)]/80 hover:-translate-y-1.5 transition-[transform,border-color,box-shadow] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between hover:shadow-xl"
              >
                <div className="space-y-4">
                  <span className="text-xs font-semibold text-[var(--ikka-accent)] bg-[var(--ikka-surface-muted)] px-3 py-1 rounded-full border border-[var(--ikka-line)] inline-block">
                    {num}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--ikka-ink)]">{title}</h3>
                  <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">{description}</p>
                </div>
                <div className="pt-6 mt-6 border-t border-[var(--ikka-line)]/50 flex items-center gap-1.5 text-xs text-[var(--ikka-muted)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
                  <span>Sprint Milestone</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FAQ SECTION: Accordion Component with Verified ekka FAQs (#faq anchor) ── */}
      <section
        id="faq"
        aria-label="Frequently Asked Questions"
        className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 transition-colors duration-300"
      >
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)] overflow-wrap-break-word min-w-0">
              Clear answers before we start.
            </h2>
            <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
              Honest details on scope, communication, and how we deliver for founders.
            </p>
          </div>

          {/* Accessible FAQ Accordion */}
          <FaqAccordion items={defaultIKKAFaqs} />
        </div>
      </section>

      {/* ── 6. CONTACT CTA BANNER SECTION (#contact anchor) ── */}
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
