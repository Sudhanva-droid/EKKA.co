import { describe, expect, it } from "vitest";
import {
  projects,
  services,
  processSteps,
  team,
  budgetRanges,
  timelines,
  contactServices,
  leadStatuses,
} from "@/lib/ikka-data";

describe("IKKA portfolio data integrity", () => {
  it("contains all 5 supplied case studies with valid properties", () => {
    expect(projects).toHaveLength(5);

    const slugs = projects.map((p) => p.slug);
    expect(slugs).toEqual([
      "under25-svu",
      "nayak-labs",
      "memora-vacations",
      "dyu-art-cafe",
      "cafe-here-and-now",
    ]);

    projects.forEach((project) => {
      expect(project.title).toBeTruthy();
      expect(project.category).toMatch(/^(Content|Travel|Hospitality)$/);
      expect(project.summary.length).toBeGreaterThan(10);
      expect(project.highlights.length).toBeGreaterThan(0);
      expect(project.services.length).toBeGreaterThan(0);
    });
  });

  it("contains all 6 core service disciplines", () => {
    expect(services).toHaveLength(6);
    const titles = services.map((s) => s.title);
    expect(titles).toContain("Websites");
    expect(titles).toContain("Social media & reels");
    expect(titles).toContain("Brand identity");
    expect(titles).toContain("Google presence");
    expect(titles).toContain("Ads & marketing");
    expect(titles).toContain("Apps & anything else");
  });

  it("contains the 4-step process and team members", () => {
    expect(processSteps).toHaveLength(4);
    expect(team).toEqual([
      "Samhith Govind",
      "Sudhanva D Sharma",
      "Trisha Deepak",
      "Aakarsh",
      "Sarthak Nayak",
    ]);
  });

  it("defines standard budget ranges, timelines, and valid lead statuses", () => {
    expect(budgetRanges.length).toBeGreaterThan(3);
    expect(timelines.length).toBeGreaterThan(3);
    expect(contactServices.length).toBeGreaterThan(5);
    expect(leadStatuses).toContain("new");
    expect(leadStatuses).toContain("contacted");
    expect(leadStatuses).toContain("won");
  });
});
