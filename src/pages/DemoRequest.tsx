import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Seo, breadcrumbJsonLd, localBusinessJsonLd } from "../lib/seo";
import { TextField, TextArea, Select } from "../components/ui/Field";
import { Button, ButtonLink } from "../components/ui/Button";
import DemoBadge from "../components/ui/DemoBadge";
import { SuccessState, ErrorState } from "../components/feedback/FormFeedback";
import { siteConfig } from "../config/active";
import { submitLead } from "../lib/leads";
import { track } from "../lib/analytics";
import { z } from "zod";

/** Prospect-conversion capture (JOBBOOKED product demo, not a client lead form). */
const demoRequestSchema = z.object({
  businessName: z.string().trim().min(2, "Enter your business name"),
  industry: z.string().trim().min(1, "Select an industry"),
  cityCountry: z.string().trim().min(2, "Enter your city and country"),
  website: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(v), "Enter a valid website URL"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s().-]{6,}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  services: z.string().trim().optional(),
  goal: z.string().trim().max(1200, "Keep it under 1200 characters").optional(),
});

type Values = z.infer<typeof demoRequestSchema>;
const EMPTY: Values = {
  businessName: "",
  industry: "",
  cityCountry: "",
  website: "",
  phone: "",
  email: "",
  services: "",
  goal: "",
};

const INDUSTRIES = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Roofing",
  "Pest Control",
  "Garage Door",
  "Landscaping",
  "Cleaning",
  "Remodeling",
  "Handyman",
  "Appliance Repair",
  "Commercial Services",
];

export default function DemoRequest() {
  const cfg = siteConfig.demoRequest;
  const [form, setForm] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (!cfg?.enabled) {
    return (
      <>
        <Seo title="Demo Request" description="This site does not accept product demo requests." path="/demo-request" noindex />
        <section className="section">
          <div className="container-page">
            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Demo requests are disabled</h1>
            <p className="mt-4 max-w-prose text-muted">
              This configuration does not include the JOBBOOKED product-demo intake form.
            </p>
            <ButtonLink href="/" className="mt-8" variant="secondary">Back home</ButtonLink>
          </div>
        </section>
      </>
    );
  }

  function set<K extends keyof Values>(key: K) {
    return (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: ev.target.value }));
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (status === "sending") return; // duplicate-submission guard
    const parsed = demoRequestSchema.safeParse(form);
    const e: Record<string, string> = {};
    if (!parsed.success) for (const i of parsed.error.issues) e[String(i.path[0])] = i.message;
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const r = await submitLead({
        kind: "demo-request",
        description: JSON.stringify(form),
        contact: { name: form.businessName, phone: form.phone, email: form.email },
        hasPhoto: false,
        submittedAt: new Date().toISOString(),
      });
      setStatus(r.ok ? "sent" : "error");
      if (r.ok) track("DEMO_REQUEST_SUBMIT", { industry: form.industry });
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Seo
        title="Request a Demo"
        description="See how a premium JobBooked website would present your home-service business. Request a demo or a custom preview."
        path="/demo-request"
        jsonLd={[localBusinessJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Demo Request", path: "/demo-request" }])]}
      />
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">For business owners</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">{cfg.headline}</h1>
            <p className="mt-4 max-w-prose leading-relaxed text-muted">{cfg.supporting}</p>
            <ul className="mt-8 space-y-3 text-sm text-muted">
              <li className="flex gap-3"><span aria-hidden="true" className="text-accent">→</span>A working quote, booking and emergency flow — configured for your trade.</li>
              <li className="flex gap-3"><span aria-hidden="true" className="text-accent">→</span>Your branding, services and areas — never stock-template copy.</li>
              <li className="flex gap-3"><span aria-hidden="true" className="text-accent">→</span>Mobile-first, fast and built to turn visitors into calls.</li>
            </ul>
            <p className="mt-8 text-xs text-muted">
              Prefer email? <a className="underline hover:text-ink" href={`mailto:${siteConfig.business.email}`}>{siteConfig.business.email}</a>
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate className="card p-6 md:p-8">
            {status === "sent" ? (
              <SuccessState
                title="Request received"
                body="This is a demo environment — your request was captured locally and was not sent to a real CRM or inbox. In production it routes through a secured serverless endpoint."
              />
            ) : status === "error" ? (
              <ErrorState
                title="Something went wrong"
                body="Your request could not be captured. Please try again, or call us directly."
                onRetry={() => setStatus("idle")}
              />
            ) : (
              <>
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="text-lg font-bold tracking-tight">Tell us about your business</h2>
                  <DemoBadge text="demo intake" />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="Business name" required value={form.businessName} onChange={set("businessName")} error={errors.businessName} autoComplete="organization" />
                  <Select label="Industry" required value={form.industry} onChange={set("industry")} error={errors.industry}>
                    <option value="">Select…</option>
                    {INDUSTRIES.map((i) => (<option key={i} value={i}>{i}</option>))}
                  </Select>
                  <TextField label="City / Country" required value={form.cityCountry} onChange={set("cityCountry")} error={errors.cityCountry} placeholder="e.g. Austin, US" />
                  <TextField label="Current website (optional)" type="url" value={form.website} onChange={set("website")} error={errors.website} placeholder="yourcompany.com" />
                  <TextField label="Phone" required type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" />
                  <TextField label="Email" required type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                </div>
                <div className="mt-5">
                  <TextField label="Main services (optional)" value={form.services} onChange={set("services")} placeholder="e.g. AC repair, water heaters, drain cleaning" />
                </div>
                <div className="mt-5">
                  <TextArea label="What would you like to improve? (optional)" rows={4} value={form.goal} onChange={set("goal")} error={errors.goal} placeholder="Leads, bookings, credibility, mobile experience…" hint={`${(form.goal ?? "").length}/1200`} />
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button type="submit" loading={status === "sending"} disabled={status === "sending"} full className="sm:w-auto" data-testid="demo-request-submit">
                    {cfg.primaryCta}
                  </Button>
                  <ButtonLink href="/contact" variant="secondary" className="justify-center">
                    {cfg.secondaryCta}
                  </ButtonLink>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  No obligation, no automated sales sequence. We reply personally. This form runs in demo mode — submissions stay in this browser session.
                </p>
              </>
            )}
          </form>
        </div>
      </section>
      <section aria-labelledby="dr-back" className="pb-section">
        <div className="container-page">
          <p id="dr-back" className="text-sm text-muted">
            Just exploring the demo? <Link className="underline hover:text-ink" to="/">Back to the homepage</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
