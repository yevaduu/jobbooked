import { Seo } from "../lib/seo";
import DemoBadge from "../components/ui/DemoBadge";
import { siteConfig } from "../config/active";

export default function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const privacy = kind === "privacy";
  return (
    <>
      <Seo title={privacy ? "Privacy Policy" : "Terms of Service"} description={privacy ? "Demo privacy policy for the JOBBOOKED website system." : "Demo terms for the JOBBOOKED website system."} path={privacy ? "/privacy" : "/terms"} noindex={siteConfig.isDemoSite} />
      <section className="section">
        <div className="container-page mx-auto max-w-3xl">
          <p className="eyebrow">{privacy ? "Privacy" : "Legal"}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">{privacy ? "Privacy Policy" : "Terms of Service"}</h1>
          <div className="mt-3"><DemoBadge text="template legal copy — not reviewed advice" /></div>
          <div className="prose-demo mt-8 space-y-6 text-sm leading-relaxed text-muted">
            {(privacy
              ? [
                  ["Data we collect", "Quote, booking and contact forms collect only what you type: name, phone, optional email, problem description and optional photos. Analytics are disabled by default in this configuration."],
                  ["How leads are handled", "Form data posts to a single configured endpoint (serverless proxy). Credentials for any CRM live server-side, never in the browser bundle."],
                  ["No fabricated claims", "This demo does not store submissions on a real server; they resolve locally to demonstrate UX states."],
                  ["Your choices", "Because analytics default to off, there is nothing to opt out of by default. Deployments enabling analytics disclose them here."],
                ]
              : [
                  ["Demonstration service", "This site presents a fictional company ('JobBooked Demo Co.') to demonstrate a website product. Nothing here forms a real contract for services."],
                  ["Quotes & availability", "Quote requests and booking slots shown are simulated. No pricing, warranty or response-time commitments exist."],
                  ["Content ownership", "Design system, artwork and copy templates belong to JOBBOOKED; deployed business content belongs to the operating company."],
                  ["Acceptable use", "Automated scraping of conversion endpoints is prohibited; honeypot fields and rate-limit hooks are present."],
                ]
            ).map(([h, b]) => (
              <div key={h}><h2 className="text-base font-bold text-ink">{h}</h2><p className="mt-2">{b}</p></div>
            ))}
            <p className="border-t border-white/[0.07] pt-6 text-xs">Questions: <a className="underline" href={`mailto:${siteConfig.business.email}`}>{siteConfig.business.email}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
