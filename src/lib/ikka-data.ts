import memoraCover from "@/assets/projects/memora.webp.asset.json";
import dyuCover from "@/assets/projects/dyu-art-cafe.webp.asset.json";
import cafeCover from "@/assets/projects/cafe-here-now.webp.asset.json";

export const services = [
  {
    title: "Websites",
    enquiry: "Website development",
    copy: "Landing pages and multi-page websites, like our café builds.",
    references: "Cafés · Memora",
  },
  {
    title: "Social media & reels",
    enquiry: "Social media management",
    copy: "Shoots, edits, publishing and growth for your community.",
    references: "Under25 SVU · Nayak Labs",
  },
  {
    title: "Brand identity",
    enquiry: "Branding and identity",
    copy: "A considered identity: logo, colour, voice and design system.",
    references: "Memora Vacations",
  },
  {
    title: "Google presence",
    enquiry: "Google Business Profile and local SEO",
    copy: "Google Business Profile, local search and reviews.",
    references: "Memora Vacations",
  },
  {
    title: "Ads & marketing",
    enquiry: "Meta or Google Ads",
    copy: "Meta and Google campaigns designed to bring enquiries.",
    references: "Memora Vacations",
  },
  {
    title: "Apps & anything else",
    enquiry: "Something else",
    copy: "If your business needs it to work, we can build it.",
    references: "Tell us what you have in mind",
  },
] as const;

export type Project = {
  slug: string;
  title: string;
  category: "Travel" | "Content" | "Platforms" | "Hospitality";
  descriptor: string;
  summary: string;
  services: string[];
  highlights: string[];
  image?: string;
  imageAlt?: string;
  externalUrl?: string;
  galleryImages?: string[];
  metrics?: { label: string; value: number; suffix?: string; prefix?: string }[];
};

export const projects: Project[] = [
  {
    slug: "memora-vacations",
    title: "Memora Vacations",
    category: "Travel",
    descriptor: "Identity · Website · Digital marketing",
    summary:
      "A connected travel brand experience spanning destination pages, social content, search, ads and WhatsApp enquiries.",
    services: [
      "Website development",
      "Branding and identity",
      "Google Business Profile and local SEO",
      "Meta or Google Ads",
    ],
    highlights: [
      "20 destination pages",
      "11 international trips · 9 India trips",
      "4 service lines",
      "Six touchpoints managed by one team",
    ],
    image: memoraCover.url,
    imageAlt: "Preview of the Memora Vacations travel website",
    externalUrl: "https://memoravacations.com",
    metrics: [
      { label: "Destination pages", value: 20 },
      { label: "Itineraries curated", value: 20, suffix: "+" },
      { label: "Touchpoints unified", value: 6 },
    ],
  },
  {
    slug: "under25-svu",
    title: "Under25 SVU",
    category: "Content",
    descriptor: "Campus community · Social content",
    summary:
      "A campus community built through a steady stream of social media content, live student creator events, and viral reels.",
    services: ["Social media & reels", "Reels and content production"],
    highlights: [
      "937 followers",
      "7.7M views on one reel",
      "789K views on another reel",
      "Approximately 20K average reel views",
    ],
    image: "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    imageAlt: "Under25 SVU campus creator community and social engine",
    metrics: [
      { label: "Peak viral reach", value: 7.7, suffix: "M" },
      { label: "Secondary viral hit", value: 789, suffix: "K" },
      { label: "Avg reel views", value: 20, suffix: "K" },
    ],
  },
  {
    slug: "nayak-labs",
    title: "Nayak Labs",
    category: "Platforms",
    descriptor: "AI venture studio · Platform engineering",
    summary:
      "AI-native venture and product engineering studio building intelligent platforms, developer tools, and automated pipelines.",
    services: ["Website development", "Social media & reels", "Reels and content production"],
    highlights: [
      "AI platform architecture",
      "Automated workflows",
      "Approximately 6K views per reel",
      "Developer community showcase",
    ],
    image: "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    imageAlt: "Nayak Labs AI venture and product engineering studio",
    metrics: [
      { label: "Avg technical reach", value: 6, suffix: "K" },
      { label: "System reliability", value: 99.9, suffix: "%" },
    ],
  },
  {
    slug: "kings-coffee-co",
    title: "Kings Coffee Co.",
    category: "Hospitality",
    descriptor: "Specialty café · Interior visual storytelling",
    summary:
      "Specialty café brand identity, interior visual storytelling, digital menu architecture, and local discovery experience celebrating heritage and craft.",
    services: [
      "Branding and identity",
      "Website development",
      "Social media & reels",
      "Google Business Profile and local SEO",
    ],
    highlights: [
      "Signature circular crown wall & arched window bar",
      "Main dining room arched timber paneling",
      "Kannada heritage wall installation",
      "Digital menu & paired beverage curation",
    ],
    image: "/projects/kings-coffee-co/IMG_8551.jpg",
    imageAlt: "Kings Coffee Co. specialty café interior featuring signature circular crown wall and arched bar",
    galleryImages: [
      "/projects/kings-coffee-co/IMG_8551.jpg",
      "/projects/kings-coffee-co/IMG_8550.jpg",
      "/projects/kings-coffee-co/IMG_8552(1).jpg",
      "/projects/kings-coffee-co/drinks_paired.jpg",
      "/projects/kings-coffee-co/FullSizeRender.jpg",
    ],
    externalUrl: "https://kingscoffeeco.in",
    metrics: [
      { label: "Heritage installations", value: 3 },
      { label: "Craft beverage lines", value: 12, suffix: "+" },
    ],
  },
];

export const team = [
  "Samhith Govind",
  "Sudhanva D Sharma",
  "Trisha Deepak",
  "Aakarsh",
  "Sarthak Nayak",
];
export const processSteps = [
  ["01", "Understand", "Your business, customers and goals."],
  ["02", "Plan", "One roadmap, timeline and price."],
  ["03", "Build", "Website, content and campaigns."],
  ["04", "Grow", "Monthly results and improvements."],
] as const;
export const reelStyles = [
  "Quirky & trending",
  "Serious & expert",
  "Educational",
  "Behind the scenes",
  "Customer stories",
  "Product showcase",
];
export const staticStyles = [
  "Carousels",
  "Product spotlights",
  "Review cards",
  "Offers",
  "Festival and moment posts",
];
export const contactServices = [
  "Website development",
  "App development",
  "Social media management",
  "Reels and content production",
  "Branding and identity",
  "Google Business Profile and local SEO",
  "Meta or Google Ads",
  "Something else",
] as const;
export const budgetRanges = [
  "Under ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000+",
  "Not sure yet",
] as const;
export const timelines = [
  "Immediately",
  "Within 2–4 weeks",
  "Within 1–3 months",
  "Flexible",
  "Just exploring",
] as const;
export const leadStatuses = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
  "archived",
] as const;
export type LeadStatus = (typeof leadStatuses)[number];
export const projectFactsNote =
  "Figures supplied in the ekka portfolio; not live analytics or independently verified.";
