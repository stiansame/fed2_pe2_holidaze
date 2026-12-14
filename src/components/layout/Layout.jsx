import { Suspense } from "react";
import DocumentTitle from "../DocumentTitle.jsx";
import { matchPath, Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import BackToTop from "../BackToTop.jsx";
import PageErrorBoundary from "../PageErrorBoundary.jsx";
import Loading from "../Loading.jsx";

const titles = {
  "/": "Home",
  "/venues": "Explore venues",
  "/login": "Log in",
  "/register": "Register",
};

/**
 * Wraps routes in the shared header, main landmark, footer and page-title handling.
 * @returns {import('react').ReactNode}
 */
export default function Layout() {
  const { pathname } = useLocation();
  const isVenueDetails = !!matchPath("/venues/:id", pathname);
  const isAccount = /^\/(profile|bookings|manager)(\/|$)/.test(pathname);
  const title = titles[pathname.replace(/\/+$/, "") || "/"];
  return (
    <div className="site-shell flex min-h-dvh flex-col bg-linear-to-br from-accent/10 via-background to-tint/40">
      {title && <DocumentTitle>{`${title} | Holidaze`}</DocumentTitle>}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:rounded-lg focus:bg-surface focus:p-4"
      >
        Skip to content
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className={`mx-auto w-full max-w-360 min-h-dvh flex-1 ${isVenueDetails || isAccount || pathname === "/" ? "p-4 md:p-8" : "p-6 md:p-16"} has-[.not-found]:p-6 md:has-[.not-found]:p-16`}
      >
        <PageErrorBoundary key={pathname}>
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </PageErrorBoundary>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
