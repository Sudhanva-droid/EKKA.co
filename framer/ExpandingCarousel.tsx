import { useState, useEffect } from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";

/**
 * Expanding Panels for Framer — IKKA Studio Edition
 *
 * A row of panels where one panel stays open and the rest collapse.
 * Opens on hover or click, cycles on autoplay, and links out per panel.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 540
 */
export default function ExpandingPanels({
  slides = defaultSlides,
  layout = "horizontal",
  trigger = "hover",
  height = 540,
  collapsedHeight = 120,
  imageFit = "cover",
  gap = 16,
  radius = 20,
  expandDuration = 0.55,
  autoplay = false,
  interval = 4,
  activeFlex = 5.5,
  inactiveFlex = 1,
  grayscale = 70,
  dim = 0.65,
  placeholderColor = "#18110b",
  overlayColor = "rgba(14, 9, 6, 0.9)",
  overlayHeight = 280,
  textPaddingLeft = 32,
  textPaddingRight = 32,
  textPaddingBottom = 36,
  fontFamily = "Inter, sans-serif",
  titleSize = 34,
  titleWeight = "700",
  titleColor = "#fbf5ed",
  descSize = 15,
  descWeight = "400",
  descColor = "rgba(236, 220, 201, 0.85)",
  descMaxWidth = 460,
  accentColor = "#e26f2d",
  style = {},
}) {
  const list = Array.isArray(slides) && slides.length ? slides : defaultSlides;
  const count = list.length;
  const isVertical = layout === "vertical";
  const openOnHover = trigger === "hover";
  const isStatic = useIsStaticRenderer();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (active > count - 1) setActive(0);
  }, [count, active]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (isStatic || paused || reducedMotion) return;
    if (!autoplay || count <= 1) return;
    const id = setInterval(() => setActive((a) => (a + 1) % count), Math.max(1, interval) * 1000);
    return () => clearInterval(id);
  }, [isStatic, paused, reducedMotion, autoplay, interval, count]);

  const ease = "cubic-bezier(0.25, 1, 0.5, 1)";
  const dur = reducedMotion || isStatic ? "0s" : `${expandDuration}s`;

  return (
    <div
      role="tablist"
      aria-orientation={isVertical ? "vertical" : "horizontal"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        display: "flex",
        flexDirection: isVertical ? "column" : "row",
        gap,
        width: "100%",
        height,
        overflow: "hidden",
        ...style,
      }}
    >
      {list.map((slide, i) => {
        const open = i === active;
        const link = slide?.link;
        const Tag = link ? "a" : "div";

        const source = slide?.image;
        const imageSrc = source ? (typeof source === "string" ? source : source.src || "") : "";
        const imageAlt = (source && typeof source !== "string" && source.alt) || slide?.title || "";

        const openPanel = () => {
          setPaused(true);
          setActive(i);
        };

        return (
          <Tag
            key={i}
            href={link || undefined}
            target={link ? "_blank" : undefined}
            rel={link ? "noopener noreferrer" : undefined}
            role={link ? undefined : "tab"}
            tabIndex={0}
            aria-selected={open}
            aria-label={slide?.title || `Panel ${i + 1}`}
            onMouseEnter={() => {
              if (openOnHover) setActive(i);
            }}
            onFocus={() => {
              setPaused(true);
              setActive(i);
            }}
            onBlur={() => setPaused(false)}
            onClick={(e) => {
              if (!open) {
                if (link) e.preventDefault();
                openPanel();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                if (!open) {
                  e.preventDefault();
                  openPanel();
                }
              }
            }}
            style={{
              position: "relative",
              display: "block",
              flexGrow: open ? activeFlex : inactiveFlex,
              flexBasis: 0,
              flexShrink: 1,
              width: isVertical ? "100%" : "auto",
              height: isVertical ? "auto" : "100%",
              minWidth: 0,
              minHeight: isVertical ? collapsedHeight : 0,
              backgroundColor: placeholderColor,
              borderRadius: radius,
              overflow: "hidden",
              border: `1px solid rgba(212, 136, 79, ${open ? "0.35" : "0.15"})`,
              cursor: link || !open ? "pointer" : "default",
              textDecoration: "none",
              transition: `flex-grow ${dur} ${ease}`,
              willChange: "flex-grow",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={imageAlt}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: imageFit,
                  filter: open
                    ? "grayscale(0%) brightness(1)"
                    : `grayscale(${grayscale}%) brightness(${dim})`,
                  transition: `filter ${dur} ${ease}`,
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              />
            ) : (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, #24160d 0%, #160e08 100%)",
                  pointerEvents: "none",
                }}
              />
            )}

            {/* Gradient Overlay */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: overlayHeight,
                background: `linear-gradient(to top, ${overlayColor} 0%, rgba(14,9,6,0.5) 50%, transparent 100%)`,
                opacity: open ? 1 : 0.8,
                transition: `opacity ${dur} ${ease}`,
                pointerEvents: "none",
              }}
            />

            {/* Inactive vertical label */}
            {!open && !isVertical && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 20,
                  pointerEvents: "none",
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: "rgba(251,245,237,0.6)",
                    transform: "rotate(-90deg)",
                    transformOrigin: "bottom left",
                    whiteSpace: "nowrap",
                  }}
                >
                  {slide.title}
                </span>
              </div>
            )}

            {/* Content Drawer */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                paddingLeft: textPaddingLeft,
                paddingRight: textPaddingRight,
                paddingBottom: textPaddingBottom,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(12px)",
                transition: `opacity ${dur} ${ease}, transform ${dur} ${ease}`,
                pointerEvents: "none",
              }}
            >
              {slide?.category && (
                <span
                  style={{
                    fontFamily,
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: accentColor,
                  }}
                >
                  {slide.category}
                </span>
              )}

              {slide?.title && (
                <h3
                  style={{
                    fontFamily,
                    fontSize: titleSize,
                    fontWeight: titleWeight,
                    lineHeight: 1.15,
                    color: titleColor,
                    margin: 0,
                  }}
                >
                  {slide.title}
                </h3>
              )}

              {slide?.description && (
                <p
                  style={{
                    fontFamily,
                    fontSize: descSize,
                    fontWeight: descWeight,
                    lineHeight: 1.45,
                    color: descColor,
                    maxWidth: descMaxWidth,
                    margin: 0,
                  }}
                >
                  {slide.description}
                </p>
              )}
            </div>
          </Tag>
        );
      })}
    </div>
  );
}

const defaultSlides = [
  {
    title: "Memora Vacations",
    category: "Identity · Website · Marketing",
    description:
      "Connected travel brand experience spanning 20 destination pages, Google presence, ads, and WhatsApp enquiries.",
    link: "/work/memora-vacations",
  },
  {
    title: "Dyu Art Cafe",
    category: "Hospitality · Culture",
    description:
      "Café website bringing the live menu, art gallery, Google rating, guest count, and directions together.",
    link: "/work/dyu-art-cafe",
  },
  {
    title: "Cafe Here & Now",
    category: "Hospitality · Community",
    description:
      "Multi-page café website covering its story, menu, library, visit information, and contact links.",
    link: "/work/cafe-here-now",
  },
  {
    title: "Nayak Labs",
    category: "Social Media · Reels",
    description:
      "Reel planning, shooting, editing, and growth reaching millions of engaged community viewers.",
    link: "/work",
  },
];

addPropertyControls(ExpandingPanels, {
  slides: {
    type: ControlType.Array,
    title: "Panels",
    control: {
      type: ControlType.Object,
      controls: {
        image: { type: ControlType.ResponsiveImage, title: "Image" },
        title: { type: ControlType.String, title: "Title", defaultValue: "Project Title" },
        category: { type: ControlType.String, title: "Category", defaultValue: "Discipline" },
        description: {
          type: ControlType.String,
          title: "Description",
          displayTextArea: true,
          defaultValue: "Short description of project milestone.",
        },
        link: { type: ControlType.Link, title: "Link" },
      },
    },
    defaultValue: defaultSlides,
  },
  layout: {
    type: ControlType.Enum,
    title: "Layout",
    options: ["horizontal", "vertical"],
    defaultValue: "horizontal",
  },
  trigger: {
    type: ControlType.Enum,
    title: "Opens On",
    options: ["hover", "click"],
    defaultValue: "hover",
  },
  height: { type: ControlType.Number, title: "Height", min: 200, max: 900, defaultValue: 540 },
  activeFlex: { type: ControlType.Number, title: "Open Size", min: 2, max: 10, defaultValue: 5.5 },
  inactiveFlex: {
    type: ControlType.Number,
    title: "Closed Size",
    min: 0.5,
    max: 3,
    defaultValue: 1,
  },
  accentColor: { type: ControlType.Color, title: "Accent Color", defaultValue: "#e26f2d" },
});
