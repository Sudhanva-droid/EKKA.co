import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/ikka/site";
import { MinimalHomeExperience } from "@/components/ikka/minimal-home-experience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ekka — Your Ace in Business" },
      {
        name: "description",
        content:
          "ekka partners directly with ambitious founders to engineer high-performance web platforms, viral reels, enduring brand identities, and growth campaigns.",
      },
      { property: "og:title", content: "ekka — Your Ace in Business" },
      {
        property: "og:description",
        content:
          "We build platforms, brands, and content that convert. Discover ekka's founder-focused studio services, featured case studies, and transparent sprint process.",
      },
      { property: "og:image", content: "/brand/png/logos/Ikka_Logo_Deep_Transparent.png" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      {/* ── Authentic IKKA Homepage Experience with Both Carousels and Layered Backgrounds ── */}
      <MinimalHomeExperience />
    </SiteLayout>
  );
}
