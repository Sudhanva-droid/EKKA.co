import { createMiddleware } from "@tanstack/react-start";

// Global functionMiddleware in src/start.ts:
// Strictly code-splits and lazy-loads Supabase so zero Supabase client code is bundled
// into public page bundles. Only loads when an active session token exists in storage.
export const attachSupabaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    if (typeof window === "undefined" || !window.localStorage) {
      return next();
    }

    // Check if a Supabase auth token is stored in localStorage before importing Supabase
    let hasAuthToken = false;
    try {
      hasAuthToken = Object.keys(window.localStorage).some(
        (key) => key.startsWith("sb-") && key.includes("-auth-token"),
      );
    } catch {
      hasAuthToken = false;
    }

    if (!hasAuthToken) {
      return next();
    }

    // Lazy load the Supabase client exclusively when an authenticated session is present
    const { supabase } = await import("./client");
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },
);
