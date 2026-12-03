import { useEffect } from "react";
import { createHashHistory, createRootRoute, createRoute, createRouter, Outlet, useLocation } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { useI18n } from "@/lib/i18n";
import type { Filters } from "@/components/BookBrowser";
import { HomePage } from "@/pages/Home";
import { BookDetailPage } from "@/pages/BookDetail";
import { AudiobooksPage, BooksPage, ShopPage, WishlistPage } from "@/pages/Catalog";
import { BorrowedPage, CartPage, LoginPage, ProfilePage } from "@/pages/Account";
import { AboutPage, ContactPage, NotFoundPage } from "@/pages/Info";

function Layout() {
  const { pathname } = useLocation();
  const { dir } = useI18n();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster position={dir === "rtl" ? "bottom-left" : "bottom-right"} richColors={false} />
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout, notFoundComponent: NotFoundPage });
const r = (path: string, component: () => React.ReactElement) => createRoute({ getParentRoute: () => rootRoute, path, component });

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

const booksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/books",
  component: BooksPage,
  validateSearch: (s: Record<string, unknown>): Pick<Filters, "q" | "genre" | "age" | "sort"> => ({
    q: str(s.q),
    genre: str(s.genre),
    age: str(s.age),
    sort: s.sort === "popular" || s.sort === "newest" ? s.sort : undefined,
  }),
});

const routeTree = rootRoute.addChildren([
  r("/", HomePage),
  booksRoute,
  createRoute({ getParentRoute: () => rootRoute, path: "/books/$id", component: BookDetailPage }),
  r("/audiobooks", AudiobooksPage),
  r("/shop", ShopPage),
  r("/borrowed", BorrowedPage),
  r("/wishlist", WishlistPage),
  r("/cart", CartPage),
  r("/login", LoginPage),
  r("/profile", ProfilePage),
  r("/about", AboutPage),
  r("/contact", ContactPage),
]);

// Hash history so the app works from any static host (or a single HTML file) without server rewrites.
export const router = createRouter({ routeTree, history: createHashHistory(), defaultPreload: "intent" });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
