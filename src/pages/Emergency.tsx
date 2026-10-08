import { useState } from "react";
import { Seo } from "../lib/seo";
import EmergencyPanel from "../components/conversion/EmergencyPanel";
import Icon from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { TextArea } from "../components/ui/Field";
import { siteConfig } from "../config/active";
import { submitLead, contactSchema } from "../lib/leads";
import { track } from "../lib/analytics";
import DemoBadge from "../components/ui/DemoBadge";

export default function Emergency() {
  const [desc, setDesc] = useState("");
  const [phone, setPhone] = useState("");
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function send() {
    const parsed = contactSchema.safeParse({ name: "Emergency caller", phone, email: "" });
    const e: Record<string, string> = {};
    if (desc.trim().length < 10) e.desc = "Even one sentence helps dispatch prepare.";
    if (!parsed.success) e.phone = "Valid callback number required.";
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const r = await submitLead({
        kind: "emergency",
        serviceSlug: "emergency-plumbing",
        urgency: "emergency",
        description: desc,
        contact: { name: "Emergency caller", phone },
        hasPhoto: Boolean(photoName),
        submittedAt: new Date().toISOString(),
      });
      setStatus(r.ok ? "sent" : "error");
      track("EMERGENCY_START", { surface: "emergency-form" });
    } catch { setStatus("error"); }
  }

  return (
    <>
      <Seo
        title="Emergency Service"
        description="Priority routing for urgent HVAC and plumbing problems. Call first, then send details and photos. Demo emergency flow."
        path="/emergency"
        noindex={false}
      />
      <section className="section">
        <div className="container-page mx-auto max-w-3xl space-y-8">
          <EmergencyPanel />
          <div className="card p-6 md:p-8">
            <h2 className="text-lg font-extrabold text-ink">Describe the problem</h2>
            <p className="mt-1 text-sm text-muted">Short and specific beats long. What broke, where, and what you see.</p>
            <div className="mt-5 space-y-4">
              <TextArea label="What's happening?" required rows={4} value={desc} error={errors.desc} onChange={(e) => setDesc(e.target.value)} placeholder="Example: water pouring from a pipe under the kitchen sink, main valve not fully closing." />
              <div>
                <label className="label" htmlFor="cb">Callback phone <span className="ml-1 text-danger" aria-hidden="true">*</span></label>
                <input id="cb" type="tel" inputMode="tel" className={`input ${errors.phone ? "input-error" : ""}`} value={phone} aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "cb-err" : undefined} onChange={(e) => setPhone(e.target.value)} />
                {errors.phone && <p id="cb-err" className="field-error" role="alert"><span aria-hidden="true">✕</span> {errors.phone}</p>}
              </div>
              <div>
                <label className="label" htmlFor="ep">Attach a photo (optional)</label>
                <input id="ep" type="file" accept="image/*" onChange={(e) => setPhotoName(e.target.files?.[0]?.name ?? null)} className="block w-full max-w-full text-sm text-muted file:mr-3 file:max-w-[45%] file:truncate file:rounded-md file:border file:border-white/15 file:bg-white/[0.04] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink" />
                {photoName && (
                  <p className="mt-1 break-all text-xs text-muted">
                    <Icon name="camera" size={12} className="mr-1 inline" aria-hidden="true" />Selected: {photoName}
                    <span className="ml-2 rounded-pill border border-warn/40 bg-warn/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-warn">Demo — not uploaded</span>
                  </p>
                )}
              </div>
              {status === "sent" && (
                <div role="status" className="rounded-md border border-success/40 bg-success/10 px-4 py-3 text-sm text-success">
                  <Icon name="check" size={14} className="mr-1.5 inline" /> Priority request received ({siteConfig.business.phone} remains the fastest channel).
                </div>
              )}
              {status === "error" && (
                <div role="alert" className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">Send failed — please call instead.</div>
              )}
              <div className="flex items-center justify-between gap-3">
                <DemoBadge text="demo dispatch" />
                <Button onClick={send} variant="danger" disabled={status === "sending"} className="!px-8">
                  {status === "sending" ? "Sending…" : "Request Emergency Help"}
                </Button>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <h2 className="text-base font-bold text-ink">While you wait</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li className="flex gap-2"><Icon name="check" size={15} className="mt-0.5 shrink-0 text-accent" /> Locate your main water shutoff now — most are near the meter or where the line enters the house.</li>
              <li className="flex gap-2"><Icon name="check" size={15} className="mt-0.5 shrink-0 text-accent" /> Breaker off for flooded outlets or sparking appliances.</li>
              <li className="flex gap-2"><Icon name="check" size={15} className="mt-0.5 shrink-0 text-accent" /> Photograph damage for insurance before cleaning up.</li>
              <li className="flex gap-2"><Icon name="shield" size={15} className="mt-0.5 shrink-0 text-danger" /> Gas smell or active electrical danger: leave first, call the utility, then us.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
