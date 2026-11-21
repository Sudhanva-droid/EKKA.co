import { forwardRef, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { CardDeckLoader } from "./card-deck-loader";
import { AceCursor } from "./ace-cursor";
import {
  Grainient,
  REACTBITS_GRAINIENT_COLORS,
  DEFAULT_COLORS,
  IKKA_GRAINIENT_DARK,
  IKKA_GRAINIENT_LIGHT,
} from "./grainient";

const introAnimatedSelector =
  "[data-nav-pill], .site-header__pill-bg, [data-pill-nav], [data-persistent-logo], .ikka-wordmark, .ikka-wordmark__spade, .ikka-wordmark__text, .desktop-nav .nav-link, .nav-card-swoosh, .nav-link__label, .theme-toggle, .nav-cta, .menu-toggle, .hero-wordmark, .hero-copy, .hero-actions, .hero-services, .hero-spade, .ace-emblem__base, main";

function resetIntroAnimationStyles(root: HTMLElement | null) {
  if (!root) return;
  const mainEl = root.querySelector<HTMLElement>("main");
  if (mainEl) {
    gsap.set(mainEl, { clearProps: "transform,y,x,scale" });
  }
  root.querySelectorAll(introAnimatedSelector).forEach((element) => {
    const style = (element as HTMLElement).style;
    for (const property of [
      "clip-path",
      "opacity",
      "visibility",
      "transform",
      "translate",
      "rotate",
      "scale",
      "filter",
      "will-change",
    ]) {
      style.removeProperty(property);
    }
  });
}

import {
  IKKA_SPADE_PATH,
  IKKA_SPADE_VIEWBOX,
  IKKA_LOGO_PATH,
  IKKA_LOGO_VIEWBOX,
} from "./brand-paths";

export const Spade = forwardRef<SVGSVGElement, { className?: string }>(function Spade(
  { className = "" },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={className}
      viewBox={IKKA_SPADE_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
    >
      <path d={IKKA_SPADE_PATH} fillRule="evenodd" />
    </svg>
  );
});

export const AceEmblem = forwardRef<SVGSVGElement, { className?: string }>(function AceEmblem(
  { className = "" },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={className}
      viewBox={IKKA_SPADE_VIEWBOX}
      aria-label="ekka ACE emblem"
      role="img"
      fill="currentColor"
    >
      <path className="ace-emblem__base" d={IKKA_SPADE_PATH} fillRule="evenodd" />
    </svg>
  );
});

export const IkkaLogo = forwardRef<SVGSVGElement, { className?: string }>(function IkkaLogo(
  { className = "" },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={className}
      viewBox={IKKA_LOGO_VIEWBOX}
      aria-label="ekka logo"
      role="img"
      fill="currentColor"
    >
      <path d={IKKA_LOGO_PATH} fillRule="evenodd" />
    </svg>
  );
});

export function playCardSnapSound() {
  if (typeof window === "undefined") return;
  try {
    const isMuted = window.localStorage.getItem("ikka-sound") === "false";
    if (isMuted) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Tactile card-snap / brass-click synthesis
    osc.type = "sine";
    osc.frequency.setValueAtTime(820, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.045);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.055);
  } catch {
    // Fail silently in SSR, restricted browser contexts, or headless tests
  }
}

export function useTactileSound() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      try {
        return window.localStorage.getItem("ikka-sound") !== "false";
      } catch {
        return true;
      }
    }
    return true;
  });

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("ikka-sound", next ? "true" : "false");
      } catch {
        // ignore
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("ikka:sound-change", { detail: { enabled: next } }));
      }
      if (next) playCardSnapSound();
      return next;
    });
  };

  useEffect(() => {
    const onSoundChange = (e: Event) => {
      const custom = e as CustomEvent<{ enabled: boolean }>;
      if (custom.detail && typeof custom.detail.enabled === "boolean") {
        setSoundEnabled(custom.detail.enabled);
      }
    };
    window.addEventListener("ikka:sound-change", onSoundChange);
    return () => window.removeEventListener("ikka:sound-change", onSoundChange);
  }, []);

  return { soundEnabled, toggleSound };
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      if (document.documentElement.dataset["ikkaTheme"] === "light") return "light";
      if (document.documentElement.dataset["ikkaTheme"] === "dark") return "dark";
    }
    return "dark";
  });
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let storedTheme: string | null = null;
    try {
      storedTheme = window.localStorage.getItem("ikka-theme");
    } catch {
      // Use current page theme when storage is unavailable
    }
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
    } else if (document.documentElement.dataset["ikkaTheme"] === "light") {
      setTheme("light");
    } else if (document.documentElement.dataset["ikkaTheme"] === "dark") {
      setTheme("dark");
    } else if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      setTheme("dark");
    } else {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset["ikkaTheme"] = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      window.localStorage.setItem("ikka-theme", theme);
    } catch {
      // The toggle remains usable for this visit even when storage is unavailable.
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("ikka:theme-change", { detail: { theme } }));
    }
  }, [theme]);

  useEffect(() => {
    const onThemeChange = (e: Event) => {
      const custom = e as CustomEvent<{ theme: "light" | "dark" }>;
      if (custom.detail?.theme && custom.detail.theme !== theme) {
        setTheme(custom.detail.theme);
      }
    };
    window.addEventListener("ikka:theme-change", onThemeChange);
    return () => window.removeEventListener("ikka:theme-change", onThemeChange);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "light" ? "dark" : "light"));

  const handleMagneticMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.buttons > 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const pullX = Math.max(-2, Math.min(2, relX * 2));
    const pullY = Math.max(-2, Math.min(2, relY * 2));
    e.currentTarget.style.transform = `translate3d(${pullX}px, ${pullY}px, 0)`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const handleMagneticLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: { revert: () => void } | undefined;
    void import("gsap").then(({ gsap }) => {
      if (media.matches || !menuRef.current) return;
      context = gsap.context(() => {
        gsap.fromTo(
          ".mobile-nav-link",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power2.out" },
        );
      }, menuRef);
    });
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      context?.revert();
    };
  }, [open]);

  const navItems = [
    { label: "Work", to: "/work" as const },
    { label: "Services", to: "/services" as const },
    { label: "About", to: "/about" as const },
  ];

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-header__pill" data-nav-pill>
            <div className="site-header__pill-bg" aria-hidden="true" />
            <Link
              to="/"
              aria-label="ekka home"
              title="ekka"
              className="ikka-wordmark"
              data-persistent-logo
              onClick={() => {
                if (location.pathname === "/") {
                  try {
                    window.sessionStorage.removeItem("ikka-intro-seen");
                    delete document.documentElement.dataset["ikkaIntroSeen"];
                  } catch {
                    // ignore
                  }
                  window.dispatchEvent(new CustomEvent("ikka:replay-intro"));
                }
              }}
            >
              <IkkaLogo className="ikka-wordmark__logo" />
              <span className="sr-only">ekka</span>
            </Link>
            <div className="site-header__pill-nav" data-pill-nav>
              <nav className="desktop-nav flex items-center gap-8" aria-label="Main navigation">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="nav-link"
                    onPointerMove={handleMagneticMove}
                    onPointerDown={handlePointerDown}
                    onPointerLeave={handleMagneticLeave}
                  >
                    <span className="nav-link__label">{item.label}</span>
                  </Link>
                ))}
              </nav>
              <button
                className="theme-toggle"
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              >
                {theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
              </button>
              <Button
                asChild
                className="nav-cta"
                onPointerMove={handleMagneticMove}
                onPointerDown={handlePointerDown}
                onPointerLeave={handleMagneticLeave}
              >
                <Link to="/contact">
                  Let’s talk <ArrowUpRight />
                </Link>
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="menu-toggle"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>
      </header>
      <div
        ref={menuRef}
        id="mobile-menu"
        className={`mobile-menu ${open ? "mobile-menu--open" : ""}`}
        aria-hidden={!open}
        data-lenis-prevent
      >
        <div className="mobile-menu__top">
          <span>MENU</span>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X />
          </Button>
        </div>
        <nav aria-label="Mobile navigation" className="mobile-menu__links">
          {navItems.map((item, index) => (
            <Link
              key={item.label}
              to={item.to}
              tabIndex={open ? 0 : -1}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              <span>0{index + 1}</span>
              {item.label}
              <ArrowUpRight />
            </Link>
          ))}
          <Link
            to="/contact"
            tabIndex={open ? 0 : -1}
            className="mobile-nav-link font-semibold text-[var(--ikka-accent)]"
            onClick={() => setOpen(false)}
          >
            <span>04</span>
            Let’s talk
            <ArrowUpRight />
          </Link>
        </nav>
        <div className="flex items-center pt-6 border-t border-[var(--ikka-line)]">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            tabIndex={open ? 0 : -1}
          >
            {theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
          </button>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  const { soundEnabled, toggleSound } = useTactileSound();

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="space-y-3">
          <Link to="/" className="inline-flex items-center gap-2.5 group" aria-label="ekka Home">
            <Spade className="h-8 sm:h-9 w-auto text-[var(--ikka-accent)] transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_16px_var(--ikka-accent)]" />
            <span className="ikka-wordmark__text">
              <IkkaLogo className="h-6 sm:h-7 w-auto text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors duration-200" />
              <span className="sr-only">ekka</span>
            </span>
          </Link>
          <p className="text-xs text-[var(--ikka-muted)] max-w-xs leading-relaxed">
            Partnering directly with ambitious founders to engineer high-performance platforms,
            enduring brand identities, and growth content.
          </p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">EXPLORE</span>
          <Link to="/work">Work</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">SAY HELLO</span>
          <Link to="/contact">
            Start a project <ArrowUpRight />
          </Link>
          <Link to="/privacy">Privacy</Link>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} ekka</span>
        <button
          className="inline-flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity text-[11px] font-mono cursor-pointer"
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? "Mute tactile sound" : "Enable tactile sound"}
          title={soundEnabled ? "Mute tactile sound" : "Enable tactile sound"}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{soundEnabled ? "Tactile Sound: On" : "Tactile Sound: Muted"}</span>
        </button>
        <span>BENGALURU · STUDIO</span>
      </div>
    </footer>
  );
}

export function GlobalGrainientBackground() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== "undefined") {
      const themeAttr = document.documentElement.dataset["ikkaTheme"];
      if (themeAttr === "light") return false;
      if (themeAttr === "dark") return true;
      return document.documentElement.classList.contains("dark");
    }
    return true;
  });

  useEffect(() => {
    const handleThemeChange = (e: Event) => {
      const custom = e as CustomEvent<{ theme: "light" | "dark" }>;
      if (custom.detail?.theme) {
        setIsDark(custom.detail.theme === "dark");
      }
    };

    const observer = new MutationObserver(() => {
      const dark =
        document.documentElement.classList.contains("dark") ||
        document.documentElement.dataset["ikkaTheme"] !== "light";
      setIsDark(dark);
    });

    window.addEventListener("ikka:theme-change", handleThemeChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-ikka-theme"],
    });

    return () => {
      window.removeEventListener("ikka:theme-change", handleThemeChange);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="grainient-fixed-bg" aria-hidden="true" data-testid="global-grainient-bg">
      <Grainient
        colors={isDark ? IKKA_GRAINIENT_DARK : IKKA_GRAINIENT_LIGHT}
        lightMode={!isDark}
        angle={55}
        speed={0.038}
        flow={0.3}
        bands={1.3}
        silk={0.24}
        grainAmount={0.052}
        grainSize={1.1}
        grainAnimated={true}
        scale={1.35}
        interactive={true}
        stir={0.42}
        clickSwirl={true}
        contrast={isDark ? 1.04 : 1.0}
        saturation={isDark ? 1.02 : 0.95}
        className="w-full h-full"
        intro={false}
      />
      {/* Blend only the official ekka Ace/spade symbol as a subtle watermark */}
      <div className="grainient-watermark pointer-events-none" aria-hidden="true">
        <Spade className="grainient-watermark__spade" />
      </div>
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [needsLocalBackground, setNeedsLocalBackground] = useState(false);
  useEffect(() => {
    if (
      typeof document !== "undefined" &&
      !document.querySelector('[data-testid="global-grainient-bg"]')
    ) {
      setNeedsLocalBackground(true);
    }
  }, []);
  const rootRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  type IntroStage = "resting" | "done";

  const [introKey, setIntroKey] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      if (document.documentElement.dataset["ikkaTheme"] === "light") return "light";
      if (document.documentElement.dataset["ikkaTheme"] === "dark") return "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const onThemeChange = (e: Event) => {
      const custom = e as CustomEvent<{ theme: "light" | "dark" }>;
      if (custom.detail?.theme && custom.detail.theme !== theme) {
        setTheme(custom.detail.theme);
      }
    };
    window.addEventListener("ikka:theme-change", onThemeChange);
    return () => window.removeEventListener("ikka:theme-change", onThemeChange);
  }, [theme]);

  const [introStage, setIntroStage] = useState<IntroStage>(() => {
    if (
      typeof window !== "undefined" &&
      location.pathname === "/" &&
      document.documentElement.dataset["ikkaIntroPending"] === "true"
    ) {
      return "resting";
    }
    return "done";
  });

  useEffect(() => {
    if (typeof window === "undefined" || location.pathname !== "/") {
      delete document.documentElement.dataset["ikkaIntroPending"];
      setIntroStage("done");
      return;
    }
    const search = window.location.search || "";
    if (/[?&](nointro|skip)(?:[=&]|$)/i.test(search)) {
      delete document.documentElement.dataset["ikkaIntroPending"];
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      delete document.documentElement.dataset["ikkaIntroPending"];
      return;
    }

    const hasForceQuery = /[?&](intro|replay|force)(?:[=&]|$)/i.test(search);
    if (hasForceQuery) {
      try {
        window.sessionStorage.removeItem("ikka-intro-seen");
        delete document.documentElement.dataset["ikkaIntroSeen"];
      } catch {}
      document.documentElement.dataset["ikkaIntroPending"] = "true";
      setIntroStage("resting");
      return;
    }

    let seen = false;
    try {
      seen =
        window.sessionStorage.getItem("ikka-intro-seen") === "1" ||
        document.documentElement.dataset["ikkaIntroSeen"] === "true";
    } catch {
      seen = false;
    }

    if (!seen) {
      document.documentElement.dataset["ikkaIntroPending"] = "true";
      setIntroStage("resting");
    } else {
      delete document.documentElement.dataset["ikkaIntroPending"];
    }
  }, [location.pathname, introKey]);

  const finishIntro = useCallback(() => {
    delete document.documentElement.dataset["ikkaIntroPending"];
    setIntroStage("done");
    const mainContent = rootRef.current?.querySelector<HTMLElement>("main");
    if (mainContent) {
      gsap.set(mainContent, { clearProps: "transform,y,x,scale" });
    }
    resetIntroAnimationStyles(rootRef.current);
    document.documentElement.dataset["ikkaIntroSeen"] = "true";
    try {
      window.sessionStorage.setItem("ikka-intro-seen", "1");
    } catch {
      // Storage failure safety fallback
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("ikka:scene-reveal"));
    }
  }, []);

  useEffect(() => {
    const onReplay = () => {
      document.documentElement.dataset["ikkaIntroPending"] = "true";
      setIntroKey((k) => k + 1);
      setIntroStage("resting");
    };
    window.addEventListener("ikka:replay-intro", onReplay);
    return () => window.removeEventListener("ikka:replay-intro", onReplay);
  }, []);

  useEffect(() => {
    if (introStage === "done") return;
    const search = typeof window !== "undefined" ? window.location.search || "" : "";
    const hasForceQuery = /[?&](intro|replay|force)(?:[=&]|$)/i.test(search);
    const hasSkipQuery = /[?&](nointro|skip)(?:[=&]|$)/i.test(search);
    const alreadySeen = (() => {
      try {
        return (
          window.sessionStorage.getItem("ikka-intro-seen") === "1" ||
          document.documentElement.dataset["ikkaIntroSeen"] === "true"
        );
      } catch {
        return false;
      }
    })();
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let activeTimeline: { kill: () => void } | undefined;
    const timers: { resting?: number; fallback?: number } = {};

    const cancelAndFinish = () => {
      if (timers.resting) window.clearTimeout(timers.resting);
      if (timers.fallback) window.clearTimeout(timers.fallback);
      activeTimeline?.kill();
      finishIntro();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") cancelAndFinish();
    };
    window.addEventListener("keydown", onKeyDown);

    if (!hasForceQuery && (motionPreference.matches || hasSkipQuery || alreadySeen)) {
      finishIntro();
      return () => {
        window.removeEventListener("keydown", onKeyDown);
      };
    }

    if (cancelled || !rootRef.current) return;

    const wordmark = rootRef.current.querySelector<HTMLElement>("[data-persistent-logo]");
    const pillBg = rootRef.current.querySelector<HTMLElement>(".site-header__pill-bg");
    const pillNav = rootRef.current.querySelector<HTMLElement>("[data-pill-nav]");
    const spade = wordmark?.querySelector<HTMLElement>(".ikka-wordmark__spade");
    const wordmarkText = wordmark?.querySelector<HTMLElement>(".ikka-wordmark__text");
    const mainContent = rootRef.current.querySelector<HTMLElement>("main");
    const skipBtn = rootRef.current.querySelector<HTMLElement>(".ikka-intro__skip");

    if (!wordmark) {
      finishIntro();
      return;
    }

    // ── FLIP Initial Measurement & Positioning ──
    const target = spade ?? wordmark;
    const targetRect = target.getBoundingClientRect();
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const sx = targetRect.left + targetRect.width / 2;
    const sy = targetRect.top + targetRect.height / 2;
    const dx = cx - sx;
    const dy = cy - sy;
    const introScale = spade
      ? Math.min(4.5, Math.max(3.0, window.innerWidth / 260))
      : Math.min(2.8, Math.max(1.8, window.innerWidth / 380));

    // Place the logo mark in the exact center of viewport with live Grainient active behind
    if (spade) {
      gsap.set(wordmark, {
        x: 0,
        y: 0,
        scale: 1,
        zIndex: 60,
        autoAlpha: 1,
      });
      gsap.set(spade, {
        x: dx,
        y: dy,
        scale: introScale,
        rotation: -14,
        transformOrigin: "50% 50%",
        autoAlpha: 1,
      });
      if (wordmarkText) {
        gsap.set(wordmarkText, { autoAlpha: 0, x: -8 });
      }
    } else {
      gsap.set(wordmark, {
        x: dx,
        y: dy,
        scale: introScale,
        transformOrigin: "50% 50%",
        zIndex: 60,
        autoAlpha: 1,
      });
    }
    if (pillBg) {
      gsap.set(pillBg, { scaleX: 0.08, autoAlpha: 0, transformOrigin: "left center" });
    }
    if (pillNav) {
      gsap.set(pillNav, { autoAlpha: 0, x: -14 });
    }
    if (mainContent) {
      gsap.set(mainContent, { autoAlpha: 0, y: 22 });
    }

    // Immediately clear ikkaIntroPending right after gsap.set positions the centered spade at (cx, cy)
    delete document.documentElement.dataset["ikkaIntroPending"];

    // Beat 1: Smooth spade glide starting at t = 0.05s with single continuous expo.inOut
    timers.resting = window.setTimeout(() => {
      delete document.documentElement.dataset["ikkaIntroPending"];
      if (cancelled) {
        finishIntro();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (mainContent) {
            gsap.set(mainContent, { clearProps: "transform,y,x,scale" });
          }
          finishIntro();
        },
      });
      activeTimeline = tl;

      // 1. Mark glides smoothly from center to its final header position
      if (spade) {
        tl.to(
          spade,
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.95,
            ease: "expo.inOut",
          },
          0.05,
        );
        if (wordmarkText) {
          tl.to(
            wordmarkText,
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.36,
              ease: "power3.out",
            },
            0.46,
          );
        }
      } else {
        tl.to(
          wordmark,
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.95,
            ease: "expo.inOut",
          },
          0.05,
        );
      }

      // 2. Form the navigation pill capsule around the arriving logo
      if (pillBg) {
        tl.to(
          pillBg,
          {
            scaleX: 1,
            autoAlpha: 1,
            duration: 0.44,
            ease: "power3.out",
          },
          0.42,
        );
      }

      // 3. Reveal navigation links and controls in sequence as the pill expands
      if (pillNav) {
        tl.to(
          pillNav,
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.32,
            ease: "power3.out",
          },
          0.54,
        );
      }

      // 4. Fade out skip button
      if (skipBtn) {
        tl.to(
          skipBtn,
          {
            autoAlpha: 0,
            duration: 0.22,
            ease: "power3.out",
          },
          0.50,
        );
      }

      // 5. Reveal homepage content overlapping pill arrival
      if (mainContent) {
        tl.to(
          mainContent,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          0.58,
        );
      }

      // 6. Dispatch scene reveal event for 3D card table scene & hero staggered reveal
      tl.add(() => {
        window.dispatchEvent(new CustomEvent("ikka:scene-reveal"));
      }, 0.58);
    }, 50);

    // Safety fallback timer if sequence gets blocked
    timers.fallback = window.setTimeout(() => {
      finishIntro();
    }, 2500);

    return () => {
      cancelled = true;
      if (timers.resting) window.clearTimeout(timers.resting);
      if (timers.fallback) window.clearTimeout(timers.fallback);
      window.removeEventListener("keydown", onKeyDown);
      activeTimeline?.kill();
    };
  }, [finishIntro, introStage, introKey]);

  useEffect(() => {
    if (introStage === "done") resetIntroAnimationStyles(rootRef.current);
  }, [introStage]);

  return (
    <div
      ref={rootRef}
      className={`ikka-site${introStage !== "done" ? " ikka-site--intro" : ""}`}
      data-intro-stage={introStage}
    >
      {/* ── Fallback Background Layer if not mounted at Root level ── */}
      {needsLocalBackground && <GlobalGrainientBackground />}

      <SiteHeader />
      <div className="ikka-noise" aria-hidden="true" />
      <AceCursor />
      {introStage !== "done" && (
        <div className="ikka-intro" role="presentation">
          <button
            type="button"
            className="ikka-intro__skip"
            onClick={() => {
              finishIntro();
            }}
          >
            Skip intro
          </button>
        </div>
      )}
      <main className="relative z-10">{children}</main>

      <SiteFooter />
    </div>
  );
}

export function SectionLabel({
  children,
  inverse = false,
}: {
  children: ReactNode;
  inverse?: boolean;
}) {
  return (
    <p className={`eyebrow ${inverse ? "eyebrow--light" : ""}`} data-reveal>
      <Spade className="w-3.5 h-3.5 text-[var(--ikka-accent)] shrink-0 transition-transform duration-200 hover:scale-125" />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  inverse = false,
}: {
  label: string;
  title: string;
  intro?: string;
  inverse?: boolean;
}) {
  return (
    <div className={`section-heading ${inverse ? "section-heading--light" : ""}`}>
      <SectionLabel inverse={inverse}>{label}</SectionLabel>
      <h2 data-reveal>{title}</h2>
      {intro && <p data-reveal>{intro}</p>}
    </div>
  );
}

export function TextLink({
  to,
  children,
  light = false,
}: {
  to: "/work" | "/services" | "/contact";
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link className={`text-link ${light ? "text-link--light" : ""}`} to={to}>
      {children}
      <ArrowRight />
    </Link>
  );
}
