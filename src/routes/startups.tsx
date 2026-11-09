import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/ikka/site";
import { ClaudeStartupsExperience } from "@/components/ikka/claude-startups-experience";

export const Route = createFileRoute("/startups")({
  head: () => ({
    meta: [
      { title: "Claude Startups — Start up and stand out | IKKA" },
      {
        name: "description",
        content:
          "Build your company on Claude. Explore the products startups build with, see how founders are shipping, and get stories and playbooks in your inbox.",
      },
      { property: "og:title", content: "Claude Startups — Start up and stand out" },
      {
        property: "og:description",
        content:
          "The Claude for Startups program: offers, tools, customer stories, and events for founders building on Claude.",
      },
      { property: "og:image", content: "/brand/png/logos/Ikka_Logo_Deep_Transparent.png" },
    ],
  }),
  component: StartupsPage,
});

function StartupsPage() {
  return (
    <SiteLayout>
      <ClaudeStartupsExperience />
    </SiteLayout>
  );
}
