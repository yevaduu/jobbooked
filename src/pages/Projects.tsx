import { Seo, breadcrumbJsonLd } from "../lib/seo";
import BeforeAfter from "../components/conversion/BeforeAfter";
import DemoBadge from "../components/ui/DemoBadge";
import ResponsiveImage from "../components/ui/ResponsiveImage";
import { ButtonLink } from "../components/ui/Button";

const SHOWCASE = [
  { img: "exterior-evening", title: "Whole-home comfort upgrade", body: "Replacement routing and airflow rebalancing — demo artwork.", tag: "HVAC" },
  { img: "commercial-interior", title: "Commercial mechanical room", body: "Serviceable layout with clear labeling — demo artwork.", tag: "Commercial" },
  { img: "plumbing-shop", title: "Fixture & supply refresh", body: "Age-appropriate materials chosen for longevity — demo artwork.", tag: "Plumbing" },
];

export default function Projects() {
  return (
    <>
      <Seo title="Projects" description="Featured project showcase with before/after comparison. All visuals are demonstration artwork." path="/projects" jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])]} />
      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Proof of craft</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">Featured projects</h1>
            </div>
            <DemoBadge text="demo artwork — not real job photos" />
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Real installs earn trust through specifics: what failed, what changed, and how it was tested. This gallery demonstrates
            the template; production deployments swap in photographed jobs one-for-one.
          </p>
          <div className="mt-10"><BeforeAfter /></div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {SHOWCASE.map((p) => (
              <li key={p.title} className="card overflow-hidden">
                <ResponsiveImage
                  src={`/images/backgrounds/${p.img}-1600.jpg`}
                  sources={[{ srcSet: `/images/backgrounds/${p.img}-800.jpg 800w, /images/backgrounds/${p.img}-1600.jpg 1600w`, type: "image/jpeg" }]}
                  alt={`${p.title} — demonstration artwork`} width={1600} height={900} sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">{p.tag}</span>
                  <h2 className="mt-1.5 text-base font-bold text-ink">{p.title}</h2>
                  <p className="mt-1 text-sm text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <ButtonLink href="/quote" variant="primary">Start your project request</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
