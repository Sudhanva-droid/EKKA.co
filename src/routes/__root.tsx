import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { GlobalGrainientBackground } from "../components/ikka/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ekka — Your Ace in Business | Platforms, Brands & Content" },
      {
        name: "description",
        content:
          "ekka partners directly with ambitious founders to engineer high-performance platforms, enduring brand identities, and growth content.",
      },
      { name: "author", content: "ekka Studio" },
      { property: "og:title", content: "ekka — Your Ace in Business | Platforms, Brands & Content" },
      {
        property: "og:description",
        content:
          "ekka partners directly with ambitious founders to engineer high-performance platforms, enduring brand identities, and growth content.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/brand/png/logos/Ikka_Logo_Deep_Transparent.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@ikkastudio" },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400..700;1,14..32,400..700&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/brand/svg/Ikka_Spade_Orange.svg",
        type: "image/svg+xml",
      },
      {
        rel: "apple-touch-icon",
        href: "/brand/png/logos/Ikka_App_Icon_Orange.png",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" data-ikka-theme="dark">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                var stored = localStorage.getItem('ikka-theme');
                var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.dataset.ikkaTheme = 'light';
                } else {
                  document.documentElement.classList.add('dark');
                  document.documentElement.dataset.ikkaTheme = 'dark';
                }
              } catch(e){}
              try {
                if (
                  window.location.pathname === "/" &&
                  sessionStorage.getItem("ikka-intro-seen") !== "1" &&
                  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
                  !/[?&](nointro|skip)(?:[=&]|$)/i.test(window.location.search)
                ) {
                  document.documentElement.dataset.ikkaIntroPending = "true";
                }
              } catch(e){}
            })()`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    let cleanup: (() => void) | undefined;
    try {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReducedMotion(mediaQuery.matches);
      const listener = (event: MediaQueryListEvent) => {
        setReducedMotion(event.matches);
      };
      mediaQuery.addEventListener("change", listener);
      cleanup = () => mediaQuery.removeEventListener("change", listener);
    } catch {
      // Fallback for older browsers
    }
    return cleanup;
  }, []);

  return reducedMotion;
}

function RouteScrollReset() {
  const lenis = useLenis();
  let pathname = "/";
  try {
    pathname = useRouterState({ select: (s) => s.location.pathname });
  } catch {
    try {
      const loc = useLocation();
      pathname = loc.pathname;
    } catch {
      if (typeof window !== "undefined") {
        pathname = window.location.pathname;
      }
    }
  }

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const prefersReducedMotion = usePrefersReducedMotion();

  const content = (
    <>
      <RouteScrollReset />
      {/* Shared fixed full-viewport WebGL Grainient background mounted once globally */}
      <GlobalGrainientBackground />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </>
  );

  return (
    <QueryClientProvider client={queryClient}>
      {prefersReducedMotion ? (
        content
      ) : (
        <ReactLenis
          root
          options={{
            lerp: 0.085,
            duration: 1.15,
            smoothWheel: true,
            wheelMultiplier: 0.95,
          }}
        >
          {content}
        </ReactLenis>
      )}
    </QueryClientProvider>
  );
}
