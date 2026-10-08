import { Link, useParams } from "react-router-dom";
import { Seo, serviceJsonLd, faqJsonLd, breadcrumbJsonLd } from "../lib/seo";
import { siteConfig } from "../config/active";
import { getService, getRelated } from "../config/site";
import Icon from "../components/ui/Icon";
import Badge from "../components/ui/Badge";
import Accordion from "../components/ui/Accordion";
import { ButtonLink } from "../components/ui/Button";
import ServiceCard from "../components/service/ServiceCard";
import { track } from "../lib/analytics";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;
  const related = service.related.map(getRelated).filter(Boolean).slice(0, 3);
  track("SERVICE_VIEW", { slug: service.slug });

  return (
    <>
      <Seo
        title={service.name}
        description={`${service.shortDescription} (demo service page)`}
        path={`/services/${service.slug}`}
        jsonLd={[
          serviceJsonLd(service.slug, service.name, service.shortDescription),
          faqJsonLd(service.faq),
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.name, path: `/services/${service.slug}` }]),
        ]}
      />
      {/* HERO */}
      <section className="border-b border-white/[0.06]">
        <div className="container-page grid-pattern py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted">
            <Link to="/" className="hover:text-ink">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link to="/services" className="hover:text-ink">Services</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page" className="text-ink">{service.name}</span>
          </nav>
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-accent ring-1 ring-inset ring-primary/20">
                  <Icon name={service.icon} size={24} />
                </span>
                <Badge tone="accent">{siteConfig.industries.find((i) => i.id === service.industry)?.label ?? service.industry}</Badge>
                {service.emergencyEligible && <Badge tone="danger"><Icon name="bolt" size={12} /> Emergency eligible</Badge>}
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">{service.name}</h1>
              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{service.shortDescription}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href={`/quote?service=${service.slug}`} variant="primary" className="!px-6 !py-3.5">Get an Instant Quote</ButtonLink>
                <ButtonLink href="/book" variant="secondary" className="!px-6 !py-3.5">Book Service</ButtonLink>
                {service.emergencyEligible && (
                  <ButtonLink href="/emergency" variant="danger" className="!px-6 !py-3.5"><Icon name="phone" size={16} /> Emergency</ButtonLink>
                )}
              </div>
            </div>
            <img src="/images/ui/dashboard-preview.svg" alt="Preview of the dispatch dashboard visual (marketing demo asset)" width={1200} height={800} loading="lazy" decoding="async" className="card hidden w-[420px] p-3 lg:block" />
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="section">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div className="card p-7">
            <p className="eyebrow text-danger">The problem</p>
            <h2 className="mt-2 text-xl font-extrabold text-ink">Why this happens</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{service.problem}</p>
          </div>
          <div className="card p-7">
            <p className="eyebrow">Our approach</p>
            <h2 className="mt-2 text-xl font-extrabold text-ink">How we handle it</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{service.solution}</p>
          </div>
        </div>
      </section>

      {/* EXPECTATIONS + PROCESS */}
      <section className="section border-y border-white/[0.06] bg-bg-2/60">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-ink">What to expect</h2>
            <ul className="mt-4 space-y-3">
              {service.expectations.map((e) => (
                <li key={e} className="flex gap-3 text-sm text-muted">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-success" /> {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-ink">The process</h2>
            <ol className="mt-4 space-y-4">
              {service.process.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-primary/12 text-xs font-extrabold text-accent ring-1 ring-inset ring-primary/25">{i + 1}</span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{p.title}</span>
                    <span className="block text-sm text-muted">{p.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faq.length > 0 && (
        <section className="section">
          <div className="container-page mx-auto max-w-3xl">
            <h2 className="mb-6 text-xl font-extrabold tracking-tight text-ink">{service.name} — common questions</h2>
            <Accordion items={service.faq.map((f) => ({ title: f.question, content: <p>{f.answer}</p> }))} />
          </div>
        </section>
      )}

      {/* RELATED + CTA */}
      <section className="section border-t border-white/[0.06] bg-bg-2/60">
        <div className="container-page">
          <h2 className="mb-6 text-xl font-extrabold tracking-tight text-ink">Related services</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => r && (
              <li key={r.kind === "service" ? r.service.slug : r.kind}>
                {r.kind === "service" ? (
                  <ServiceCard service={r.service} />
                ) : (
                  <Link
                    to="/emergency"
                    onClick={() => track("SERVICE_VIEW", { slug: "emergency" })}
                    className="card card-hover group flex h-full flex-col gap-3 border-danger/30 p-5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-danger/10 text-danger ring-1 ring-inset ring-danger/20">
                      <Icon name="bolt" size={22} />
                    </span>
                    <h3 className="text-base font-bold leading-snug text-ink">Emergency Service</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      Active damage or no heat/AC in extreme weather? Skip the queue and start here.
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-primary">
                      Get emergency help <Icon name="arrow-right" size={15} />
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <ButtonLink href={`/quote?service=${service.slug}`} variant="primary" className="!px-8 !py-4 !text-base">Request {service.name}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
