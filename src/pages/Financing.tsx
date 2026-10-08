import { Seo, breadcrumbJsonLd } from "../lib/seo";
import { FINANCING_COPY } from "../content/copy";
import Icon from "../components/ui/Icon";
import DemoBadge from "../components/ui/DemoBadge";
import { ButtonLink } from "../components/ui/Button";
import { siteConfig } from "../config/active";

export default function Financing() {
  if (!siteConfig.features.financingEnabled) {
    return <section className="section"><div className="container-page"><h1 className="text-3xl font-extrabold">Financing information</h1><p className="mt-3 text-muted">Contact us for payment options.</p></div></section>;
  }
  return (
    <>
      <Seo title="Financing" description="How financing works for major repairs and replacements. No lender terms are claimed in this demo." path="/financing" jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Financing", path: "/financing" }])]} />
      <section className="section">
        <div className="container-page mx-auto max-w-3xl">
          <p className="eyebrow">Payment options</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">{FINANCING_COPY.heading}</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{FINANCING_COPY.body}</p>
          <div className="mt-4"><DemoBadge text="no APR, terms or approval claims" /></div>
          <ol className="mt-10 space-y-4">
            {[
              ["Scope first", "A written scope from the diagnostic visit defines what financing would even cover."],
              ["Options presented honestly", "Eligible programs depend on the configured lender partner — none are invented here."],
              ["You approve before anything signs", "No applications started without your explicit go-ahead."],
            ].map(([t, d], i) => (
              <li key={t} className="card flex gap-4 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-amber/12 text-sm font-extrabold text-amber ring-1 ring-inset ring-amber/25">{i + 1}</span>
                <div><h2 className="text-sm font-bold text-ink">{t}</h2><p className="mt-1 text-sm text-muted">{d}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/quote" variant="primary">Get a quote first</ButtonLink>
            <ButtonLink href={`/tel:${siteConfig.business.phone}`} variant="secondary"><Icon name="phone" size={15} /> Ask about options</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
