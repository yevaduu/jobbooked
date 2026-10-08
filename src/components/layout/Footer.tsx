import { Link } from "react-router-dom";
import Logo from "../navigation/Logo";
import Icon from "../ui/Icon";
import DemoBadge from "../ui/DemoBadge";
import { siteConfig } from "../../config/active";

export default function Footer() {
  const b = siteConfig.business;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/[0.07] bg-bg-2 pb-24 pt-14 md:pb-14" aria-label="Site footer">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {b.name} — {b.tagline} A premium demo website system showing how local home-service companies convert visitors into booked jobs.
            </p>
            <div className="mt-4"><DemoBadge text="Entire site is a product demo" /></div>
            {b.social.length > 0 && (
              <ul className="mt-4 flex gap-3" aria-label="Social links">
                {b.social.map((s) => (
                  <li key={s.label}><a className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline" href={s.url} rel="noopener noreferrer" target="_blank">{s.label}</a></li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer services">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted">Services</h2>
            <ul className="space-y-2 text-sm">
              {siteConfig.services.filter((s) => s.featuredOnHome).slice(0, 6).map((s) => (
                <li key={s.slug}><Link className="text-muted transition-colors duration-fast hover:text-ink" to={`/services/${s.slug}`}>{s.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer company">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted">Company</h2>
            <ul className="space-y-2 text-sm">
              <li><Link className="text-muted hover:text-ink" to="/about">About</Link></li>
              <li><Link className="text-muted hover:text-ink" to="/team">Team</Link></li>
              <li><Link className="text-muted hover:text-ink" to="/projects">Projects</Link></li>
              <li><Link className="text-muted hover:text-ink" to="/financing">Financing</Link></li>
              <li><Link className="text-muted hover:text-ink" to="/faq">FAQ</Link></li>
              <li><Link className="text-muted hover:text-ink" to="/contact">Contact</Link></li>
              {siteConfig.demoRequest?.enabled && (
                <li><Link className="text-accent hover:text-primary" to="/demo-request">{siteConfig.demoRequest.primaryCta}</Link></li>
              )}
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted">Service Areas</h2>
            <ul className="space-y-2 text-sm">
              {siteConfig.areas.map((a) => (
                <li key={a.slug}>
                  <Link className="text-muted hover:text-ink" to={`/service-areas/${a.slug}`}>
                    {a.name} <span className="text-[10px] uppercase text-amber">(demo)</span>
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mb-2 mt-6 text-xs font-bold uppercase tracking-[0.16em] text-muted">Contact</h2>
            <a href={`tel:${b.phone}`} className="flex items-center gap-2 text-sm font-semibold text-ink"><Icon name="phone" size={15} /> {b.phone}</a>
            <a href={`mailto:${b.email}`} className="mt-1.5 flex items-center gap-2 text-sm text-muted"><Icon name="location" size={15} />{b.email}</a>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {b.legalName ?? b.name}. Fictional demo entity — not a real company.</p>
          <p className="flex gap-4">
            <Link className="hover:text-ink" to="/privacy">Privacy</Link>
            <Link className="hover:text-ink" to="/terms">Terms</Link>
            <Link className="hover:text-ink" to="/offline">Offline status</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
