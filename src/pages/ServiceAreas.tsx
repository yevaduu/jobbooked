import { Link } from "react-router-dom";
import { Seo, breadcrumbJsonLd } from "../lib/seo";
import { siteConfig } from "../config/active";
import Icon from "../components/ui/Icon";
import DemoBadge from "../components/ui/DemoBadge";
import { ButtonLink } from "../components/ui/Button";

export default function ServiceAreas() {
  return (
    <>
      <Seo title="Service Areas" description="Coverage map template with dedicated pages per community. All areas listed here are fictional demonstrations." path="/service-areas" jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Service Areas", path: "/service-areas" }])]} />
      <section className="section">
        <div className="container-page">
          <p className="eyebrow">Coverage</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">Service areas</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Local pages built from configuration: each area gets housing context, common service needs and a direct quote path.
          </p>
          <div className="mt-4"><DemoBadge text="all areas below are fictional" /></div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.areas.map((a) => (
              <li key={a.slug}>
                <Link to={`/service-areas/${a.slug}`} className="card card-hover block p-5">
                  <span className="flex items-center gap-2 text-accent"><Icon name="location" size={17} /><span className="text-[10px] font-bold uppercase tracking-[0.16em]">DEMO AREA</span></span>
                  <h2 className="mt-2 text-base font-bold text-ink">{a.name}</h2>
                  <p className="text-xs text-muted">{a.region}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.blurb}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="card mt-12 flex flex-col items-center justify-between gap-4 p-8 sm:flex-row">
            <div>
              <h2 className="text-lg font-extrabold text-ink">Don't see your neighborhood?</h2>
              <p className="mt-1 text-sm text-muted">Coverage expands by editing configuration — ask and we'll confirm.</p>
            </div>
            <ButtonLink href="/contact" variant="secondary">Check my address</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
