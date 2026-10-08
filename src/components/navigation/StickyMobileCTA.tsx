import { Link } from "react-router-dom";
import Icon from "../ui/Icon";
import { siteConfig } from "../../config/active";
import { track } from "../../lib/analytics";

/** Mobile-only conversion bar. Sits at bottom; main content reserves space via padding in Layout. */
export default function StickyMobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-bg-2/95 backdrop-blur md:hidden"
      role="navigation"
      aria-label="Quick actions"
    >
      <div className="grid grid-cols-3 gap-px bg-white/[0.06]">
        <a
          href={`tel:${siteConfig.business.phone}`}
          onClick={() => track("CALL_CLICK", { surface: "sticky-bar" })}
          className="flex flex-col items-center justify-center gap-0.5 bg-bg-2 py-2.5 text-xs font-bold text-amber"
        >
          <Icon name="phone" size={18} /> Call
        </a>
        <Link to="/quote" onClick={() => track("QUOTE_START", { surface: "sticky-bar" })} className="flex flex-col items-center justify-center gap-0.5 bg-bg-2 py-2.5 text-xs font-bold text-primary">
          <Icon name="quote" size={18} /> Quote
        </Link>
        <Link to="/book" onClick={() => track("BOOK_START", { surface: "sticky-bar" })} className="flex flex-col items-center justify-center gap-0.5 bg-bg-2 py-2.5 text-xs font-bold text-ink">
          <Icon name="calendar" size={18} /> Book
        </Link>
      </div>
    </div>
  );
}
