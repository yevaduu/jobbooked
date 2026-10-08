import Icon from "../ui/Icon";
import DemoBadge from "../ui/DemoBadge";
import type { ReviewEntry } from "../../types";

export default function ReviewCard({ review }: { review: ReviewEntry }) {
  return (
    <figure className="card flex h-full flex-col gap-3 p-5">
      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars${!review.verified ? " (demo rating)" : ""}`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon key={i} name="star" size={15} className={i < review.rating ? "text-amber" : "text-white/15"} />
        ))}
      </div>
      <blockquote className="text-sm leading-relaxed text-ink/90">“{review.text}”</blockquote>
      <figcaption className="mt-auto flex items-center justify-between gap-2 pt-1">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">— {review.author}</span>
        {!review.verified && review.isDemo && <DemoBadge text="sample review" />}
      </figcaption>
    </figure>
  );
}
