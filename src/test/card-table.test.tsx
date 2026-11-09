import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MinimalHomeExperience } from "@/components/ikka/minimal-home-experience";
import { projectFactsNote } from "@/lib/ikka-data";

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
    <a href={typeof to === "string" ? to : "#"} {...props}>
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
    timeline: vi.fn(() => ({
      to: vi.fn().mockReturnThis(),
      kill: vi.fn(),
    })),
  },
}));

describe("MinimalHomeExperience (Minimal Signature Homepage)", () => {
  it("renders the minimal settled homepage with semantic hero and clear actions", () => {
    render(<MinimalHomeExperience />);

    // Accessible skip link
    const skipLink = screen.getByRole("link", {
      name: /skip card table experience and jump to page overview/i,
    });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute("href", "#page-overview");

    // Semantic H1 and Eyebrow
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /we build platforms, brands, and content that convert/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Your Ace in Business/i)).toBeInTheDocument();
    expect(screen.queryByText(/Tech · Digital · Creative Studio/i)).not.toBeInTheDocument();

    // Two prominent actions
    const exploreAction = screen.getByRole("link", { name: /explore our work/i });
    expect(exploreAction).toBeInTheDocument();
    expect(exploreAction).toHaveAttribute("href", "#selected-work");

    const startProjectAction = screen.getByRole("link", { name: /start a project/i });
    expect(startProjectAction).toBeInTheDocument();
    expect(startProjectAction).toHaveAttribute("href", "/contact");
  });

  it("renders real case studies from ikka-data with links and approved facts caveat", () => {
    render(<MinimalHomeExperience />);

    // Verify real case studies from ikka-data across carousels
    expect(screen.getAllByRole("heading", { name: "Memora Vacations" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("heading", { name: "Dyu Art Cafe" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("heading", { name: "Cafe Here & Now" }).length).toBeGreaterThan(0);

    // Descriptors from ikka-data
    expect(screen.getAllByText(/Identity · Website · Digital marketing/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Café website · Koramangala/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Literary café · HSR Layout/i).length).toBeGreaterThan(0);

    // Caveat note from ikka-data
    expect(screen.getByText(new RegExp(projectFactsNote, "i"))).toBeInTheDocument();

    // View all case studies link to /work
    const allWorkLink = screen.getByRole("link", { name: /view all 5 case studies/i });
    expect(allWorkLink).toBeInTheDocument();
    expect(allWorkLink).toHaveAttribute("href", "/work");
  });

  it("renders both distinct carousels: Hero featured carousel and Selected-work expanding carousel", () => {
    render(<MinimalHomeExperience />);

    // 1. Hero Featured Carousel (beside hero copy)
    const heroCarousel = screen.getByRole("region", { name: /featured ekka projects carousel/i });
    expect(heroCarousel).toBeInTheDocument();

    // Hero carousel controls: prev/next and slide counter
    expect(screen.getByRole("button", { name: /previous featured project/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next featured project/i })).toBeInTheDocument();
    expect(screen.getAllByText(/01 \/ 04/).length).toBeGreaterThan(0);

    // 2. Selected-Work Expanding Carousel (below hero)
    const portfolioTabs = screen.getAllByRole("tablist", { name: /selected ekka projects/i });
    expect(portfolioTabs.length).toBeGreaterThan(0);

    // Direct slide selectors exist
    expect(screen.getByRole("button", { name: /previous portfolio project/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next portfolio project/i })).toBeInTheDocument();
  });

  it("renders the 4-step sprint method, six disciplines, and FAQ accordion", () => {
    render(<MinimalHomeExperience />);

    // 4-step process
    expect(screen.getByText("Understand")).toBeInTheDocument();
    expect(screen.getByText("Plan")).toBeInTheDocument();
    expect(screen.getByText("Build")).toBeInTheDocument();
    expect(screen.getByText("Grow")).toBeInTheDocument();

    // Core disciplines
    expect(screen.getByText("Websites")).toBeInTheDocument();
    expect(screen.getByText("Social media & reels")).toBeInTheDocument();
    expect(screen.getByText("Brand identity")).toBeInTheDocument();
    expect(screen.getByText("Google presence")).toBeInTheDocument();
    expect(screen.getByText("Ads & marketing")).toBeInTheDocument();
    expect(screen.getByText("Apps & anything else")).toBeInTheDocument();

    // Link to /services
    const exploreServicesLink = screen.getByRole("link", {
      name: /explore full service breakdown/i,
    });
    expect(exploreServicesLink).toBeInTheDocument();
    expect(exploreServicesLink).toHaveAttribute("href", "/services");

    // FAQ Accordion
    expect(
      screen.getByRole("button", { name: /what does ekka help businesses build\?/i }),
    ).toBeInTheDocument();
  });

  it("renders contact CTA banner and handles unmount cleanly", () => {
    const { unmount } = render(<MinimalHomeExperience />);

    expect(
      screen.getByRole("heading", { name: /ready to build your next flagship/i }),
    ).toBeInTheDocument();
    const contactLinks = screen.getAllByRole("link", { name: /let’s talk/i });
    expect(contactLinks.length).toBeGreaterThan(0);
    expect(contactLinks[0]).toHaveAttribute("href", "/contact");

    // Clean unmount without throwing
    expect(() => unmount()).not.toThrow();
  });
});
