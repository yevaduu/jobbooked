import { Link } from "react-router-dom";
import heroSvg from "../assets/brand/jobbooked-symbol.svg";
import { Seo, localBusinessJsonLd, faqJsonLd, breadcrumbJsonLd } from "../lib/seo";
import { siteConfig } from "../config/active";
import { featuredServices } from "../config/site";
import { HOW_IT_WORKS, FAQ_HOME, GUARANTEE } from "../content/copy";
import Icon from "../components/ui/Icon";
import { ButtonLink } from "../components/ui/Button";
import Accordion from "../components/ui/Accordion";
import DemoBadge from "../components/ui/DemoBadge";
import ServiceSelector from "../components/conversion/ServiceSelector";
import BeforeAfter from "../components/conversion/BeforeAfter";
import TrustRow from "../components/trust/TrustRow";
import ReviewsSection from "../components/trust/ReviewsSection";
import GuaranteeCard from "../components/trust/GuaranteeCard";
import ServiceCard from "../components/service/ServiceCard";
import { track } from "../lib/analytics";

const hvac = siteConfig.industries[0];

export default function Home() {
  return (
    <>
      <Seo
        title={siteConfig.seo.defaultTitle}
        description={siteConfig.seo.description}
        path="/"
        jsonLd={[localBusinessJsonLd(), faqJsonLd(FAQ_HOME), breadcrumbJsonLd([{ name: "Home", path: "/" }])]}
      />

      {/* HERO */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true" />
        <div className="container-page relative grid gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <div>
            <p className="eyebrow">{hvac.heroCopy.eyebrow}</p>
            <h1 id="hero-heading" className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
              {hvac.heroCopy.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hvac.heroCopy.supporting}</p>
            <div className="mt-4"><DemoBadge text="demo experience — fictional company" /></div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/quote" variant="primary" className="!px-7 !py-4 !text-base" >
                <Icon name="quote" size={18} /> Get an Instant Quote
              </ButtonLink>
              <ButtonLink href="/book" variant="secondary" className="!px-6 !py-4 !text-base">
                <Icon name="calendar" size={18} /> Book Service
              </ButtonLink>
              <a
                href={`tel:${siteConfig.business.phone}`}
                onClick={() => track("CALL_CLICK", { surface: "hero" })}
                className="inline-flex items-center gap-2 px-2 py-4 text-base font-bold text-amber underline-offset-4 hover:underline"
              >
                <Icon name="phone" size={17} /> Call Now
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" aria-label="Capabilities">
              {["HVAC", "Plumbing", "Emergency routing", "Online booking"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Icon name="check" size={14} className="text-success" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="card overflow-hidden shadow-hero">
              <picture>
                <source srcSet="/images/hero/home-service-hero-1920.webp" type="image/webp" media="(min-width: 1280px)" />
                <img
                  src="/images/hero/home-service-hero.svg"
                  alt="Illustration of a modern home with heating, cooling and plumbing service overlay (bundle artwork, not photography)"
                  width={3840} height={2160} fetchPriority="high" decoding="async"
                  className="h-auto w-full"
                />
              </picture>
              <figcaption className="flex items-center justify-between gap-2 border-t border-white/[0.07] px-4 py-3 text-xs text-muted">
                <span className="flex items-center gap-2"><img src={heroSvg} alt="" width={16} height={16} /> JOBBOOKED conversion experience</span>
                <DemoBadge text="interim artwork" />
              </figcaption>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE MATCH */}
      <ServiceSelector />

      {/* TRUST ROW */}
      <TrustRow />

      {/* CORE SERVICES */}
      <section aria-labelledby="services-heading" className="section">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Core services</p>
              <h2 id="services-heading" className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">Heating, cooling & plumbing — done properly</h2>
            </div>
            <Link to="/services" className="text-sm font-semibold text-primary hover:underline">All services →</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices().slice(0, 8).map((s) => (
              <li key={s.slug}><ServiceCard service={s} /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* EMERGENCY */}
      <section aria-labelledby="emergency-home" className="section border-y border-white/[0.06] bg-bg-2/60">
        <div className="container-page grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-danger">When it can't wait</p>
            <h2 id="emergency-home" className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">Emergency help, routed fast</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              Burst pipe? No heat in winter? The emergency flow skips the normal funnel: call first, then send details and photos so the
              dispatch queue has everything before a crew turns around.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              {[
                "Call-to-action placed before any form",
                "Describe-the-problem + photo capture kept short",
                "Response-time claims only shown when verified",
              ].map((t) => (
                <li key={t} className="flex gap-2"><Icon name="bolt" size={15} className="mt-0.5 shrink-0 text-danger" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="card p-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-pill bg-danger/12 text-danger ring-1 ring-inset ring-danger/30"><Icon name="phone" size={26} /></span>
            <h3 className="mt-4 text-lg font-extrabold text-ink">Need help right now?</h3>
            <p className="mt-1 text-sm text-muted">The fastest path is always a phone call.</p>
            <ButtonLink href={`tel:${siteConfig.business.phone}`} onClick={() => track("CALL_CLICK", { surface: "home-emergency" })} variant="danger" full className="mt-5 !py-4 !text-base">
              Call {siteConfig.business.phone}
            </ButtonLink>
            <ButtonLink href="/emergency" variant="secondary" full className="mt-3">Open emergency flow</ButtonLink>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="how" className="section">
        <div className="container-page">
          <p className="eyebrow">How it works</p>
          <h2 id="how" className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">Three steps from problem to scheduled visit</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {HOW_IT_WORKS.map((s) => (
              <li key={s.step} className="card p-6">
                <span className="text-xs font-extrabold tracking-[0.2em] text-accent">{s.step}</span>
                <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* QUOTE PREVIEW */}
      <section aria-labelledby="quote-preview" className="section border-y border-white/[0.06] bg-bg-2/60">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Quote engine</p>
            <h2 id="quote-preview" className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">A quote request that respects your time</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Five short steps, progress indicator, keyboard-friendly, and your answers are preserved while you browse.
              No invented prices — this configuration shows “Request received”, nothing fabricated.
            </p>
            <ButtonLink href="/quote" variant="primary" className="mt-6">Start a quote request</ButtonLink>
          </div>
          <img src="/images/ui/ui-kit-preview.svg" alt="Preview of the JOBBOOKED quote form UI kit" width={1200} height={800} loading="lazy" decoding="async" className="card w-full p-2" />
        </div>
      </section>

      {/* FEATURED PROJECT / BEFORE-AFTER */}
      <section aria-labelledby="project" className="section">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Featured project</p>
              <h2 id="project" className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">Before / after comparison</h2>
            </div>
            <Link to="/projects" className="text-sm font-semibold text-primary hover:underline">More projects →</Link>
          </div>
          <BeforeAfter />
        </div>
      </section>

      {/* REVIEWS */}
      <section aria-labelledby="reviews-home" className="section border-t border-white/[0.06] bg-bg-2/60">
        <div className="container-page">
          <p className="eyebrow">Social proof</p>
          <div className="mt-2 mb-6"><ReviewsSection limit={3} /></div>
          <Link to="/reviews" className="text-sm font-semibold text-primary hover:underline">All reviews →</Link>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section aria-labelledby="areas-home" className="section">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Coverage</p>
              <h2 id="areas-home" className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">Service areas</h2>
            </div>
            <Link to="/service-areas" className="text-sm font-semibold text-primary hover:underline">Area pages →</Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.areas.map((a) => (
              <li key={a.slug}>
                <Link to={`/service-areas/${a.slug}`} className="card card-hover flex items-center gap-3 p-4">
                  <Icon name="location" size={18} className="text-accent" />
                  <span className="text-sm font-bold text-ink">{a.name}</span>
                  <span className="ml-auto text-[10px] font-bold uppercase text-amber">demo</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FINANCING + GUARANTEE */}
      {siteConfig.features.financingEnabled && (
        <section aria-labelledby="financing-home" className="section border-y border-white/[0.06] bg-bg-2/60">
          <div className="container-page grid gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-amber/10 text-amber ring-1 ring-inset ring-amber/25"><Icon name="spark" size={22} /></span>
              <h2 id="financing-home" className="mt-4 text-lg font-extrabold text-ink">Financing options</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Major repairs and replacements don't have to land all at once. Terms depend on the lender each company configures —
                none are claimed here. <DemoBadge text="no terms published" />
              </p>
              <ButtonLink href="/financing" variant="secondary" className="mt-5">See how financing works</ButtonLink>
            </div>
            <GuaranteeCard {...GUARANTEE} verified={false} isDemo />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section aria-labelledby="faq-home" className="section">
        <div className="container-page mx-auto max-w-3xl">
          <p className="eyebrow text-center">FAQ</p>
          <h2 id="faq-home" className="mt-2 mb-8 text-center text-2xl font-extrabold tracking-tight md:text-3xl">Common questions</h2>
          <Accordion items={FAQ_HOME.map((f) => ({ title: f.question, content: <p>{f.answer}</p> }))} />
        </div>
      </section>

      {/* FINAL CTA */}
      <section aria-labelledby="final-cta" className="border-t border-white/[0.06] bg-bg-2/80">
        <div className="container-page py-16 text-center md:py-20">
          <h2 id="final-cta" className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight md:text-4xl">
            Ready when you are — quote, book, or just call.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted md:text-base">
            Get found. Get trusted. Get booked. The three steps every local service business earns with one good website.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/quote" variant="primary" className="!px-7 !py-4 !text-base">Get an Instant Quote</ButtonLink>
            <ButtonLink href={`tel:${siteConfig.business.phone}`} onClick={() => track("CALL_CLICK", { surface: "final-cta" })} variant="amber" className="!px-6 !py-4 !text-base">
              <Icon name="phone" size={17} /> Call Now
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
