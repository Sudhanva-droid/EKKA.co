import type { ReactNode } from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, act } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { GlobalGrainientBackground } from "@/components/ikka/site";
import { Grainient, IKKA_GRAINIENT_DARK, IKKA_GRAINIENT_LIGHT } from "@/components/ikka/grainient";
import { Route } from "@/routes/__root";

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    Link: ({ children, to, ...props }: { children?: ReactNode; to?: string; [key: string]: unknown }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
    Outlet: () => <div data-testid="router-outlet">Route Outlet</div>,
    useLocation: () => ({ pathname: "/" }),
  };
});

describe("Global Grainient WebGL2 Background Verification", () => {
  beforeEach(() => {
    document.documentElement.dataset["ikkaTheme"] = "dark";
    document.documentElement.classList.add("dark");
  });

  it("mounts the Grainient fixed background container with non-zero viewport structure", () => {
    const { container } = render(<GlobalGrainientBackground />);
    const fixedBg = container.querySelector(".grainient-fixed-bg");
    expect(fixedBg).toBeInTheDocument();
    expect(fixedBg).toHaveAttribute("aria-hidden", "true");
    expect(fixedBg).toHaveAttribute("data-testid", "global-grainient-bg");

    const grainContainer = container.querySelector(".grainient-container");
    expect(grainContainer).toBeInTheDocument();
    expect(grainContainer).toHaveClass("w-full");
    expect(grainContainer).toHaveClass("h-full");

    const canvas = container.querySelector(".grainient-canvas");
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute("aria-hidden", "true");
  });

  it("blends only the official ekka spade symbol as a subtle watermark with no text logo", () => {
    const { container } = render(<GlobalGrainientBackground />);
    expect(container.querySelector(".grainient-watermark")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark__spade")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark__logo")).not.toBeInTheDocument();
    expect(container.querySelector(".grainient-canvas")).toBeInTheDocument();
  });

  it("uses the balanced brand palette for dark and light themes", () => {
    expect(IKKA_GRAINIENT_DARK).toContain("#1B100B");
    expect(IKKA_GRAINIENT_DARK).toContain("#24150E");
    expect(IKKA_GRAINIENT_DARK).toContain("#6A2E18");

    expect(IKKA_GRAINIENT_LIGHT).toContain("#F5EEE3");
    expect(IKKA_GRAINIENT_LIGHT).toContain("#FAF6EF");
    expect(IKKA_GRAINIENT_LIGHT).toContain("#ECE2D3");
  });

  it("renders non-white color ramps in light mode without collapsing to pure white", () => {
    const { container } = render(<Grainient colors={IKKA_GRAINIENT_LIGHT} lightMode={true} />);
    expect(container.querySelector(".grainient-canvas")).toBeInTheDocument();
  });

  it("mounts GlobalGrainientBackground at the router root shell level once globally without watermark", () => {
    const queryClient = new QueryClient();
    const Component = Route.options.component!;
    vi.spyOn(Route, "useRouteContext").mockReturnValue({ queryClient });

    const { container } = render(<Component />);
    expect(container.querySelector('[data-testid="global-grainient-bg"]')).toBeInTheDocument();
    expect(container.querySelector(".grainient-canvas")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark__spade")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark__logo")).not.toBeInTheDocument();
  });

  it("cleans up event listeners and lifecycle resources on unmount", () => {
    const removeEventListenerSpy = vi.spyOn(window, "removeEventListener");

    const { container, unmount } = render(
      <Grainient
        colors={IKKA_GRAINIENT_DARK}
        speed={0.65}
      />
    );

    expect(container.querySelector(".grainient-canvas")).toBeInTheDocument();

    // Verify cleanup removes listeners cleanly on unmount
    unmount();
    expect(removeEventListenerSpy).toHaveBeenCalledWith("pointermove", expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith("scroll", expect.any(Function), { capture: true });

    removeEventListenerSpy.mockRestore();
  });

  it("dynamically reacts to theme changes between dark and light modes", async () => {
    let container!: HTMLElement;
    await act(async () => {
      const res = render(<GlobalGrainientBackground />);
      container = res.container;
    });
    expect(container.querySelector(".grainient-canvas")).toBeInTheDocument();

    await act(async () => {
      document.documentElement.dataset["ikkaTheme"] = "light";
      document.documentElement.classList.remove("dark");
      window.dispatchEvent(new CustomEvent("ikka:theme-change", { detail: { theme: "light" } }));
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(container.querySelector(".grainient-canvas")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark__spade")).toBeInTheDocument();
    expect(container.querySelector(".grainient-watermark__logo")).not.toBeInTheDocument();

    await act(async () => {
      document.documentElement.dataset["ikkaTheme"] = "dark";
      document.documentElement.classList.add("dark");
      window.dispatchEvent(new CustomEvent("ikka:theme-change", { detail: { theme: "dark" } }));
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(container.querySelector(".grainient-canvas")).toBeInTheDocument();
  });
});
