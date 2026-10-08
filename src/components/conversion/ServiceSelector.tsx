import { useNavigate } from "react-router-dom";
import Icon from "../ui/Icon";
import { siteConfig } from "../../config/active";
import { track } from "../../lib/analytics";

/** "What do you need help with?" — immediate service match that starts the conversion flow. */
const PICKS = ["ac-repair", "ac-installation", "heating-repair", "plumbing-repair", "water-heater", "drain-cleaning", "emergency-plumbing", "maintenance-hvac"];

export default function ServiceSelector() {
  const nav = useNavigate();
  const items = PICKS.map((slug) => siteConfig.services.find((s) => s.slug === slug)).filter(Boolean);
  return (
    <section aria-labelledby="service-match" className="section border-y border-white/[0.06] bg-bg-2/60">
      <div className="container-page">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Service match</p>
            <h2 id="service-match" className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">What do you need help with?</h2>
          </div>
          <p className="text-sm text-muted">Pick one — we route you straight to the right next step.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <li key={s!.slug}>
              <button
                type="button"
                onClick={() => {
                  track("QUOTE_START", { surface: "service-selector", slug: s!.slug });
                  if (s!.slug === "emergency-plumbing") nav("/emergency");
                  else nav(`/quote?service=${s!.slug}`);
                }}
                className="card card-hover flex w-full min-w-0 items-center gap-3 p-3 text-left sm:p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-accent ring-1 ring-inset ring-primary/20">
                  <Icon name={s!.icon} size={20} />
                </span>
                <span className="min-w-0 truncate text-sm font-bold leading-tight text-ink">{s!.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
