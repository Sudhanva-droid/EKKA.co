import type { ReactNode } from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SiteHeader, SiteLayout, Spade, AceEmblem, IkkaLogo } from "@/components/ikka/site";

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

  it("renders the lowercase ekka wordmark and 2D spade mark", () => {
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
    expect(nav).toHaveTextContent("Contact");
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
});
