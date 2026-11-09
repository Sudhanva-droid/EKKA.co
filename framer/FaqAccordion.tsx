import { useState } from "react";
import { addPropertyControls, ControlType } from "framer";

/**
 * FAQ Accordion for Framer — IKKA Studio Edition
 *
 * An accessible Q&A accordion matching the IKKA editorial design system.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function FaqAccordion({
  items = defaultFaqs,
  fontFamily = "Inter, sans-serif",
  questionColor = "#fbf5ed",
  answerColor = "#a89382",
  accentColor = "#e26f2d",
  surfaceColor = "#18110b",
  borderColor = "#3d2719",
  borderRadius = 16,
  style = {},
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const list = Array.isArray(items) && items.length ? items : defaultFaqs;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 14,
        width: "100%",
        maxWidth: 820,
        margin: "0 auto",
        ...style,
      }}
    >
      {list.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            style={{
              borderRadius,
              backgroundColor: surfaceColor,
              border: `1px solid ${isOpen ? accentColor : borderColor}`,
              overflow: "hidden",
              transition: "border-color 0.25s ease",
            }}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              style={{
                width: "100%",
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                background: "transparent",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                outline: "none",
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 18,
                  fontWeight: 600,
                  color: isOpen ? accentColor : questionColor,
                  lineHeight: 1.3,
                  transition: "color 0.2s ease",
                }}
              >
                <span
                  style={{ fontSize: 13, marginRight: 12, opacity: 0.6, fontFamily: "monospace" }}
                >
                  0{index + 1}
                </span>
                {item.question}
              </span>

              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  backgroundColor: isOpen ? accentColor : "rgba(255,255,255,0.06)",
                  color: isOpen ? "#0e0906" : questionColor,
                  fontSize: 18,
                  fontWeight: "bold",
                  transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  transition: "transform 0.25s ease, background-color 0.25s ease",
                }}
              >
                +
              </span>
            </button>

            {isOpen && (
              <div
                style={{
                  padding: "0 24px 22px 24px",
                  borderTop: `1px solid ${borderColor}`,
                  fontFamily,
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: answerColor,
                }}
              >
                <div style={{ paddingTop: 14 }}>{item.answer}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const defaultFaqs = [
  {
    question: "What does ekka help businesses build?",
    answer:
      "ekka engineers high-performance web platforms, multi-page business websites, and café/hospitality portals; produces planned, filmed, and edited social reels; crafts enduring brand identities with complete design systems; optimizes Google Business Profiles and local search; and runs targeted marketing campaigns.",
  },
  {
    question: "How does a project begin?",
    answer:
      "Every project begins with a direct discovery conversation to understand your business, customers, and goals. We then prepare one clear roadmap, timeline, and transparent price. Once aligned, we move straight into sprint-based design and engineering.",
  },
  {
    question: "What information should I share before we start?",
    answer:
      "Share your current business stage, what you are looking to build or achieve, any reference links or assets you already have, and your preferred timeline. We’ll guide the rest.",
  },
  {
    question: "Can ekka help with both a website and ongoing content?",
    answer:
      "Yes. Many founders partner with us to first engineer their flagship website and brand identity, and then continue with regular social reels production, Google reviews growth, and performance marketing campaigns.",
  },
  {
    question: "How do I contact the team?",
    answer:
      "You can submit our project enquiry form, reach out by email, or schedule an introductory conversation. You will always speak directly with the people doing the work.",
  },
];

addPropertyControls(FaqAccordion, {
  items: {
    type: ControlType.Array,
    title: "FAQ Items",
    control: {
      type: ControlType.Object,
      controls: {
        question: { type: ControlType.String, title: "Question", defaultValue: "Question text" },
        answer: {
          type: ControlType.String,
          title: "Answer",
          displayTextArea: true,
          defaultValue: "Answer text",
        },
      },
    },
    defaultValue: defaultFaqs,
  },
  accentColor: { type: ControlType.Color, title: "Accent Color", defaultValue: "#e26f2d" },
  surfaceColor: { type: ControlType.Color, title: "Surface Color", defaultValue: "#18110b" },
  borderColor: { type: ControlType.Color, title: "Border Color", defaultValue: "#3d2719" },
});
