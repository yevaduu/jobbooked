import { Link } from "react-router-dom";
import { Seo, breadcrumbJsonLd } from "../lib/seo";
import { siteConfig } from "../config/active";
import ServiceCard from "../components/service/ServiceCard";
import Icon from "../components/ui/Icon";
import { ButtonLink } from "../components/ui/Button";

export default function Services() {
  const groups = siteConfig.industries.map((ind) => ({
    ind,
    services: siteConfig.services.filter((s) => s.industry === ind.id),
  }));
  return (
    <>
      <Seo
        title="Services"
        description="HVAC and plumbing services — repair, installation, maintenance and emergency response. Demo service catalog."
        path="/services"
        jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]}
      />
      <section className="section">
        <div className="container-page">
          <p className="eyebrow">Service catalog</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">Services that answer real questions</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Every service page follows the same discovery pattern: what's going wrong, how we fix it, what to expect on the day,
            and a direct path to quote or booking. Content is driven by configuration packs.
          </p>
          {groups.map(({ ind, services }) => (
            <div key={ind.id} className="mt-12">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-accent ring-1 ring-inset ring-primary/20">
                  <Icon name={ind.id === "hvac" ? "hvac" : "plumbing"} size={19} />
                </span>
                <h2 className="text-xl font-extrabold tracking-tight text-ink">{ind.label}</h2>
                <span className="text-xs uppercase tracking-[0.16em] text-muted">{services.length} services</span>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((s) => (
                  <li key={s.slug}><ServiceCard service={s} /></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="card mt-14 flex flex-col items-center justify-between gap-4 p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-lg font-extrabold text-ink">Not sure which service you need?</h2>
              <p className="mt-1 text-sm text-muted">Describe the problem — the quote flow routes it correctly.</p>
            </div>
            <div className="flex gap-3">
              <ButtonLink href="/quote" variant="primary">Start a quote</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Ask a question</ButtonLink>
            </div>
          </div>
          <p className="mt-8 text-xs text-muted">Future verticals (electrical, roofing, pest control…) plug in as additional content packs — no component changes required. See <Link className="underline" to="/about">how this system works</Link>.</p>
        </div>
      </section>
    </>
  );
}
