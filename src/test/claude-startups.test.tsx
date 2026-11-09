import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ClaudeStartupsExperience } from "@/components/ikka/claude-startups-experience";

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
}));

vi.mock("@/components/ikka/minimal-table-scene", () => ({
  MinimalTableScene: () => <div data-testid="mock-minimal-table-scene">3D Card Table Scene</div>,
}));

describe("ClaudeStartupsExperience", () => {
  it(
    "renders the hero with exact 'Start up and stand out' headline and newsletter box",
    () => {
      render(<ClaudeStartupsExperience />);
      const heading = screen.getByRole("heading", { level: 1, name: /Start up and stand out/i });
      expect(heading).toBeInTheDocument();

      const emailInput = screen.getByPlaceholderText(/Enter your founder email/i);
      expect(emailInput).toBeInTheDocument();

      const submitBtn = screen.getByRole("button", { name: /Subscribe to the newsletter/i });
      expect(submitBtn).toBeInTheDocument();
    },
    30000,
  );

  it("submits the hero newsletter and displays confirmation feedback", () => {
    render(<ClaudeStartupsExperience />);
    const emailInput = screen.getByPlaceholderText(/Enter your founder email/i);
    const submitBtn = screen.getByRole("button", { name: /Subscribe to the newsletter/i });

    fireEvent.change(emailInput, { target: { value: "founder@example.com" } });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/You’re subscribed to the Claude Startup newsletter/i)).toBeInTheDocument();
  });

  it("renders the 3 signature product bento cards (API, Code, Agents)", () => {
    render(<ClaudeStartupsExperience />);
    expect(screen.getByRole("heading", { level: 3, name: "Claude API" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Claude Code" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Claude Managed Agents" })).toBeInTheDocument();
  });

  it("renders the customer stories carousel with interactive controls and pagination", () => {
    render(<ClaudeStartupsExperience />);
    expect(screen.getByRole("heading", { level: 2, name: "In good company" })).toBeInTheDocument();
    expect(screen.getByText(/\/ 06/)).toBeInTheDocument();

    // Default story is Cursor
    expect(screen.getByText(/How Cursor built the AI code editor developers love/i)).toBeInTheDocument();

    // Click next story button
    const nextBtn = screen.getByRole("button", { name: /Next customer story/i });
    fireEvent.click(nextBtn);

    // Expect slide 2: Wondr Health
    expect(screen.getByText(/Wondr Health scales trusted health coaching/i)).toBeInTheDocument();

    // Click previous story button
    const prevBtn = screen.getByRole("button", { name: /Previous customer story/i });
    fireEvent.click(prevBtn);

    // Expect back to slide 1: Cursor
    expect(screen.getByText(/How Cursor built the AI code editor developers love/i)).toBeInTheDocument();
  });

  it("renders the Resources bento grid and deep dive card", () => {
    render(<ClaudeStartupsExperience />);
    expect(screen.getByRole("heading", { level: 2, name: "Resources" })).toBeInTheDocument();
    expect(
      screen.getByText(/Building AI-native: Inside the stacks powering Cognition, Gamma, and Harvey/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/The founder’s playbook/i)).toBeInTheDocument();
  });

  it("renders program perks and Founder House San Francisco event", () => {
    render(<ClaudeStartupsExperience />);
    expect(screen.getByText(/For founders on the frontier/i)).toBeInTheDocument();
    expect(screen.getByText(/Tools to run an AI-native company/i)).toBeInTheDocument();
    expect(screen.getByText(/\$45,000/i)).toBeInTheDocument();
    expect(screen.getByText(/Claude Founder House San Francisco/i)).toBeInTheDocument();
  });

  it("renders the FAQ accordion and allows expanding/collapsing questions", () => {
    render(<ClaudeStartupsExperience />);
    const faqHeading = screen.getByRole("heading", { level: 2, name: "FAQ" });
    expect(faqHeading).toBeInTheDocument();

    // First question is open by default
    const q1Btn = screen.getByRole("button", {
      name: /What is the Claude Startups program and can I apply/i,
    });
    expect(q1Btn).toHaveAttribute("aria-expanded", "true");

    // Click to collapse
    fireEvent.click(q1Btn);
    expect(q1Btn).toHaveAttribute("aria-expanded", "false");

    // Click a second question to expand
    const q2Btn = screen.getByRole("button", {
      name: /If I’m a member, do I still have access to the program/i,
    });
    fireEvent.click(q2Btn);
    expect(q2Btn).toHaveAttribute("aria-expanded", "true");
  });
});
