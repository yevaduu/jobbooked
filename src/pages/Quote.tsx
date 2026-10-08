import { Seo, breadcrumbJsonLd } from "../lib/seo";
import QuoteStepper from "../components/conversion/QuoteStepper";
import Icon from "../components/ui/Icon";
import { siteConfig } from "../config/active";

export default function Quote() {
  return (
    <>
      <Seo
        title="Get a Quote"
        description="Request a quote in five short steps: service, problem, urgency, location, contact. Demo quote engine."
        path="/quote"
        jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Quote", path: "/quote" }])]}
      />
      <section className="section">
        <div className="container-page">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="eyebrow">Quote engine</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Tell us the problem — we'll route it right</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Progress is saved while you browse this tab. No prices are invented; a real company configures ranges when ready.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-pill border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-muted">
              <Icon name="phone" size={13} className="text-amber" /> Faster? Call <a className="font-bold text-ink underline underline-offset-2" href={`tel:${siteConfig.business.phone}`}>{siteConfig.business.phone}</a>
            </p>
          </div>
          <QuoteStepper />
        </div>
      </section>
    </>
  );
}
