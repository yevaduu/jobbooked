import { Link } from "react-router-dom";
import { Seo } from "../lib/seo";
import Icon from "../components/ui/Icon";
import { ButtonLink } from "../components/ui/Button";
import { siteConfig } from "../config/active";

export default function ThankYou() {
  return (
    <>
      <Seo title="Thank You" description="Request received confirmation." path="/thank-you" noindex />
      <section className="section">
        <div className="container-page mx-auto max-w-xl text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-success/15 text-success ring-1 ring-inset ring-success/30"><Icon name="check" size={32} /></span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">Thanks — request received</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">Next steps in production: confirmation by text/email, a scheduled arrival window, and a technician who arrives with the right parts.</p>
          <ul className="mt-8 space-y-3 text-left">
            {[["calendar", "Book an arrival window while you wait", "/book"], ["analytics", "See how the dispatch side works", "/projects"], ["phone", "Need to change something? Call", "/contact"]].map(([ic, t, to]) => (
              <li key={t}><Link to={to} className="card card-hover flex items-center gap-4 p-4 text-sm font-semibold text-ink"><Icon name={ic} size={18} className="text-accent" /> {t} →</Link></li>
            ))}
          </ul>
          <ButtonLink href="/" variant="secondary" className="mt-8">Back home</ButtonLink>
          <p className="mt-6 text-xs text-muted">Or call <a className="font-bold text-ink" href={`tel:${siteConfig.business.phone}`}>{siteConfig.business.phone}</a></p>
        </div>
      </section>
    </>
  );
}
