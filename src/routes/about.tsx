import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Shield, Sparkles, Zap, Layers, Compass } from "lucide-react";
import { SiteLayout, Spade } from "@/components/ikka/site";
import { Button } from "@/components/ui/button";
import { FaqAccordion, defaultIKKAFaqs } from "@/components/ikka/faq-accordion";
import { processSteps } from "@/lib/ikka-data";
import { EditorialReveal } from "@/components/ikka/editorial-reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Studio — ekka" },
      {
        name: "description",
        content:
          "ekka is a senior digital studio partnering directly with ambitious founders to engineer high-converting web platforms, enduring brand systems, and viral video content.",
      },
      { property: "og:title", content: "About ekka — A Senior Studio Built for Craft" },
      {
        property: "og:description",
        content:
          "Direct senior execution, architectural rigor, and conversion-engineered storytelling.",
      },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    num: "01",
    title: "Direct senior execution without middle layers",
    copy: "You partner directly with senior practitioners who write the code, design the systems, and cut the footage. No account managers, no junior handoffs, and zero bureaucratic friction.",
  },
  {
    num: "02",
    title: "Speed with architectural rigor",
    copy: "We move fast without compromising technical integrity. Every line of code, design token, and database index is engineered for sub-second performance, edge delivery, and sustainable scalability.",
  },
  {
    num: "03",
    title: "Conversion-engineered storytelling",
    copy: "Aesthetics without conversion is vanity. We combine editorial typographic craft and tactile materiality with sharp product positioning that turns casual visitors into lifelong customers.",
  },
];

const SUITS = [
  {
    suit: "Ace of Build",
    code: "ENGINEERING",
    title: "Web & Digital Architecture",
    copy: "Ultra-fast headless web platforms, custom APIs, and edge-native architectures designed for immaculate conversion.",
    image: "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
  },
  {
    suit: "King of Growth",
    code: "ACQUISITION",
    title: "Performance & Search Engine",
    copy: "Predictable, repeatable customer acquisition engines across local search dominance, Meta/Google performance campaigns, and retention analytics.",
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
  },
  {
    suit: "Queen of Automation",
    code: "OPERATIONS",
    title: "Content & Operations Engine",
    copy: "Systematized viral short-form video production, cohesive visual identity guidelines, and high-cadence creative assets.",
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      {/* ── 1. Hero Section ── */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden border-b border-[var(--ikka-line)]">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-semibold text-[var(--ikka-accent)]">
              <Spade className="w-3.5 h-3.5" />
              <span>Studio manifesto & craft</span>
            </div>
            <EditorialReveal
              as="h1"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal tracking-[-0.025em] text-[var(--ikka-ink)] leading-[1.08] mb-6 overflow-wrap-break-word min-w-0"
              style={{ fontFamily: "var(--font-display)" }}
            >
              A senior studio built for founders who{" "}
              <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">
                care about craft.
              </span>
            </EditorialReveal>
            <p className="text-lg md:text-xl text-[var(--ikka-muted)] leading-relaxed max-w-2xl font-normal">
              ekka was founded on a simple observation: ambitious founders spend too much time
              managing bloated agencies and not enough time shipping standout work. We operate as
              an embedded senior team engineering your digital edge.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. Studio Manifesto & Principles ── */}
      <section className="py-20 md:py-28 border-b border-[var(--ikka-line)] bg-[var(--ikka-surface)]/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-xl mb-14">
            <span className="eyebrow">OUR PRINCIPLES</span>
            <h2
              className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How we work & what we value.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRINCIPLES.map((p) => (
              <div
                key={p.num}
                className="ikka-card bg-[var(--ikka-surface)] rounded-2xl p-7 border border-[var(--ikka-line)] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[var(--ikka-accent)] mb-4 inline-block">
                    {p.num}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                    {p.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. The Three Suits Philosophy ── */}
      <section className="py-20 md:py-28 border-b border-[var(--ikka-line)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="eyebrow">THE THREE SUITS</span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mt-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Engineering, acquisition & content under one roof.
              </h2>
            </div>
            <Button asChild variant="outline" className="self-start md:self-end rounded-full">
              <Link to="/services">
                Explore capabilities <ArrowUpRight className="ml-1 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUITS.map((item, idx) => (
              <div
                key={item.suit}
                className="group relative rounded-2xl p-6 border border-[var(--ikka-line)] bg-[var(--ikka-surface)] hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono tabular-nums text-xs font-bold text-[var(--ikka-accent)]">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink)] border border-[var(--ikka-line)]">
                    {item.code}
                  </span>
                </div>

                <div className="aspect-[3/4] max-h-[260px] w-full mx-auto my-4 flex items-center justify-center rounded-xl bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]/50 p-2 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.suit}
                    className="w-full h-full object-contain drop-shadow transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <h3 className="text-lg font-bold text-[var(--ikka-ink)] mb-1">
                  {item.suit}
                </h3>
                <p className="font-mono text-xs text-[var(--ikka-accent)] mb-2 font-medium">
                  {item.title}
                </p>
                <p className="text-xs text-[var(--ikka-muted)] leading-relaxed">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Process Timeline: Understand, Plan, Build, Grow ── */}
      <section className="py-20 md:py-28 border-b border-[var(--ikka-line)] bg-[var(--ikka-surface)]/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <span className="eyebrow">OUR PROCESS</span>
            <h2
              className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Four steps from discovery to growth.
            </h2>
            <p className="text-base text-[var(--ikka-muted)] leading-relaxed mt-2">
              Every partnership follows an intentional cadence engineered to minimize delays and maximize commercial velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map(([num, stage, desc]) => (
              <div
                key={num}
                className="p-6 rounded-2xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[var(--ikka-accent)] mb-3 inline-block">
                    {num}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-2">
                    {stage}
                  </h3>
                  <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FAQs ── */}
      <section className="py-20 md:py-28 border-b border-[var(--ikka-line)]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="eyebrow">QUESTIONS & ANSWERS</span>
            <h2
              className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Frequently asked questions.
            </h2>
          </div>
          <FaqAccordion items={defaultIKKAFaqs} />
        </div>
      </section>

      {/* ── 6. Bottom Call to Action ── */}
      <section className="py-20 md:py-28 bg-[var(--ikka-surface)]/60">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Spade className="w-8 h-8 text-[var(--ikka-accent)] mx-auto mb-4" />
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.025em] text-[var(--ikka-ink)] mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to give your business an{" "}
            <span className="font-editorial text-[1.08em] font-normal text-[var(--ikka-accent)]">
              unfair edge?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed max-w-xl mx-auto mb-8 font-normal">
            We partner directly with a small roster of founders each quarter to ensure senior dedication and exceptional output.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="rounded-full px-8 bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90">
              <Link to="/contact">
                Start a project <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-[var(--ikka-line)]">
              <Link to="/work">
                View selected work
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
