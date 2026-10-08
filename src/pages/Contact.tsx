import { useState, type FormEvent } from "react";
import { Seo, localBusinessJsonLd, breadcrumbJsonLd } from "../lib/seo";
import { TextField, TextArea } from "../components/ui/Field";
import { Button } from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import DemoBadge from "../components/ui/DemoBadge";
import { SuccessState, ErrorState } from "../components/feedback/FormFeedback";
import { siteConfig } from "../config/active";
import { contactSchema, submitLead } from "../lib/leads";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (status === "sending") return;
    const parsed = contactSchema.safeParse(form);
    const e: Record<string, string> = {};
    if (!parsed.success) for (const i of parsed.error.issues) e[String(i.path[0])] = i.message;
    if (form.message.trim().length < 10) e.message = "Tell us a little more (10+ characters).";
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const r = await submitLead({ kind: "contact", description: form.message, contact: { name: form.name, phone: form.phone, email: form.email || undefined }, hasPhoto: false, submittedAt: new Date().toISOString() });
      setStatus(r.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  }

  return (
    <>
      <Seo title="Contact" description="Questions about coverage, scheduling or this website system? Use the form or call." path="/contact" jsonLd={[localBusinessJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])]} />
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">Talk to a person</h1>
            <dl className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3"><dt className="sr-only">Phone</dt><dd><a className="flex items-center gap-3 font-bold text-ink hover:text-primary" href={`tel:${siteConfig.business.phone}`}><Icon name="phone" size={17} className="text-amber" />{siteConfig.business.phone}</a></dd></div>
              <div className="flex items-center gap-3"><dt className="sr-only">Email</dt><dd><a className="flex items-center gap-3 text-muted hover:text-ink" href={`mailto:${siteConfig.business.email}`}><Icon name="quote" size={17} className="text-accent" />{siteConfig.business.email}</a></dd></div>
              <div className="flex items-start gap-3"><dt className="sr-only">Hours</dt><dd className="flex items-start gap-3 text-muted"><Icon name="clock" size={17} className="mt-0.5 text-accent" /><span>{siteConfig.business.hoursSummary.value} {!siteConfig.business.hoursSummary.verified && <DemoBadge text="hours not verified" />}</span></dd></div>
            </dl>
            <p className="mt-8 text-xs leading-relaxed text-muted">For urgent problems, calling always beats forms — that's why the call button sits everywhere.</p>
          </div>
          <form onSubmit={onSubmit} noValidate className="card p-6 md:p-8">
            {status === "sent" ? (
              <SuccessState title="Message received" body="This demo captured your message locally — nothing was sent to a real inbox. In production it routes through a serverless endpoint." />
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label="Name" required autoComplete="name" value={form.name} error={errors.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} error={errors.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <TextField className="mt-4" label="Email" type="email" autoComplete="email" value={form.email} error={errors.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <TextArea className="mt-4" label="How can we help?" required rows={5} value={form.message} error={errors.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                <input tabIndex={-1} autoComplete="off" aria-hidden="true" name="company_website" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
                {status === "error" && <div className="mt-4"><ErrorState title="Send failed" body="Please try again or call directly." onRetry={() => setStatus("idle")} /></div>}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <DemoBadge text="demo capture" />
                  <Button type="submit" variant="primary" disabled={status === "sending"} data-testid="contact-submit">{status === "sending" ? "Sending…" : "Send message"}</Button>
                </div>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
