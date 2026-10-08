import { Seo, breadcrumbJsonLd } from "../lib/seo";
import ReviewsSection from "../components/trust/ReviewsSection";
import { ButtonLink } from "../components/ui/Button";

export default function Reviews() {
  return (
    <>
      <Seo title="Reviews" description="Customer reviews hub. Unverified samples are clearly badged; the layout also handles zero-review states gracefully." path="/reviews" jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews" }])]} />
      <section className="section">
        <div className="container-page">
          <ReviewsSection />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            Production deployments connect verified sources (Google, service-platform feeds). The aggregate rating schema is emitted
            only when verified reviews exist — search engines never see fabricated stars from this template.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/quote" variant="primary">Become a review worth reading</ButtonLink>
            <ButtonLink href="/about" variant="secondary">Why claims are gated here</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
