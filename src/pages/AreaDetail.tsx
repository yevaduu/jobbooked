import { Link, useParams } from "react-router-dom";
import { Seo, breadcrumbJsonLd } from "../lib/seo";
import { siteConfig } from "../config/active";
import { getArea } from "../config/site";
import Icon from "../components/ui/Icon";
import DemoBadge from "../components/ui/DemoBadge";
import { ButtonLink } from "../components/ui/Button";
import ServiceCard from "../components/service/ServiceCard";
import NotFound from "./NotFound";
import { track } from "../lib/analytics";

export default function AreaDetail() {
  const { slug = "" } = useParams();
  const area = getArea(slug);
  if (!area) return <NotFound />;
  track("SERVICE_AREA_VIEW", { slug: area.slug });
  const services = siteConfig.services.filter((s) => s.featuredOnHome).slice(0, 6);
  return (
    <>
      <Seo
        title={`${area.name} — Service Area`}
        description={`Demonstration area page for ${area.name}, ${area.region}. Fictional coverage used to show the template.`}
        path={`/service-areas/${area.slug}`}
        jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Service Areas", path: "/service-areas" }, { name: area.name, path: `/service-areas/${area.slug}` }])]}
      />
      <section className="border-b border-white/[0.06]">
        <div className="container-page grid-pattern py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted">
            <Link to="/" className="hover:text-ink">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link to="/service-areas" className="hover:text-ink">Service Areas</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page" className="text-ink">{area.name}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <Icon name="location" size={26} className="text-accent" />
            <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">{area.name}</h1>
            <span className="text-sm text-muted">{area.region}</span>
          </div>
          <div className="mt-3"><DemoBadge text="fictional location — no real coverage claimed" /></div>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">{area.blurb} In production this section covers housing stock, common equipment ages and seasonal patterns for the community.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/quote" variant="primary">Request service in {area.name}</ButtonLink>
            <ButtonLink href="/book" variant="secondary">Book online</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-page">
          <h2 className="mb-6 text-xl font-extrabold tracking-tight text-ink">Popular in this area</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (<li key={s.slug}><ServiceCard service={s} /></li>))}
          </ul>
        </div>
      </section>
    </>
  );
}
