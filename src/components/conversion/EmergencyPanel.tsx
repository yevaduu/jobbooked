import { useEffect } from "react";
import Icon from "../ui/Icon";
import Badge from "../ui/Badge";
import DemoBadge from "../ui/DemoBadge";
import { ButtonLink } from "../ui/Button";
import { siteConfig } from "../../config/active";
import { track } from "../../lib/analytics";

/** Emergency short-circuit panel. Call CTA is visually dominant. No 24/7 claim unless verified hours exist. */
export default function EmergencyPanel({ description }: { description?: string }) {
  useEffect(() => track("EMERGENCY_START", { surface: "panel" }), []);
  const hoursVerified = siteConfig.business.hoursSummary.verified;
  return (
    <section aria-labelledby="emergency-title" className="rounded-lg border border-danger/30 bg-bg-2 p-6 shadow-hero md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone="danger"><Icon name="bolt" size={13} /> Priority queue</Badge>
          <h2 id="emergency-title" className="mt-3 text-2xl font-extrabold tracking-tight text-ink md:text-3xl">Emergency service</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            If water is actively flowing, gas smells present, or electrical sparks are happening — leave the area if unsafe and call first.
            {description ? ` We received your description: “${description}”.` : ""}
          </p>
        </div>
        <div className="text-right">
          <ButtonLink href={`tel:${siteConfig.business.phone}`} variant="danger" className="!px-7 !py-4 !text-base" >
            <Icon name="phone" size={20} /> Call Now
          </ButtonLink>
          <p className="mt-2 text-xs text-muted">
            {hoursVerified ? siteConfig.business.hoursSummary.value : <>Response hours not verified — <DemoBadge text="no 24/7 claim" /></>}
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <ButtonLink href="/quote?urgency=emergency&service=emergency-plumbing" variant="amber" full>
          <Icon name="upload" size={16} /> Request Emergency Help
        </ButtonLink>
        <ButtonLink href="/quote?urgency=emergency&service=emergency-plumbing" variant="secondary" full>
          <Icon name="camera" size={16} /> Describe the Problem &amp; Upload Photo
        </ButtonLink>
      </div>
    </section>
  );
}
