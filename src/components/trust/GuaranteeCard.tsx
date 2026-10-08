import Icon from "../ui/Icon";
import DemoBadge from "../ui/DemoBadge";

/** Service guarantee card — renders copy only when configured; unverified → badged demo. */
export default function GuaranteeCard({ title, body, verified, isDemo }: { title: string; body: string; verified: boolean; isDemo: boolean }) {
  return (
    <div className="card flex gap-4 p-6">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-success/10 text-success ring-1 ring-inset ring-success/20">
        <Icon name="shield" size={22} />
      </span>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-bold text-ink">{title}</h3>
          {!verified && isDemo && <DemoBadge text="guarantee terms not verified" />}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
      </div>
    </div>
  );
}
