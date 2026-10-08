import { Link } from "react-router-dom";
import symbolUrl from "../../assets/brand/jobbooked-symbol.svg";
import { siteConfig } from "../../config/active";

/** Brand lockup: bundle SVG symbol + typeset wordmark (stable across fonts, no live-text SVG issues). */
export default function Logo({ compact }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label={`${siteConfig.business.name} — home`} className="flex items-center gap-2.5">
      <img src={symbolUrl} alt="" width={34} height={34} className="h-[34px] w-[34px]" />
      {!compact && (
        <span className="text-lg font-extrabold tracking-tight text-ink">
          JOB<span className="text-accent">BOOKED</span>
        </span>
      )}
    </Link>
  );
}
