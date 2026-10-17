import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/context/cart";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartDrawer } from "@/components/site/CartDrawer";
import { FloatingActions } from "@/components/site/Concierge";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="container-lux py-32">
      <p className="label-caps text-muted-foreground">404</p>
      <h1 className="display mt-4 text-5xl">This page has moved on.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">The page you were looking for no longer exists. Our collection, however, is right where you left it.</p>
      <Link to="/" className="link-underline mt-8 inline-block text-[14px]">Return home</Link>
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
    <div className="container-lux py-32">
      <h1 className="display text-4xl">This page didn't load</h1>
      <p className="mt-3 text-muted-foreground">Something went wrong on our end. Please try again.</p>
      <div className="mt-8 flex gap-4">
        <button onClick={() => { router.invalidate(); reset(); }} className="link-underline text-[14px]">Try again</button>
        <a href="/" className="link-underline text-[14px]">Go home</a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Hanavelle — Luxury Handbags, Pakistan" },
      { name: "description", content: "Considered leather handbags for the modern Pakistani woman. Delivered nationwide." },
      { property: "og:site_name", content: "Hanavelle" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Jost:wght@300;400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-surface focus:px-4 focus:py-2">Skip to content</a>
        <AnnouncementBar />
        <Header />
        <main id="main">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
        <FloatingActions />
        <Toaster position="bottom-left" />
      </CartProvider>
    </QueryClientProvider>
  );
}
