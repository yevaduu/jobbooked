import { lazy, Suspense, type ReactNode } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/layout/Layout";

const Home = lazy(() => import("../pages/Home"));
const Services = lazy(() => import("../pages/Services"));
const ServiceDetail = lazy(() => import("../pages/ServiceDetail"));
const Emergency = lazy(() => import("../pages/Emergency"));
const Quote = lazy(() => import("../pages/Quote"));
const Book = lazy(() => import("../pages/Book"));
const BookConfirmed = lazy(() => import("../pages/BookConfirmed"));
const Projects = lazy(() => import("../pages/Projects"));
const ServiceAreas = lazy(() => import("../pages/ServiceAreas"));
const AreaDetail = lazy(() => import("../pages/AreaDetail"));
const Reviews = lazy(() => import("../pages/Reviews"));
const About = lazy(() => import("../pages/About"));
const Team = lazy(() => import("../pages/Team"));
const Financing = lazy(() => import("../pages/Financing"));
const FAQ = lazy(() => import("../pages/FAQ"));
const Contact = lazy(() => import("../pages/Contact"));
const ThankYou = lazy(() => import("../pages/ThankYou"));
const DemoRequest = lazy(() => import("../pages/DemoRequest"));
const Legal = lazy(() => import("../pages/Legal"));
const Offline = lazy(() => import("../pages/Offline"));
const NotFound = lazy(() => import("../pages/NotFound"));

function PageFallback(): ReactNode {
  return (
    <div className="container-page py-24" role="status" aria-live="polite">
      <div className="mx-auto h-1.5 w-40 overflow-hidden rounded-pill bg-white/[0.08]">
        <div className="h-full w-1/3 animate-pulse rounded-pill bg-primary" />
      </div>
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/book" element={<Book />} />
          <Route path="/book/confirmed" element={<BookConfirmed />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/service-areas/:slug" element={<AreaDetail />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/financing" element={<Financing />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/demo-request" element={<DemoRequest />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="/offline" element={<Offline />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
