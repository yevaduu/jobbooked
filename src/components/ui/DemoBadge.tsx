import { siteConfig } from "../../config/active";

/** Visible DEMO marker for any unverified claim rendered on a demo site. */
export default function DemoBadge({ text = "Demo data" }: { text?: string }) {
  if (!siteConfig.isDemoSite) return null;
  return <span className="demo-badge" title="This is demonstration content, not a real business claim">DEMO · {text}</span>;
}
