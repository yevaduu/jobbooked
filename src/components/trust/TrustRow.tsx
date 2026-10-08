import Icon from "../ui/Icon";
import DemoBadge from "../ui/DemoBadge";
import { siteConfig } from "../../config/active";

/** Trust/proof row. Unverified claims render visibly badged as demo — never as fact. */
export default function TrustRow() {
  return (
    <section aria-label="Why homeowners choose this company (demo)" className="border-b border-white/[0.06]">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        {siteConfig.trustBadges.map((b) => (
          <div key={b.id} className="flex flex-col gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-success/10 text-success ring-1 ring-inset ring-success/20">
              <Icon name={b.icon} size={18} />
            </span>
            <p className="text-sm font-bold leading-snug text-ink">{b.label}</p>
            {!b.verified && b.isDemo && <div><DemoBadge text="claim not verified" /></div>}
          </div>
        ))}
      </div>
    </section>
  );
}
