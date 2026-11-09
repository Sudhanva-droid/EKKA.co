import { useState } from "react";
import { Plus } from "lucide-react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const defaultIKKAFaqs: FaqItem[] = [
  {
    id: "services",
    question: "What does ekka help businesses build?",
    answer:
      "ekka engineers high-performance web platforms, multi-page business websites, and café/hospitality portals; produces planned, filmed, and edited social reels; crafts enduring brand identities with complete design systems; optimizes Google Business Profiles and local search; and runs targeted marketing campaigns.",
  },
  {
    id: "process",
    question: "How does a project begin?",
    answer:
      "Every project begins with a direct discovery conversation to understand your business, customers, and goals. We then prepare one clear roadmap, timeline, and transparent price. Once aligned, we move straight into sprint-based design and engineering.",
  },
  {
    id: "preparation",
    question: "What information should I share before we start?",
    answer:
      "Share your current business stage, what you are looking to build or achieve (e.g. a new website, a brand refresh, or ongoing reels), any reference links or materials you already have, and your preferred timeline. We’ll guide the rest.",
  },
  {
    id: "reels-web",
    question: "Can ekka help with both a website and ongoing content?",
    answer:
      "Yes. Many founders partner with us to first engineer their flagship website and brand identity, and then continue working with us for regular social reels production, Google review growth, and performance marketing campaigns.",
  },
  {
    id: "contact-team",
    question: "How do I contact the team?",
    answer:
      "You can submit our quick project inquiry form below, reach out by email, or schedule an introductory conversation. You will always speak directly with the people doing the work—ensuring fast feedback and zero dilution of intent.",
  },
];

interface FaqAccordionProps {
  items?: FaqItem[];
  className?: string;
}

/**
 * Accessible FAQ Accordion component.
 * Provides the same expandable Q&A accordion behavior as the Framer Accordion component:
 * - Semantic button controls with `aria-expanded` and `aria-controls`.
 * - Smooth CSS grid height expansion with graceful ease.
 * - Full keyboard navigation and high contrast against both light and dark themes.
 */
export function FaqAccordion({ items = defaultIKKAFaqs, className = "" }: FaqAccordionProps) {
  // Allow opening one or multiple questions; default first item open
  const [openIds, setOpenIds] = useState<string[]>(["services"]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className={`w-full max-w-4xl mx-auto flex flex-col gap-3.5 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const headerId = `faq-header-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-[1.75rem] border transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden backdrop-blur-md ${
              isOpen
                ? "bg-[var(--ikka-surface)]/90 border-[var(--ikka-accent)]/60 shadow-lg"
                : "bg-[var(--ikka-surface)]/75 hover:bg-[var(--ikka-surface)]/90 border-[var(--ikka-line)]/60 hover:border-[var(--ikka-accent)]/40"
            }`}
          >
            <h3>
              <button
                type="button"
                id={headerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full py-5 px-6 sm:px-7 flex items-center justify-between gap-4 text-left cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)]"
              >
                <span className="text-base sm:text-lg font-semibold text-[var(--ikka-ink)] tracking-tight group-hover:text-[var(--ikka-accent)] transition-colors">
                  <span className="text-xs font-mono text-[var(--ikka-accent)] mr-3 opacity-80">
                    0{index + 1}
                  </span>
                  {item.question}
                </span>

                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-[var(--ikka-line)] text-[var(--ikka-muted)] transition-transform duration-200 ${
                    isOpen
                      ? "rotate-45 bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] border-[var(--ikka-accent)]"
                      : "bg-[var(--ikka-surface-muted)] group-hover:text-[var(--ikka-ink)]"
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="w-4 h-4 stroke-[2.2]" />
                </span>
              </button>
            </h3>

            {/* Accessible animated content container */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className="grid transition-[grid-template-rows] duration-200 ease-in-out"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
              }}
            >
              <div className="overflow-hidden">
                <div className="px-6 sm:px-7 pb-6 pt-1 text-sm sm:text-base text-[var(--ikka-muted)] leading-relaxed border-t border-[var(--ikka-line)]/40 mt-1">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
