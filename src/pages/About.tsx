import { Link } from "react-router-dom";
import { Seo, localBusinessJsonLd, breadcrumbJsonLd } from "../lib/seo";
import { siteConfig } from "../config/active";
import Icon from "../components/ui/Icon";
import DemoBadge from "../components/ui/DemoBadge";
import Badge from "../components/ui/Badge";
import dashboardUrl from "./assetRefs";

export default function About() {
  return (
    <>
      <Seo title="About" description="About the JOBBOOKED demo company and the website system behind it." path="/about" jsonLd={[localBusinessJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])]} />
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">{siteConfig.business.name}</h1>
            <div className="mt-3"><DemoBadge text="fictional company — this is a product demo" /></div>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
              This page demonstrates how an established home-service company presents itself: composed, specific and respectful of
              the reader's intelligence. The fictional company exists to show the template; the real product is the system underneath.
            </p>
            <h2 className="mt-10 text-xl font-extrabold tracking-tight text-ink">Built on the JOBBOOKED system</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Every element on this site runs from configuration: business identity, services, areas, trust claims and conversion flows.
              Rebranding for another company means editing one typed config file and swapping content packs — never rewriting components.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { t: "Discovery first", d: "Visitors self-select within seconds via service match." },
                { t: "Trust with receipts", d: "Claims render only when verified — otherwise visibly badged." },
                { t: "Conversion everywhere", d: "Quote, book and call paths on every screen size." },
                { t: "Vertical-ready", d: "HVAC and plumbing today; electrical, roofing and more by config." },
              ].map((f) => (
                <li key={f.t} className="card p-4">
                  <h3 className="text-sm font-bold text-ink">{f.t}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{f.d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Badge tone="accent"><Icon name="analytics" size={13} /> Dashboard visual below is marketing artwork</Badge>
              <Link to="/team" className="text-sm font-semibold text-primary hover:underline">Meet the (demo) team →</Link>
            </div>
          </div>
          <div>
            <img src={dashboardUrl.dashboard} alt="JOBBOOKED dispatch dashboard preview — marketing visual only, not a live customer portal" width={1200} height={800} loading="lazy" decoding="async" className="card w-full p-3 shadow-hero" />
            <p className="mt-3 text-xs text-muted">The operations dashboard shown in deployments is a marketing visual. A future owner portal would be a separate authenticated product — never faked here.</p>
          </div>
        </div>
      </section>
    </>
  );
}
