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
  category: "Content" | "Travel" | "Hospitality";
  descriptor: string;
  summary: string;
  services: string[];
  highlights: string[];
  image?: string;
  imageAlt?: string;
  externalUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "under25-svu",
    title: "Under25 SVU",
    category: "Content",
    descriptor: "Campus community · Social content",
    summary: "A campus community built through a steady stream of social media content and reels.",
    services: ["Social media & reels", "Reels and content production"],
    highlights: [
      "937 followers",
      "7.7M views on one reel",
      "789K views on another reel",
      "Approximately 20K average reel views",
    ],
  },
  {
    slug: "nayak-labs",
    title: "Nayak Labs",
    category: "Content",
    descriptor: "Reels · Stills · Publishing",
    summary:
      "Reel planning, shooting and editing, supported by static posts and consistent publishing.",
    services: ["Social media & reels", "Reels and content production"],
    highlights: ["Approximately 6K views per reel"],
  },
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
    externalUrl: "https://memoravacations.in",
  },
  {
    slug: "dyu-art-cafe",
    title: "Dyu Art Cafe",
    category: "Hospitality",
    descriptor: "Café website · Koramangala",
    summary:
      "A café website bringing the menu, art gallery, Google rating, guest count, opening hours and directions together.",
    services: ["Website development"],
    highlights: [
      "Menu with prices",
      "Art gallery",
      "Google rating and guest count",
      "Opening hours and directions",
    ],
    image: dyuCover.url,
    imageAlt: "Preview of the Dyu Art Cafe website",
    externalUrl: "https://dyu-art-cafe-landing.lovable.app",
  },
  {
    slug: "cafe-here-and-now",
    title: "Cafe Here & Now",
    category: "Hospitality",
    descriptor: "Literary café · HSR Layout",
    summary:
      "A multi-page café website with its story, menu, library, visit information and contact links.",
    services: ["Website development"],
    highlights: [
      "Café story and menu",
      "Library and visit information",
      "Customer quotes and contact links",
    ],
    image: cafeCover.url,
    imageAlt: "Preview of the Cafe Here & Now website",
    externalUrl: "https://present-moment-cafe.lovable.app",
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
