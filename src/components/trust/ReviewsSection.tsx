import ReviewCard from "./ReviewCard";
import Badge from "../ui/Badge";
import Icon from "../ui/Icon";
import { siteConfig } from "../../config/active";

/** Reviews section with graceful no-verified-reviews state. Fabricated reviews never render unbadged. */
export default function ReviewsSection({ limit }: { limit?: number }) {
  const verified = siteConfig.reviews.filter((r) => r.verified);
  const shown = (verified.length ? verified : siteConfig.reviews).slice(0, limit ?? 3);
  const hasVerified = verified.length > 0;
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">Reviews</h2>
        {!hasVerified && <Badge tone="amber"><Icon name="shield" size={13} /> No verified reviews yet — samples below are clearly marked</Badge>}
      </div>
      {shown.length === 0 ? (
        <p className="text-muted">No reviews to display yet.</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-3">
          {shown.map((r) => (
            <li key={r.id}><ReviewCard review={r} /></li>
          ))}
        </ul>
      )}
    </div>
  );
}
