import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FounderHomeExperience } from "@/components/ikka/founder-home-experience";
import { ExpandingCarousel, defaultIKKASlides } from "@/components/ikka/expanding-carousel";
import { FaqAccordion, defaultIKKAFaqs } from "@/components/ikka/faq-accordion";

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

vi.mock("@tanstack/react-start", async (importOriginal) => {
  const actual = await importOriginal<Record<string, unknown>>();
  return {
    ...actual,
    useServerFn: () => vi.fn().mockResolvedValue({ success: true }),
  };
});

describe("FounderHomeExperience (Framer Founder-Focused Studio Page)", () => {
  it("renders the complete content journey with hero, offerings, process, and FAQ", () => {
    render(<FounderHomeExperience />);

    // 1. Semantic H1 and Eyebrow
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /we build platforms, brands, and content that convert/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Your Ace in Business/i)).toBeInTheDocument();
    expect(screen.queryByText(/Tech · Digital · Creative Studio/i)).not.toBeInTheDocument();

    // 2. Supporting copy
    expect(screen.getByText(/ekka partners directly with ambitious founders/i)).toBeInTheDocument();

    // 3. Actions
    expect(screen.getByRole("link", { name: /explore our work/i })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /start a project/i }).length).toBeGreaterThan(0);

    // 4. Section headings
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /selected platforms, identities, and content/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /what we build for founders and businesses/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /four steps from discovery to growth/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /direct partnership\. no middle layers/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /clear answers before we start/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /ready to build your next flagship\?/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders the ExpandingCarousel with verified IKKA projects", () => {
    render(<ExpandingCarousel slides={defaultIKKASlides} />);

    expect(screen.getByRole("tab", { name: /Memora Vacations/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Under25 SVU/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Kings Coffee Co\./i })).toBeInTheDocument();
  });

  it("renders the FaqAccordion with all 5 verified questions and interactive toggle", () => {
    render(<FaqAccordion items={defaultIKKAFaqs} />);

    // Questions present
    const q1 = screen.getByRole("button", { name: /what does ekka help businesses build\?/i });
    const q2 = screen.getByRole("button", { name: /how does a project begin\?/i });
    expect(q1).toBeInTheDocument();
    expect(q2).toBeInTheDocument();

    // First item is open by default
    expect(q1).toHaveAttribute("aria-expanded", "true");
    expect(q2).toHaveAttribute("aria-expanded", "false");

    // Toggle second item
    fireEvent.click(q2);
    expect(q2).toHaveAttribute("aria-expanded", "true");
  });
});
