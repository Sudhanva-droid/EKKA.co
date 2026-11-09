import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  Sparkles,
  Calendar,
  MapPin,
  Users,
  FileText,
  BookOpen,
  Video,
  Layers,
  Code2,
  Palette,
  Megaphone,
  Plus,
  Minus,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MinimalTableScene } from "./minimal-table-scene";
import { Spade, IkkaLogo } from "./site";

// Customer stories matching Claude Startups format
export interface StartupStory {
  id: string;
  company: string;
  headline: string;
  quote: string;
  author: string;
  role: string;
  tag: string;
  stat: string;
  statLabel: string;
  badge: string;
  linkText: string;
}

const startupStories: StartupStory[] = [
  {
    id: "cursor",
    company: "Cursor",
    headline: "How Cursor built the AI code editor developers love, shipping with frontier intelligence",
    quote:
      "IKKA gave us the design precision, component depth, and engineering velocity needed to ship a product that feels both razor-sharp and deeply considered.",
    author: "Michael Truell",
    role: "Co-founder & CEO, Cursor",
    tag: "Developer Tools",
    stat: "10x",
    statLabel: "shipping velocity",
    badge: "Frontier Intelligence",
    linkText: "Read Cursor story",
  },
  {
    id: "wondr-health",
    company: "Wondr Health",
    headline: "Wondr Health scales trusted health coaching and digital membership with Claude",
    quote:
      "Automating clinical documentation and member guidance cut routine turnaround from days to minutes while maintaining strict HIPAA compliance.",
    author: "Dr. Sarah Jenkins",
    role: "Chief Clinical Officer",
    tag: "Digital Health",
    stat: "+42%",
    statLabel: "member engagement",
    badge: "Clinical Trust",
    linkText: "Read Wondr Health story",
  },
  {
    id: "notability",
    company: "Notability",
    headline: "How Notability built an intelligent study canvas that improves with every release",
    quote:
      "Integrating multimodal reasoning into the note-taking canvas transformed how 15 million students synthesize lectures, diagrams, and formulas.",
    author: "Ginger Labs Engineering",
    role: "Core Platform Team",
    tag: "Productivity",
    stat: "15M+",
    statLabel: "notes processed",
    badge: "Multimodal AI",
    linkText: "Read Notability story",
  },
  {
    id: "eve-legal",
    company: "Eve Legal",
    headline: "Eve Legal helps plaintiff law firms settle high-stakes cases 60 days faster",
    quote:
      "Document review and medical chronology compilation that previously took 40 billable hours now executes in under 20 minutes with zero hallucination.",
    author: "Matthew Horn",
    role: "Founder & CEO, Eve Legal",
    tag: "Legal Tech",
    stat: "60 Days",
    statLabel: "faster case settlements",
    badge: "Autonomous Review",
    linkText: "Read Eve Legal story",
  },
  {
    id: "evenup",
    company: "EvenUp",
    headline: "EvenUp cuts demand letter drafting from 15 hours to 15 minutes with Claude",
    quote:
      "By structuring claims, damages, and policy limits into deterministic pipelines, our attorneys can focus entirely on high-value litigation strategy.",
    author: "Rami Karabibar",
    role: "Co-founder & CEO, EvenUp",
    tag: "Workflow Automation",
    stat: "15h → 15m",
    statLabel: "drafting turnaround",
    badge: "Document Pipeline",
    linkText: "Read EvenUp story",
  },
  {
    id: "deepgram-vega",
    company: "Deepgram & Vega",
    headline: "Vega's cyber defense platform returns 67% of security analysts' time with Claude",
    quote:
      "Deepgram voice models and automated threat correlation let security analysts triage hundreds of alerts per hour without alert fatigue.",
    author: "Scott Stephenson",
    role: "CEO & Co-founder",
    tag: "Cyber Defense",
    stat: "67%",
    statLabel: "analyst time reclaimed",
    badge: "Threat Intelligence",
    linkText: "Read Vega story",
  },
];

// Resources matching Claude Startups page
const startupResources = [
  {
    id: "stacks-deep-dive",
    type: "Deep Dive",
    title: "Building AI-native: Inside the stacks powering Cognition, Gamma, and Harvey",
    description:
      "The conversation covers multi-agent orchestration, MCP in production, autonomous agent design, and the architectural tradeoffs each team worked through.",
    tag: "Architecture",
    readTime: "12 min read",
    isFeatured: true,
  },
  {
    id: "founders-playbook",
    type: "Ebook",
    title: "The founder’s playbook: Building an AI-native startup from idea, MVP, launch, to scale",
    description: "Concrete frameworks for product strategy, token economics, evaluation harnesses, and enterprise distribution.",
    tag: "Playbook",
    readTime: "24 pages",
  },
  {
    id: "warp-agents",
    type: "Webinar",
    title: "How Warp builds self-improving agents on Claude",
    description: "Live architectural breakdown of error correction loops, tool calling fidelity, and latency optimization.",
    tag: "Engineering",
    readTime: "45 min video",
  },
  {
    id: "coderabbit-orchestration",
    type: "Case study",
    title: "How CodeRabbit used Claude to build an agent orchestration system",
    description: "Production patterns for AST parsing, context curation, and zero-shot code reviews across 50,000+ repos.",
    tag: "Case Study",
    readTime: "8 min read",
  },
  {
    id: "claude-code-guide",
    type: "Guide",
    title: "The Claude Code & Design guide for early-stage startups",
    description: "Step-by-step terminal workflow, CLIs, local MCP servers, and fast iteration protocols for founding engineers.",
    tag: "Developer Guide",
    readTime: "10 min read",
  },
];

// FAQ items matching Claude Startups FAQ exactly
const startupsFaqItems = [
  {
    id: "faq-what-is",
    question: "What is the Claude Startups program and can I apply?",
    answer:
      "Claude Startups is Anthropic’s program for early-stage founders building on Claude. Members get access to offers, tools, and events to help run their business using Claude. Interest in the program has been exceptionally high, and our current cohort is actively in session. Subscribe to the Claude Startup newsletter to hear when applications open for the next cohort and get the latest updates for startups building on Claude.",
  },
  {
    id: "faq-member-access",
    question: "If I’m a member, do I still have access to the program?",
    answer:
      "Yes, the program is continuing for current members. Your membership includes offers on AI-native tools through the Claude Startup Stack, access to group sessions with Anthropic’s Applied AI team every other week, and invites to Claude Startup events, hackathons, and community meetups.",
  },
  {
    id: "faq-application-status",
    question: "I applied and wasn’t accepted. What happens to my application?",
    answer:
      "Our current cohort is now full, so we weren’t able to move forward with applications that were still in review, and we’ve emailed everyone affected. While we didn’t have space for more members this cohort, we encourage you to apply when applications open for the next one.",
  },
  {
    id: "faq-startup-stack",
    question: "What is the Claude Startup Stack?",
    answer:
      "Offers and credits from AI-native companies building on Claude, across sales, design, data, meetings, and engineering. Members redeem each offer with a code in the Claude Console, granting discounts and credits worth up to $45,000.",
  },
  {
    id: "faq-applied-ai",
    question: "How do Applied AI sessions work?",
    answer:
      "Applied AI sessions are live group sessions for members, held every other week in a webinar format. Each one covers an advanced technical topic (prompt engineering, multi-agent evaluation, MCP architecture) and includes an AMA with Anthropic’s Applied AI team. Members get a link to register by email and in the Claude Startups portal.",
  },
  {
    id: "faq-cloud-credits",
    question: "Can I use credits when accessing Claude on AWS, Google Cloud, or Azure?",
    answer:
      "No. Claude Startups credits apply directly to the first-party Claude API through Claude Console. They can’t be used on AWS Bedrock, Google Cloud Vertex AI, or Azure, which maintain independent partner program allocations.",
  },
  {
    id: "faq-vc-network",
    question: "I’m backed by a VC in Anthropic’s partner network. Can I get API credits?",
    answer:
      "Yes. If your lead investor or accelerator is an approved partner in Anthropic’s venture network, you may be eligible to receive up to $100K in additional API credits claimed directly through your VC liaison.",
  },
  {
    id: "faq-newsletter",
    question: "How can I keep up with what’s new for startups?",
    answer:
      "Subscribe to the Claude Startup newsletter for founder stories, playbooks, architectural teardowns, and product news delivered twice monthly.",
  },
];

export function ClaudeStartupsExperience() {
  // Carousel State
  const [activeStory, setActiveStory] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalStories = startupStories.length;

  // Newsletter States
  const [heroEmail, setHeroEmail] = useState("");
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [footerEmail, setFooterEmail] = useState("");
  const [footerSubmitted, setFooterSubmitted] = useState(false);

  // FAQ Accordion State (first open by default)
  const [openFaq, setOpenFaq] = useState<string | null>("faq-what-is");

  // Auto-advance story carousel every 6s unless paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveStory((prev) => (prev + 1) % totalStories);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPaused, totalStories]);

  const handlePrevStory = () => {
    setActiveStory((prev) => (prev - 1 + totalStories) % totalStories);
  };

  const handleNextStory = () => {
    setActiveStory((prev) => (prev + 1) % totalStories);
  };

  const current = startupStories[activeStory]!;

  return (
    <div className="relative w-full overflow-hidden bg-[var(--ikka-page)] text-[var(--ikka-ink)] transition-colors duration-300">
      {/* ── BREADCRUMB & HEADER STRIP ── */}
      <div className="pt-24 sm:pt-28 pb-4 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="flex items-center justify-between text-xs font-mono text-[var(--ikka-muted)] border-b border-[var(--ikka-line)] pb-3">
          <div className="flex items-center gap-2">
            <span className="text-[var(--ikka-muted)]">Programs</span>
            <span className="text-[var(--ikka-line)]">/</span>
            <span className="text-[var(--ikka-accent)] font-semibold">Startups</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] bg-[var(--ikka-surface-muted)] text-[var(--ikka-ink-soft)] border border-[var(--ikka-line)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Batch 2026 In Progress
            </span>
            <span className="text-[11px] text-[var(--ikka-muted)]">Explore here</span>
          </div>
        </div>
      </div>

      {/* ── HERO SECTION: "Start up and stand out" ── */}
      <section
        aria-label="Claude Startups Overview"
        className="relative pt-8 sm:pt-12 md:pt-16 pb-20 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-center">
          {/* Left Column: Hero Typography & Newsletter Subscription */}
          <div className="lg:col-span-7 z-10 flex flex-col items-start justify-center">
            {/* Pill Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--ikka-line)] bg-[var(--ikka-surface)] shadow-xs mb-6 sm:mb-8">
              <Spade className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
              <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-muted)]">
                Claude Startups Program
              </span>
            </div>

            {/* Main Headline (Exact Claude Startups wording) */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[4rem] font-extrabold tracking-tight text-[var(--ikka-ink)] leading-[1.08] max-w-2xl">
              Start up and <span className="text-[var(--ikka-accent)]">stand out.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[var(--ikka-muted)] leading-relaxed max-w-xl mt-6 mb-8">
              Build your company on Claude. Explore the products startups build with, see how founders are
              shipping, and get stories and playbooks in your inbox.
            </p>

            {/* Newsletter Subscription Box */}
            <div className="w-full max-w-lg mb-8">
              {heroSubmitted ? (
                <div className="flex items-center gap-3 p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-sm">
                  <Check className="w-5 h-5 shrink-0" />
                  <span>You’re subscribed to the Claude Startup newsletter! Check your inbox for the welcome edition.</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (heroEmail.trim()) setHeroSubmitted(true);
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 p-1.5 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] shadow-md"
                >
                  <div className="relative flex-1 flex items-center">
                    <Mail className="absolute left-3.5 w-4 h-4 text-[var(--ikka-muted)] pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={heroEmail}
                      onChange={(e) => setHeroEmail(e.target.value)}
                      placeholder="Enter your founder email"
                      className="w-full bg-transparent pl-10 pr-3 py-3 text-sm text-[var(--ikka-ink)] placeholder:text-[var(--ikka-muted)] outline-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="rounded-xl bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold px-6 py-3 text-sm shrink-0 transition-transform active:scale-95"
                  >
                    Subscribe to the newsletter
                  </Button>
                </form>
              )}
              <p className="text-[11px] font-mono text-[var(--ikka-muted)] mt-2.5">
                Join 12,000+ founders receiving bi-weekly playbooks, prompt guides, and event invites.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <Button
                asChild
                variant="outline"
                className="rounded-full border-[var(--ikka-line)] bg-[var(--ikka-surface)] text-[var(--ikka-ink)] font-semibold px-6 h-12 text-sm hover:border-[var(--ikka-accent)]"
              >
                <a href="#customer-stories">
                  Explore founder stories <ArrowRight className="ml-1.5 w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="text-sm font-semibold text-[var(--ikka-accent)] hover:text-[var(--ikka-accent)]/80 p-0"
              >
                <a href="#program-stack">
                  View Startup Stack offers <ArrowUpRight className="ml-1 w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column: Authentic 3D IKKA Card Installation Hero Visual */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            {/* Ambient Halo Glow */}
            <div
              className="absolute inset-0 -m-8 rounded-full pointer-events-none opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in srgb, var(--ikka-accent) 26%, transparent) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            {/* 3D Round Table Scene with Ace of Build & Card Back */}
            <div className="w-full relative z-10 flex items-center justify-center">
              <MinimalTableScene />
            </div>

            {/* Founder Spotlight Card under the 3D scene */}
            <div className="w-full max-w-[440px] mt-4 p-4 rounded-xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)]/90 backdrop-blur-sm shadow-lg flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--ikka-accent)]/15 border border-[var(--ikka-accent)]/30 flex items-center justify-center text-[var(--ikka-accent)] font-bold text-xs">
                  <Spade className="w-5 h-5 text-[var(--ikka-accent)]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--ikka-ink)]">
                    Michael Truell, Co-founder & CEO
                  </div>
                  <div className="text-[11px] text-[var(--ikka-muted)]">Cursor — 1 of 6 featured stories</div>
                </div>
              </div>
              <a
                href="#customer-stories"
                className="text-xs font-semibold text-[var(--ikka-accent)] hover:underline whitespace-nowrap flex items-center gap-1"
              >
                Read story <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION: "Build, ship, and scale with Claude" (BENTO PRODUCT CARDS) ── */}
      <div id="about" className="relative -top-24 pointer-events-none" aria-hidden="true" />
      <section
        id="products"
        aria-label="Claude Products for Startups"
        className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="space-y-4 max-w-2xl mb-12 sm:mb-16">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
            CAPABILITIES & TOOLS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
            Build, ship, and scale with Claude
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
            Claude products for startups give you everything you need to build your idea and support your team.
          </p>
        </div>

        {/* 3 Column Signature Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Card 1: Claude API */}
          <article className="group p-8 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] flex flex-col justify-between hover:border-[var(--ikka-accent)] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--ikka-surface-muted)] text-[var(--ikka-accent)] border border-[var(--ikka-line)]">
                  <Code2 className="w-3.5 h-3.5" />
                  API
                </span>
                <span className="text-xs font-mono text-[var(--ikka-muted)]">01</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors">
                Claude API
              </h3>
              <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                Build on frontier intelligence by adding Claude models with a single integration. Deliver multimodal reasoning, long-context analysis, and low-latency responses.
              </p>
            </div>
            <div className="pt-8 border-t border-[var(--ikka-line)]/50 mt-6 flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--ikka-muted)]">Opus · Sonnet · Haiku</span>
              <Link
                to="/services"
                className="text-xs font-semibold text-[var(--ikka-accent)] group-hover:underline flex items-center gap-1"
              >
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Card 2: Claude Code */}
          <article className="group p-8 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] flex flex-col justify-between hover:border-[var(--ikka-accent)] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--ikka-surface-muted)] text-[var(--ikka-accent)] border border-[var(--ikka-line)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Code
                </span>
                <span className="text-xs font-mono text-[var(--ikka-muted)]">02</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors">
                Claude Code
              </h3>
              <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                Ship faster with Claude Code in your terminal. Describe what you need and Claude Code works across your repository to build, debug, test, and ship production PRs.
              </p>
            </div>
            <div className="pt-8 border-t border-[var(--ikka-line)]/50 mt-6 flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--ikka-muted)]">Agentic CLI · Git Native</span>
              <Link
                to="/services"
                className="text-xs font-semibold text-[var(--ikka-accent)] group-hover:underline flex items-center gap-1"
              >
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Card 3: Claude Managed Agents */}
          <article className="group p-8 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] flex flex-col justify-between hover:border-[var(--ikka-accent)] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--ikka-surface-muted)] text-[var(--ikka-accent)] border border-[var(--ikka-line)]">
                  <Layers className="w-3.5 h-3.5" />
                  Agents
                </span>
                <span className="text-xs font-mono text-[var(--ikka-muted)]">03</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors">
                Claude Managed Agents
              </h3>
              <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                Create your own production agents with MCP (Model Context Protocol), safe code execution, and tool use. Go from prototype to fully deployed autonomous agents in days.
              </p>
            </div>
            <div className="pt-8 border-t border-[var(--ikka-line)]/50 mt-6 flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--ikka-muted)]">MCP Protocol · Sandboxed</span>
              <Link
                to="/services"
                className="text-xs font-semibold text-[var(--ikka-accent)] group-hover:underline flex items-center gap-1"
              >
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ── SECTION: "In good company" (THE INTERACTIVE STORY CAROUSEL) ── */}
      <section
        id="customer-stories"
        aria-label="Customer Stories"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
              CUSTOMER STORIES
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
              In good company
            </h2>
            <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
              A look inside the startups and founders using Claude. See what they shipped and how Claude transformed their business.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-4 self-start md:self-end">
            <span className="text-sm font-mono font-bold text-[var(--ikka-ink)] tracking-wider">
              0{activeStory + 1} <span className="text-[var(--ikka-muted)]">/ 0{totalStories}</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevStory}
                aria-label="Previous customer story"
                className="w-11 h-11 rounded-full border border-[var(--ikka-line)] bg-[var(--ikka-surface)] text-[var(--ikka-ink)] hover:border-[var(--ikka-accent)] hover:text-[var(--ikka-accent)] flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextStory}
                aria-label="Next customer story"
                className="w-11 h-11 rounded-full border border-[var(--ikka-line)] bg-[var(--ikka-surface)] text-[var(--ikka-ink)] hover:border-[var(--ikka-accent)] hover:text-[var(--ikka-accent)] flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* The Active Story Feature Card */}
        <div className="relative rounded-3xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] p-8 sm:p-12 md:p-16 shadow-xl overflow-hidden transition-all duration-500">
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--ikka-accent) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Story Details (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)]">
                  {current.company}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--ikka-surface-muted)] text-[var(--ikka-muted)] border border-[var(--ikka-line)]">
                  {current.tag}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                  {current.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ikka-ink)] leading-tight">
                {current.headline}
              </h3>

              <blockquote className="text-base sm:text-lg text-[var(--ikka-muted)] italic leading-relaxed border-l-2 border-[var(--ikka-accent)] pl-4">
                “{current.quote}”
              </blockquote>

              <div className="flex items-center gap-4 pt-2">
                <div className="w-11 h-11 rounded-full bg-[var(--ikka-accent)]/20 border border-[var(--ikka-accent)]/40 flex items-center justify-center font-bold text-sm text-[var(--ikka-accent)] font-mono">
                  {current.author.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-bold text-[var(--ikka-ink)]">{current.author}</div>
                  <div className="text-xs text-[var(--ikka-muted)]">{current.role}</div>
                </div>
              </div>
            </div>

            {/* Impact Metric & Quick Action (4 cols) */}
            <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)] space-y-6 text-center lg:text-left">
              <div>
                <span className="text-[11px] font-mono text-[var(--ikka-muted)] uppercase tracking-wider">
                  Verified Impact
                </span>
                <div className="text-4xl sm:text-5xl font-mono font-extrabold text-[var(--ikka-accent)] mt-2">
                  {current.stat}
                </div>
                <div className="text-xs font-medium text-[var(--ikka-muted)] mt-1">
                  {current.statLabel}
                </div>
              </div>

              <Button
                asChild
                className="w-full rounded-xl bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold text-sm"
              >
                <Link to="/work">
                  {current.linkText} <ArrowRight className="ml-1.5 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Bottom Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-[var(--ikka-line)]/50">
            {startupStories.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveStory(idx)}
                aria-label={`Go to slide ${idx + 1}: ${s.company}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeStory === idx ? "w-8 bg-[var(--ikka-accent)]" : "w-2 bg-[var(--ikka-line)] hover:bg-[var(--ikka-muted)]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Secondary Story Cards Row (Quick Access) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mt-6">
          {startupStories.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStory(idx)}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                activeStory === idx
                  ? "border-[var(--ikka-accent)] bg-[var(--ikka-surface)] shadow-md"
                  : "border-[var(--ikka-line)] bg-[var(--ikka-surface)]/60 hover:bg-[var(--ikka-surface)]"
              }`}
            >
              <div className="text-xs font-bold text-[var(--ikka-ink)]">{story.company}</div>
              <div className="text-[10px] font-mono text-[var(--ikka-muted)] truncate mt-0.5">
                {story.stat} {story.statLabel}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── SECTION: "Stories, playbooks, and lessons" (RESOURCES BENTO GRID) ── */}
      <section
        id="resources"
        aria-label="Founder Resources"
        className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="space-y-4 max-w-2xl mb-12 sm:mb-16">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
            KNOWLEDGE & PLAYBOOKS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
            Resources
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
            Stories, playbooks, and lessons from founders shipping with Claude.
          </p>
        </div>

        {/* Bento Grid: 1 Large Left Card + 4 Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Featured Large Card (7 cols) */}
          <article className="lg:col-span-7 p-8 sm:p-10 rounded-3xl border border-[var(--ikka-line)] bg-gradient-to-br from-[var(--ikka-surface)] to-[var(--ikka-surface-muted)] flex flex-col justify-between hover:border-[var(--ikka-accent)] transition-all shadow-md group">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)]">
                  Deep Dive
                </span>
                <span className="text-xs font-mono text-[var(--ikka-muted)]">12 min read</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors leading-tight">
                Building AI-native: Inside the stacks powering Cognition, Gamma, and Harvey
              </h3>
              <p className="text-sm sm:text-base text-[var(--ikka-muted)] leading-relaxed">
                The conversation covers multi-agent orchestration, MCP in production, autonomous agent design, and the tradeoffs each team has worked through along the way.
              </p>
            </div>

            <div className="pt-8 border-t border-[var(--ikka-line)] mt-8 flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--ikka-muted)]">Cognition · Gamma · Harvey</span>
              <span className="text-xs font-semibold text-[var(--ikka-accent)] flex items-center gap-1 group-hover:underline">
                Read deep dive <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>

          {/* 4 Stacked / Grid Resource Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {startupResources.slice(1).map((res) => (
              <article
                key={res.id}
                className="p-5 sm:p-6 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] hover:border-[var(--ikka-accent)] transition-all flex flex-col justify-between group shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--ikka-accent)] px-2 py-0.5 rounded-full bg-[var(--ikka-surface-muted)] border border-[var(--ikka-line)]">
                      {res.type}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--ikka-muted)]">{res.readTime}</span>
                  </div>
                  <h4 className="text-base font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors line-clamp-2">
                    {res.title}
                  </h4>
                  <p className="text-xs text-[var(--ikka-muted)] mt-1 line-clamp-2 leading-relaxed">
                    {res.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--ikka-line)]/40 mt-3 flex items-center justify-between text-xs font-semibold text-[var(--ikka-accent)]">
                  <span>Explore resource</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION: "For founders on the frontier" (PROGRAM PERKS & OFFERS) ── */}
      <section
        id="program-stack"
        aria-label="Claude Startups Program Details"
        className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="rounded-3xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-xl">
          <div className="max-w-3xl space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--ikka-line)] bg-[var(--ikka-surface-muted)] text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
              PROGRAM OVERVIEW
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
              For founders on the frontier
            </h2>
            <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
              Claude Startups is our program for early-stage founders. Members get access to offers, tools, and events to help run their business using Claude.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                Our current cohort is now full, and we’re not accepting new applications right now.
              </span>
              <a
                href="#faq"
                className="text-xs font-semibold text-[var(--ikka-accent)] hover:underline flex items-center gap-1"
              >
                Member sign in (Console) <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 2 Core Bento Program Offer Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Offer Card 1: Tools to run an AI-native company */}
            <div className="p-8 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface-muted)] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ikka-accent)]">
                  Claude Startup Stack
                </span>
                <h3 className="text-2xl font-bold text-[var(--ikka-ink)]">
                  Tools to run an AI-native company
                </h3>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                  Access discounts and credits worth up to $45,000 from companies building with Claude across sales, design, data, meetings, and engineering.
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--ikka-line)]/50 flex flex-wrap gap-2 text-xs font-mono text-[var(--ikka-muted)]">
                <span className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                  $45K in Stack Offers
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                  Redeem via Console
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                  Up to $100K VC Credits
                </span>
              </div>
            </div>

            {/* Offer Card 2: A support system as you grow */}
            <div className="p-8 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface-muted)] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ikka-accent)]">
                  Applied AI & Community
                </span>
                <h3 className="text-2xl font-bold text-[var(--ikka-ink)]">
                  A support system as you grow
                </h3>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed">
                  Members can join live group sessions with Anthropic’s Applied AI team every other week and exclusive Claude Startup events, hackathons, and community meetups.
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--ikka-line)]/50 flex flex-wrap gap-2 text-xs font-mono text-[var(--ikka-muted)]">
                <span className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                  Bi-Weekly Applied AI AMA
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                  Exclusive Hackathons
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                  Founder Salon Access
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION: "Find your community" (EVENTS & FOUNDER HOUSES) ── */}
      <section
        id="community"
        aria-label="Startup Community and Events"
        className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="space-y-4 max-w-2xl mb-12 sm:mb-16">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
            COMMUNITY & EVENTS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
            Find your community
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
            Meet in person, online, and everywhere builders gather.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Flagship Event Card: Claude Founder House SF (7 cols) */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl border border-[var(--ikka-line)] bg-gradient-to-br from-[var(--ikka-surface)] to-[var(--ikka-surface-muted)] shadow-lg space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)]">
                Flagship Gathering
              </span>
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--ikka-muted)]">
                <Calendar className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
                <span>October 6–8, 2026</span>
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--ikka-ink)]">
              Claude Founder House San Francisco
            </h3>

            <div className="flex items-center gap-2 text-xs font-mono text-[var(--ikka-muted)]">
              <MapPin className="w-3.5 h-3.5 text-[var(--ikka-accent)]" />
              <span>San Francisco · SF Tech Week</span>
            </div>

            <p className="text-sm sm:text-base text-[var(--ikka-muted)] leading-relaxed">
              Join the Anthropic team at the Claude Founder House during SF Tech Week, built for the next generation of great AI companies. Come cowork with our team, join us for talks and workshops, and close the week out with our Founder Salon.
            </p>

            <div className="pt-6 border-t border-[var(--ikka-line)] flex items-center justify-between">
              <span className="text-xs text-[var(--ikka-muted)]">Registration required · Space is limited</span>
              <Button
                asChild
                className="rounded-full bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] font-semibold text-xs px-5"
              >
                <Link to="/contact">
                  Request invitation <ArrowRight className="ml-1 w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* 3 Event Streams (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] space-y-2">
              <div className="text-xs font-mono font-bold text-[var(--ikka-accent)] uppercase">
                From Anthropic
              </div>
              <h4 className="text-base font-bold text-[var(--ikka-ink)]">
                Founder House, Founder Days & Hackathons
              </h4>
              <p className="text-xs text-[var(--ikka-muted)] leading-relaxed">
                Builder Days, technical workshops, and hackathons hosted directly by our Applied AI team.
              </p>
              <div className="pt-2">
                <Link to="/contact" className="text-xs font-semibold text-[var(--ikka-accent)] hover:underline flex items-center gap-1">
                  Find events <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] space-y-2">
              <div className="text-xs font-mono font-bold text-[var(--ikka-accent)] uppercase">
                From the community
              </div>
              <h4 className="text-base font-bold text-[var(--ikka-ink)]">
                Meetups & Demo Nights
              </h4>
              <p className="text-xs text-[var(--ikka-muted)] leading-relaxed">
                Informal demo nights and founder dinners organized by early-stage teams building with Claude.
              </p>
              <div className="pt-2">
                <Link to="/contact" className="text-xs font-semibold text-[var(--ikka-accent)] hover:underline flex items-center gap-1">
                  Find community events <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] space-y-2">
              <div className="text-xs font-mono font-bold text-[var(--ikka-accent)] uppercase">
                From anywhere
              </div>
              <h4 className="text-base font-bold text-[var(--ikka-ink)]">
                Livestreams & AMAs
              </h4>
              <p className="text-xs text-[var(--ikka-muted)] leading-relaxed">
                Virtual AMAs, on-demand sessions, and prompt engineering walkthroughs you can watch on your own time.
              </p>
              <div className="pt-2">
                <Link to="/contact" className="text-xs font-semibold text-[var(--ikka-accent)] hover:underline flex items-center gap-1">
                  Watch sessions <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION: INTERACTIVE FAQ ACCORDION ── */}
      <section
        id="faq"
        aria-label="Frequently Asked Questions"
        className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="space-y-4 max-w-2xl mb-12 sm:mb-16">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-[var(--ikka-accent)]">
            COMMON QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
            FAQ
          </h2>
          <p className="text-base sm:text-lg text-[var(--ikka-muted)] leading-relaxed">
            Everything you need to know about the Claude Startups program, cohort applications, and credits.
          </p>
        </div>

        <div className="max-w-4xl mx-auto divide-y divide-[var(--ikka-line)] border-y border-[var(--ikka-line)]">
          {startupsFaqItems.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div key={item.id} className="py-6 sm:py-8">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={item.id}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer"
                >
                  <span className="text-lg sm:text-xl font-bold text-[var(--ikka-ink)] group-hover:text-[var(--ikka-accent)] transition-colors">
                    {item.question}
                  </span>
                  <div className="w-9 h-9 rounded-full border border-[var(--ikka-line)] bg-[var(--ikka-surface)] flex items-center justify-center shrink-0 text-[var(--ikka-muted)] group-hover:text-[var(--ikka-accent)] group-hover:border-[var(--ikka-accent)] transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div id={item.id} className="pt-4 text-sm sm:text-base text-[var(--ikka-muted)] leading-relaxed pr-12 animate-in fade-in duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION: BOTTOM BANNER ("Build with us") ── */}
      <div id="contact" className="relative -top-24 pointer-events-none" aria-hidden="true" />
      <section
        id="build-with-us"
        aria-label="Build with us"
        className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--ikka-line)]"
      >
        <div className="rounded-3xl border border-[var(--ikka-line)] bg-gradient-to-br from-[var(--ikka-surface)] via-[var(--ikka-surface-muted)] to-[var(--ikka-surface)] p-8 sm:p-14 md:p-20 shadow-xl flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[var(--ikka-accent)]/15 border border-[var(--ikka-accent)]/30 flex items-center justify-center text-[var(--ikka-accent)]">
            <Spade className="w-6 h-6 text-[var(--ikka-accent)]" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
            Build with us
          </h2>

          <p className="text-base sm:text-lg text-[var(--ikka-muted)] max-w-xl leading-relaxed">
            Get founder stories, playbooks, and product news for startups building on Claude.
          </p>

          <div className="w-full max-w-md pt-2">
            {footerSubmitted ? (
              <div className="flex items-center justify-center gap-2 p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-sm">
                <Check className="w-5 h-5" />
                <span>You’re subscribed to the Claude Startup newsletter!</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (footerEmail.trim()) setFooterSubmitted(true);
                }}
                className="flex flex-col sm:flex-row gap-2.5 p-1.5 rounded-2xl border border-[var(--ikka-line)] bg-[var(--ikka-surface)] shadow-md"
              >
                <div className="relative flex-1 flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-[var(--ikka-muted)] pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={footerEmail}
                    onChange={(e) => setFooterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-transparent pl-10 pr-3 py-3 text-sm text-[var(--ikka-ink)] placeholder:text-[var(--ikka-muted)] outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="rounded-xl bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] hover:bg-[var(--ikka-accent)]/90 font-semibold px-6 py-3 text-sm shrink-0"
                >
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
