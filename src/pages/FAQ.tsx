import { Seo, faqJsonLd, breadcrumbJsonLd } from "../lib/seo";
import Accordion from "../components/ui/Accordion";
import { FAQ_HOME } from "../content/copy";
import { ButtonLink } from "../components/ui/Button";

const EXTRA = [
  { question: "Do you serve commercial buildings?", answer: "The system supports a commercial services vertical as a separate content pack. This demo focuses on residential HVAC and plumbing." },
  { question: "How fast are emergency responses?", answer: "Response-time claims only appear when a company verifies them in configuration. This demo deliberately publishes none." },
  { question: "Are your reviews real?", answer: "Any review shown here is labeled DEMO. Verified third-party reviews replace them in production deployments." },
];

export default function FAQ() {
  const all = [...FAQ_HOME, ...EXTRA];
  return (
    <>
      <Seo title="FAQ" description="Frequently asked questions about the quote flow, booking, pricing policy and this demonstration site." path="/faq" jsonLd={[faqJsonLd(all), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])]} />
      <section className="section">
        <div className="container-page mx-auto max-w-3xl">
          <p className="eyebrow">Answers</p>
          <h1 className="mt-2 mb-8 text-3xl font-extrabold tracking-tight md:text-5xl">Frequently asked questions</h1>
          <Accordion items={all.map((f) => ({ title: f.question, content: <p>{f.answer}</p> }))} />
          <div className="mt-10 text-center">
            <p className="text-sm text-muted">Still unsure?</p>
            <ButtonLink href="/contact" variant="secondary" className="mt-3">Ask directly</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
