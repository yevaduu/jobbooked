import { Link } from "react-router-dom";
import { Seo } from "../lib/seo";
import Icon from "../components/ui/Icon";
import { ButtonLink } from "../components/ui/Button";
import { siteConfig } from "../config/active";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="That page doesn't exist." path="/404" noindex />
      <section className="section">
        <div className="container-page mx-auto max-w-lg text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-2 text-5xl font-extrabold tracking-tight md:text-7xl">Off the route</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">This page doesn't exist — but your problem still has a fix. Start from one of these:</p>
          <nav aria-label="Helpful links" className="mt-8 grid gap-3 text-left">
            {[["/services", "Browse all services"], ["/quote", "Request a quote"], ["/emergency", "Emergency help"], ["/service-areas", "Coverage areas"]].map(([to, label]) => (
              <Link key={to} to={to} className="card card-hover flex items-center justify-between p-4 text-sm font-bold text-ink">{label}<Icon name="arrow-right" size={16} className="text-primary" /></Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" variant="primary" className="!px-7">Back home</ButtonLink>
            <ButtonLink href={`tel:${siteConfig.business.phone}`} variant="amber"><Icon name="phone" size={15} /> Call instead</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
