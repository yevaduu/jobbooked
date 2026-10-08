import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../ui/Icon";
import Badge from "../ui/Badge";
import DemoBadge from "../ui/DemoBadge";
import { Button } from "../ui/Button";
import { Select, TextField } from "../ui/Field";
import { siteConfig } from "../../config/active";
import { getService } from "../../config/site";
import { contactSchema, submitLead } from "../../lib/leads";
import { track } from "../../lib/analytics";
import { useBooking, type BookingSlot } from "../../hooks/useBooking";

/** Provider-independent booking UI. Initial adapter: DEMO. Future: ServiceTitan / Housecall Pro. */
export default function BookingForm() {
  const nav = useNavigate();
  const [serviceSlug, setServiceSlug] = useState("");
  const [slot, setSlot] = useState<BookingSlot | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "reserving" | "error">("idle");
  const { slots, loading, error, load, reserve, adapterId } = useBooking(siteConfig.booking.provider, serviceSlug || null);

  useEffect(() => { track("BOOK_START", { adapter: adapterId }); }, [adapterId]);
  useEffect(() => { if (serviceSlug) { setSlot(null); load(); } }, [serviceSlug, load]);

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!slot || !serviceSlug) return;
    const parsed = contactSchema.safeParse({ name, phone, email: "" });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const issue of parsed.error.issues) e[String(issue.path[0])] = issue.message;
      setErrors(e);
      return;
    }
    setErrors({});
    setStatus("reserving");
    try {
      const r = await reserve(slot, { name, phone });
      if (!r.ok) throw new Error("denied");
      await submitLead({
        kind: "booking",
        serviceSlug,
        contact: { name, phone },
        booking: { date: slot.date, window: slot.window },
        hasPhoto: false,
        submittedAt: new Date().toISOString(),
      }).catch(() => undefined);
      track("BOOK_COMPLETE", { slug: serviceSlug, adapter: adapterId });
      sessionStorage.setItem("jb-last-booking", JSON.stringify({ ...slot, ref: r.ref, service: getService(serviceSlug)?.name }));
      nav("/book/confirmed");
    } catch {
      setStatus("error");
    }
  }

  const fmt = (iso: string) => {
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card max-w-2xl p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold tracking-tight text-ink">Book a visit</h2>
        <Badge tone="accent"><Icon name="calendar" size={13} /> Adapter: {adapterId.toUpperCase()}</Badge>
      </div>
      <p className="mt-1 text-sm text-muted">
        Choose a service to see demonstration availability.{" "}
        <DemoBadge text="no real calendar is connected" />
      </p>

      <div className="mt-6 space-y-5">
        <Select label="Service" required value={serviceSlug} onChange={(e) => setServiceSlug(e.target.value)} error={errors.service}>
          <option value="">Select a service…</option>
          {siteConfig.services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </Select>

        {!serviceSlug && <p className="text-sm text-muted">Availability appears after you pick a service.</p>}
        {serviceSlug && loading && <p className="animate-pulse text-sm text-muted" role="status">Loading availability…</p>}
        {serviceSlug && error && (
          <div role="alert" className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">{error}</div>
        )}
        {serviceSlug && !loading && slots && (
          <fieldset>
            <legend className="label !mb-2 text-base font-bold">Pick a time window</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {slots.map((s) => (
                <label key={s.date + s.window} className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 transition-colors duration-fast ${slot?.date === s.date && slot.window === s.window ? "border-primary bg-primary/10" : "border-white/[0.08] hover:border-white/20"}`}>
                  <input
                    type="radio" name="slot" checked={slot?.date === s.date && slot.window === s.window}
                    onChange={() => setSlot({ date: s.date, window: s.window })}
                    aria-label={`${fmt(s.date)}, ${s.window}`}
                    data-testid={`booking-slot-${s.date}-${s.window.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
                  />
                  <span className="text-sm font-semibold text-ink">{fmt(s.date)} · {s.window}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {slot && (
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Full name" required autoComplete="name" value={name} error={errors.name} onChange={(e) => setName(e.target.value)} />
            <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" value={phone} error={errors.phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        )}

        {status === "error" && (
          <div role="alert" className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
            Could not confirm this reservation. Try another window or call instead.
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
          <a href={`tel:${siteConfig.business.phone}`} className="text-sm font-semibold text-amber underline underline-offset-4">
            <Icon name="phone" size={14} className="mr-1 inline" /> Prefer to call?
          </a>
          <Button type="submit" variant="primary" disabled={!slot || !name || !phone || status === "reserving"} data-testid="booking-confirm">
            {status === "reserving" ? "Confirming…" : "Confirm booking"}
          </Button>
        </div>
      </div>
    </form>
  );
}
