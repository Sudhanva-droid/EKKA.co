// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const publicRoutes = [
  "/",
  "/work",
  "/work/memora-vacations",
  "/work/dyu-art-cafe",
  "/work/cafe-here-and-now",
  "/work/nayak-labs",
  "/work/under25-svu",
  "/services",
  "/contact",
  "/privacy",
];

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: false,
      filter: ({ path }: { path: string }) => !path.startsWith("/admin"),
    },
    pages: publicRoutes.map((path) => ({ path })),
  },
  nitro: {
    preset: "cloudflare-pages",
  },
});
