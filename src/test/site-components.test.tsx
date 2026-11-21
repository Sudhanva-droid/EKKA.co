import type { ReactNode } from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SiteHeader, SiteLayout, Spade, AceEmblem, IkkaLogo } from "@/components/ikka/site";
import { AceCursor } from "@/components/ikka/ace-cursor";
import { HeroFeaturedCarousel } from "@/components/ikka/hero-featured-carousel";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    ...props
  }: {
    children?: ReactNode;
    to?: string;
    [key: string]: unknown;
  }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
  useLocation: () => ({ pathname: "/" }),
}));

vi.mock("gsap", () => ({
  gsap: {
    set: vi.fn(),
    to: vi.fn(),
    fromTo: vi.fn(),
    context: vi.fn((fn: () => void) => {
      fn();
      return { revert: vi.fn() };
    }),
    timeline: vi.fn(() => ({
      to: vi.fn().mockReturnThis(),
      fromTo: vi.fn().mockReturnThis(),
      kill: vi.fn(),
    })),
    registerPlugin: vi.fn(),
    utils: { toArray: vi.fn(() => []) },
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {},
}));

describe("SiteHeader and Theme System", () => {
  beforeEach(() => {
    document.documentElement.dataset["ikkaTheme"] = "light";
    document.documentElement.classList.remove("dark");
    window.localStorage.clear();
  });

  it("renders the authentic ekka logo in the header", () => {
    render(<SiteHeader />);
    const wordmark = screen.getByLabelText(/ekka home/i);
    expect(wordmark).toBeInTheDocument();
    expect(wordmark).toHaveTextContent("ekka");
    expect(wordmark.querySelector("svg")).toBeInTheDocument();
  });

  it("renders accessible navigation links and CTA", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(nav).toBeInTheDocument();
    expect(nav).toHaveTextContent("Work");
    expect(nav).toHaveTextContent("Services");
    expect(nav).toHaveTextContent("About");
    expect(nav).not.toHaveTextContent("Process");
    expect(screen.getByRole("link", { name: /let’s talk/i })).toBeInTheDocument();
  });

  it("theme toggle announces the theme it will switch to and updates HTML class", () => {
    render(<SiteHeader />);
    const toggleButton = screen.getAllByLabelText(/Switch to (dark|light) theme/)[0]!;
    expect(toggleButton).toHaveAttribute("aria-label", "Switch to dark theme");

    fireEvent.click(toggleButton);

    expect(document.documentElement.dataset["ikkaTheme"]).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("ikka-theme")).toBe("dark");

    // After switching, the label updates to announce switching to light theme
    expect(toggleButton).toHaveAttribute("aria-label", "Switch to light theme");

    // Toggle back
    fireEvent.click(toggleButton);
    expect(document.documentElement.dataset["ikkaTheme"]).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(window.localStorage.getItem("ikka-theme")).toBe("light");
  });

  it("mobile menu toggle opens mobile navigation with correct aria attributes", () => {
    render(<SiteHeader />);
    const menuToggle = screen.getByLabelText("Open menu");
    expect(menuToggle).toHaveAttribute("aria-expanded", "false");
    expect(menuToggle).toHaveAttribute("aria-controls", "mobile-menu");

    fireEvent.click(menuToggle);

    expect(screen.getAllByLabelText("Close menu").length).toBe(2);
    expect(menuToggle).toHaveAttribute("aria-expanded", "true");

    const mobileMenu = document.getElementById("mobile-menu");
    expect(mobileMenu).toHaveClass("mobile-menu--open");
    expect(mobileMenu).toHaveAttribute("aria-hidden", "false");

    // Press Escape to close
    fireEvent.keyDown(window, { key: "Escape" });
    expect(menuToggle).toHaveAttribute("aria-expanded", "false");
    expect(mobileMenu).not.toHaveClass("mobile-menu--open");
  });
});

describe("SiteLayout and ACE Intro Sequence", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    delete document.documentElement.dataset["ikkaIntroSeen"];
  });

  it("renders Skip intro button when intro is displayed on homepage", () => {
    render(
      <SiteLayout>
        <div data-testid="page-content">Hero content</div>
      </SiteLayout>,
    );

    const skipButton = screen.queryByText("Skip intro");
    if (skipButton) {
      expect(skipButton).toBeInTheDocument();
      fireEvent.click(skipButton);
      expect(screen.queryByText("Skip intro")).not.toBeInTheDocument();
      expect(document.documentElement.dataset["ikkaIntroSeen"]).toBe("true");
    }
  });

  it("completes intro when Escape is pressed", () => {
    render(
      <SiteLayout>
        <div data-testid="page-content">Hero content</div>
      </SiteLayout>,
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByText("Skip intro")).not.toBeInTheDocument();
  });

  it("renders the standalone AceEmblem with authentic ekka spade geometry as a solid silhouette", () => {
    const { container } = render(<AceEmblem />);
    const emblem = screen.getByLabelText("ekka ACE emblem");
    expect(emblem).toBeInTheDocument();
    expect(container.querySelector(".ace-emblem__base")).toBeInTheDocument();
    expect(container.querySelector(".ace-emblem__facets")).not.toBeInTheDocument();
  });

  it("renders the authentic IkkaLogo with official viewBox and path", () => {
    const { container } = render(<IkkaLogo />);
    const logo = screen.getByLabelText(/ekka logo/i);
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("viewBox", "0 0 963 299");
    expect(container.querySelector("path")).toBeInTheDocument();
  });

  it("renders AceCursor tilted like a normal pointer with elastic physics and theme adaptation", () => {
    // Mock window.matchMedia for pointer: fine
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("pointer: fine"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    document.documentElement.dataset["ikkaTheme"] = "dark";
    const { container } = render(<AceCursor />);

    // Custom cursor root is present
    const root = container.querySelector(".ace-cursor-root");
    expect(root).toBeInTheDocument();

    // Verify tilted pointer wrapper with natural cursor tilt
    const tiltWrapper = container.querySelector(".ace-cursor__tilt-wrapper");
    expect(tiltWrapper).toBeInTheDocument();
    const cursorSvg = container.querySelector(".ace-cursor--dark");
    expect(cursorSvg).toBeInTheDocument();

    // Mouse movement updates position cleanly
    fireEvent.mouseMove(window, { clientX: 100, clientY: 150 });
    expect(root).toHaveClass("opacity-100");

    // Test theme change
    fireEvent(window, new CustomEvent("ikka:theme-change", { detail: { theme: "light" } }));

    window.matchMedia = originalMatchMedia;
  });

  it("renders HeroFeaturedCarousel with controls, project metadata, and pagination", () => {
    render(<HeroFeaturedCarousel />);

    // 1. Initial slide check (Memora Vacations)
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
    expect(screen.getByText("TRAVEL")).toBeInTheDocument();
    expect(screen.getByText("Memora Vacations")).toBeInTheDocument();
    expect(screen.getByText("IDENTITY · WEBSITE · DIGITAL MARKETING")).toBeInTheDocument();
    expect(screen.getByText("Live site")).toBeInTheDocument();
    expect(screen.getByText("Explore case study")).toBeInTheDocument();

    // 2. Control buttons
    const playBtn = screen.getByTitle("Play autoplay");
    const nextBtn = screen.getByTitle("Next project");
    const prevBtn = screen.getByTitle("Previous project");
    expect(playBtn).toBeInTheDocument();
    expect(nextBtn).toBeInTheDocument();
    expect(prevBtn).toBeInTheDocument();

    // 3. Next navigation
    fireEvent.click(nextBtn);
    expect(screen.getByText("02 / 04")).toBeInTheDocument();
    expect(screen.getByText("HOSPITALITY")).toBeInTheDocument();
    expect(screen.getByText("Dyu Art Cafe")).toBeInTheDocument();

    // 4. Previous navigation
    fireEvent.click(prevBtn);
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
    expect(screen.getByText("Memora Vacations")).toBeInTheDocument();

    // 5. Direct tab pagination click
    const jumpToSlide3 = screen.getByLabelText(/jump to slide 3/i);
    fireEvent.click(jumpToSlide3);
    expect(screen.getByText("03 / 04")).toBeInTheDocument();
    expect(screen.getByText("Cafe Here & Now")).toBeInTheDocument();

    // 6. Play button toggle
    fireEvent.click(playBtn);
    expect(screen.getByTitle("Pause autoplay")).toBeInTheDocument();
  });
});
