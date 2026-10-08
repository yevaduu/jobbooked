import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../navigation/Header";
import Footer from "./Footer";
import StickyMobileCTA from "../navigation/StickyMobileCTA";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }), [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#04121d]">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
