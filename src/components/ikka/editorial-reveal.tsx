import { useEffect, useRef, type ReactNode, type ElementType } from "react";
import gsap from "gsap";
import SplitType from "split-type";

export interface EditorialRevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}

/**
 * EditorialReveal
 * Splits display headlines into masked line wrappers with pure GSAP ease-out typography reveals.
 * Gracefully degrades during SSR, in JSDOM/testing environments, or when prefers-reduced-motion is enabled.
 */
export function EditorialReveal({
  children,
  as: Component = "h1",
  className = "",
  style,
  delay = 0,
}: EditorialRevealProps) {
  const elRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || typeof window === "undefined") return;

    // Gracefully bypass if SSR, JSDOM, test runner, or reduced motion
    if (
      navigator.userAgent.includes("jsdom") ||
      (typeof process !== "undefined" && process.env && process.env["NODE_ENV"] === "test") ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }

    let split: SplitType | null = null;
    let ctx: gsap.Context | null = null;

    try {
      const instance = new SplitType(el, { types: "lines", lineClass: "editorial-line" });
      split = instance;

      if (instance.lines && instance.lines.length > 0) {
        instance.lines.forEach((line) => {
          const wrapper = document.createElement("div");
          wrapper.className = "editorial-line-mask";
          line.parentNode?.insertBefore(wrapper, line);
          wrapper.appendChild(line);
        });

        ctx = gsap.context(() => {
          gsap.fromTo(
            instance.lines,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
              delay,
            }
          );
        }, el);
      }
    } catch {
      // Fallback cleanly without disrupting layout or DOM
    }

    return () => {
      ctx?.revert();
      try {
        split?.revert();
      } catch {}
    };
  }, [delay]);

  return (
    <Component ref={elRef} className={className} style={style}>
      {children}
    </Component>
  );
}
