import { useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProgressSteps from "../ui/ProgressSteps";
import Icon from "../ui/Icon";
import Badge from "../ui/Badge";
import DemoBadge from "../ui/DemoBadge";
import { Button, ButtonLink } from "../ui/Button";
import { TextArea, TextField, Select } from "../ui/Field";
import { QUOTE_STEPS, useQuoteState } from "../../hooks/useQuoteState";
import { siteConfig } from "../../config/active";
import { getService } from "../../config/site";
import { contactSchema, fileUploader, submitLead } from "../../lib/leads";
import { track } from "../../lib/analytics";
import type { QuoteUrgency } from "../../types";

const URGENCIES: { id: QuoteUrgency; label: string; note: string }[] = [
  { id: "emergency", label: "Right now — emergency", note: "Active damage or safety concern" },
  { id: "today", label: "Today", note: "Same-day request if possible" },
  { id: "this-week", label: "This week", note: "Soon but not urgent" },
  { id: "flexible", label: "Flexible", note: "Planning ahead" },
];

export default function QuoteStepper() {
  const { state, patch, goto, reset } = useQuoteState();
  const [params] = useSearchParams();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [ref_, setRef] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const prefillKeyRef = useRef<string | null>(null);

  // Prefill from query params (?service=slug&urgency=emergency). A fresh visit
  // with explicit query params starts a new quote; a bare /quote visit resumes
  // the saved session (progress preservation requirement).
  const svcParam = params.get("service");
  const urgParam = params.get("urgency") as QuoteUrgency | null;
  const prefillKey = `${svcParam ?? ""}|${urgParam ?? ""}`;
  useMemo(() => {
    if (!svcParam && !urgParam) return; // nothing to prefill -> resume session
    if (prefillKeyRef.current === prefillKey) return; // already applied
    prefillKeyRef.current = prefillKey;
    reset();
    if (svcParam && getService(svcParam)) patch({ serviceSlug: svcParam });
    if (urgParam && URGENCIES.some((u) => u.id === urgParam)) patch({ urgency: urgParam });
  }, [svcParam, urgParam, prefillKey]); // eslint-disable-line react-hooks/exhaustive-deps -- refs are stable; only param changes should re-run

  const service = state.serviceSlug ? getService(state.serviceSlug) : undefined;
  const isEmergency = state.urgency === "emergency";

  function validateStep(): boolean {
    const e: Record<string, string> = {};
    if (state.step === 0 && !state.serviceSlug) e.service = "Choose the service you need.";
    if (state.step === 1 && state.description.trim().length < 10) e.description = "Please add a little more detail (at least 10 characters).";
    if (state.step === 2 && !state.urgency) e.urgency = "Tell us how soon you need help.";
    if (state.step === 3 && !state.areaSlug) e.area = "Select your area so we can route the request.";
    if (state.step === 4) {
      const parsed = contactSchema.safeParse({ name: state.name, phone: state.phone, email: state.email });
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const field = String(issue.path[0] ?? "contact");
          if (!e[field]) e[field] = issue.message;
        }
      }
    }
    setErrors(e);
    if (Object.keys(e).length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return false;
    }
    return true;
  }

  function next() {
    if (!validateStep()) return;
    track("QUOTE_STEP_COMPLETE", { step: state.step + 1 });
    goto(state.step + 1);
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validateStep() || status === "submitting") return;
    setStatus("submitting");
    try {
      const res = await submitLead({
        kind: isEmergency ? "emergency" : "quote",
        serviceSlug: state.serviceSlug ?? undefined,
        urgency: state.urgency ?? undefined,
        areaSlug: state.areaSlug ?? undefined,
        description: state.description,
        contact: { name: state.name, phone: state.phone, email: state.email || undefined },
        hasPhoto: Boolean(state.photoName),
        submittedAt: new Date().toISOString(),
      });
      if (res.ok) {
        setRef(res.ref);
        setStatus("done");
        patch({ submitted: true });
        track("QUOTE_SUBMIT", { slug: state.serviceSlug ?? "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="card mx-auto max-w-xl p-8 text-center" role="status" aria-live="polite">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-pill bg-success/15 text-success ring-1 ring-inset ring-success/30">
          <Icon name="check" size={28} />
        </span>
        <h2 className="mt-4 text-xl font-extrabold text-ink">Request received</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Reference <strong className="text-ink">{ref_}</strong>. This demo does not fabricate prices or response promises —
          a real deployment routes this to the business inbox/CRM.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/book" variant="primary">Book a time slot</ButtonLink>
          <Button variant="secondary" onClick={() => window.location.assign("/thank-you")}>Continue</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card mx-auto max-w-2xl p-6 md:p-8">
      <ProgressSteps steps={[...QUOTE_STEPS]} current={state.step} />
      {isEmergency && (
        <div className="mt-4">
          <Badge tone="danger"><Icon name="bolt" size={13} /> Emergency — call is always fastest</Badge>{" "}
          <a className="text-sm font-bold text-danger underline underline-offset-4" href={`tel:${siteConfig.business.phone}`}>{siteConfig.business.phone}</a>
        </div>
      )}

      <div className="mt-6 min-h-[220px]">
        {state.step === 0 && (
          <fieldset>
            <legend className="label !mb-3 text-base font-bold">What service do you need?</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {siteConfig.services.map((s) => (
                <label key={s.slug} className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 transition-colors duration-fast ${state.serviceSlug === s.slug ? "border-primary bg-primary/10" : "border-white/[0.08] bg-bg hover:border-white/20"}`}>
                  <input type="radio" name="service" value={s.slug} checked={state.serviceSlug === s.slug} onChange={() => patch({ serviceSlug: s.slug })} className="accent-[var(--jb-color-blue)]" data-testid={`quote-service-${s.slug}`} />
                  <Icon name={s.icon} size={18} className="text-accent" />
                  <span className="text-sm font-semibold text-ink">{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {state.step === 1 && (
          <TextArea
            label={`Describe the problem${service ? ` (${service.name})` : ""}`}
            required
            rows={5}
            placeholder="Example: bedroom upstairs stays warm, outdoor unit runs but air feels room-temperature."
            value={state.description}
            error={errors.description}
            hint="Details help us bring the right parts and crew."
            onChange={(e) => patch({ description: e.target.value })}
          />
        )}

        {state.step === 2 && (
          <fieldset>
            <legend className="label !mb-3 text-base font-bold">How soon do you need help?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {URGENCIES.map((u) => (
                <label key={u.id} className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 transition-colors duration-fast ${state.urgency === u.id ? "border-primary bg-primary/10" : "border-white/[0.08] bg-bg hover:border-white/20"} ${u.id === "emergency" && state.urgency !== u.id ? "border-danger/40" : ""}`}>
                  <input type="radio" name="urgency" value={u.id} checked={state.urgency === u.id} onChange={() => patch({ urgency: u.id })} className="mt-1 accent-[var(--jb-color-blue)]" data-testid={`quote-urgency-${u.id}`} />
                  <span>
                    <span className="block text-sm font-bold text-ink">{u.label}</span>
                    <span className="block text-xs text-muted">{u.note}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.urgency && <p className="field-error" role="alert"><span aria-hidden="true">✕</span> {errors.urgency}</p>}
          </fieldset>
        )}

        {state.step === 3 && (
          <div className="space-y-4">
            <Select label="Where is the property?" required value={state.areaSlug ?? ""} error={errors.area} onChange={(e) => patch({ areaSlug: e.target.value || null })}>
              <option value="">Select an area…</option>
              {siteConfig.areas.map((a) => (
                <option key={a.slug} value={a.slug}>{a.name}{a.demo ? " (demo area)" : ""}</option>
              ))}
            </Select>
            <p className="text-xs text-muted">All listed areas are fictional demonstration locations.</p>
            {siteConfig.quote.allowPhotoUpload && (
              <div>
                <label className="label" htmlFor="photo">Add a photo <span className="font-normal text-muted">(optional)</span></label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={fileRef} id="photo" type="file" accept="image/*"
                    className="block w-full max-w-full text-sm text-muted file:mr-3 file:max-w-[45%] file:truncate file:rounded-md file:border file:border-white/15 file:bg-white/[0.04] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink"
                    onChange={(e) => patch({ photoName: e.target.files?.[0]?.name ?? null })}
                  />
                  {state.photoName && (
                    <span className="text-xs text-muted">
                      <Icon name="camera" size={13} className="mr-1 inline" aria-hidden="true" />
                      Selected: {state.photoName}
                      {!fileUploader.isReal && (
                        <span className="ml-2 rounded-pill border border-warn/40 bg-warn/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-warn">Demo — not uploaded</span>
                      )}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {state.step === 4 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Full name" required autoComplete="name" value={state.name} error={errors.name} onChange={(e) => patch({ name: e.target.value })} />
            <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" value={state.phone} error={errors.phone} onChange={(e) => patch({ phone: e.target.value })} />
            <TextField className="sm:col-span-2" label="Email" type="email" autoComplete="email" value={state.email} error={errors.email} hint="Optional — used only for confirmation." onChange={(e) => patch({ email: e.target.value })} />
            {/* Honeypot: hidden from users, filled by bots */}
            <input tabIndex={-1} autoComplete="off" aria-hidden="true" name="company_website" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
          </div>
        )}
      </div>

      {Object.keys(errors).length > 0 && (
        <div ref={errorSummaryRef} tabIndex={-1} role="alert" className="mt-4 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          Please fix the highlighted fields before continuing.
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="mt-4 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          Something went wrong sending your request. No data was lost — please try again.
        </div>
      )}

      <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
        <Button type="button" variant="ghost" onClick={() => goto(state.step - 1)} disabled={state.step === 0} data-testid="quote-back">
          ← Back
        </Button>
        <div className="flex items-center gap-3">
          {!siteConfig.isDemoSite ? null : <DemoBadge text="no real quote sent" />}
          {state.step < QUOTE_STEPS.length - 1 ? (
            <Button type="button" variant="primary" onClick={next} data-testid="quote-next">
              Next <Icon name="arrow-right" size={15} />
            </Button>
          ) : (
            <Button type="submit" variant="amber" disabled={status === "submitting"} data-testid="quote-submit">
              {status === "submitting" ? "Sending…" : "Send request"}
            </Button>
          )}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        Prefer talking? <a className="font-semibold text-ink underline underline-offset-4" href={`tel:${siteConfig.business.phone}`}>Call {siteConfig.business.phone}</a>{" "}
        or <Link className="underline underline-offset-4" to="/book">book online</Link>.
      </p>
    </form>
  );
}
