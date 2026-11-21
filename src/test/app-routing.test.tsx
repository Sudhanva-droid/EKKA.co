import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  const routesToTest = [
    { path: "/", id: "/" },
    { path: "/work", id: "/work/" },
    { path: "/work/memora-vacations", id: "/work/$slug" },
    { path: "/services", id: "/services" },
    { path: "/about", id: "/about" },
    { path: "/contact", id: "/contact" },
    { path: "/privacy", id: "/privacy" },
    { path: "/startups", id: "/startups" },
    { path: "/admin/sign-in", id: "/admin/sign-in" },
    { path: "/admin/leads", id: "/admin/leads" },
  ];

  routesToTest.forEach(({ path, id }) => {
    it(`matches a page for ${path} (${id})`, () => {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
      expect(matches.at(-1)?.routeId).toBe(id);
    });
  });
});
