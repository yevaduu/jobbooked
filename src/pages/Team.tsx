import { Seo, breadcrumbJsonLd } from "../lib/seo";
import Icon from "../components/ui/Icon";
import DemoBadge from "../components/ui/DemoBadge";
import { ButtonLink } from "../components/ui/Button";

const ROLES = [
  { role: "Dispatcher", name: "Demo Role", detail: "Answers quickly, triages urgency, keeps arrival windows honest." },
  { role: "Lead HVAC Technician", name: "Demo Role", detail: "Diagnosis-first approach; explains findings before recommending work." },
  { role: "Plumbing Technician", name: "Demo Role", detail: "Leak detection, repipes and water heaters with minimal disruption." },
  { role: "Install Crew Lead", name: "Demo Role", detail: "Protects the home, labels everything, walks you through the new system." },
];

export default function Team() {
  return (
    <>
      <Seo title="Team" description="Template team page demonstrating role-based trust building. All members are fictional demo roles." path="/team" jsonLd={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Team", path: "/team" }])]} />
      <section className="section">
        <div className="container-page">
          <p className="eyebrow">The people</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">Roles that earn trust</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Real companies show real faces with real names. To avoid fabricating people, this demo shows the structure with clearly
            fictional roles. <DemoBadge text="no real individuals depicted" />
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r) => (
              <li key={r.role} className="card p-5 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-white/[0.05] ring-1 ring-inset ring-white/10">
                  <Icon name="truck" size={28} className="text-accent" />
                </span>
                <h2 className="mt-4 text-sm font-extrabold text-ink">{r.role}</h2>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">{r.name}</p>
                <p className="mt-3 text-xs leading-relaxed text-muted">{r.detail}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center"><ButtonLink href="/contact" variant="secondary">Talk to the (demo) front desk</ButtonLink></div>
        </div>
      </section>
    </>
  );
}
