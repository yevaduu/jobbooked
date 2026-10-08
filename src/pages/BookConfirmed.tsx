import { Link } from "react-router-dom";
import { Seo } from "../lib/seo";
import Icon from "../components/ui/Icon";
import DemoBadge from "../components/ui/DemoBadge";
import { ButtonLink } from "../components/ui/Button";
import { siteConfig } from "../config/active";

export default function BookConfirmed() {
  let data: { date?: string; window?: string; ref?: string; service?: string } = {};
  try { data = JSON.parse(sessionStorage.getItem("jb-last-booking") ?? "{}"); } catch { /* noop */ }
  const fmt = data.date ? new Date(data.date + "T12:00:00").toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }) : "";
  return (
    <>
      <Seo title="Booking Confirmed" description="Demo booking confirmation page." path="/book/confirmed" noindex />
      <section className="section">
        <div className="container-page mx-auto max-w-xl text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-success/15 text-success ring-1 ring-inset ring-success/30">
            <Icon name="check" size={32} />
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight">You're booked <span className="text-muted">(in this demo)</span></h1>
          {data.ref ? (
            <div className="card mt-6 p-6 text-left">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-muted">Reference</dt><dd className="font-bold text-ink">{data.ref}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-muted">Service</dt><dd className="font-semibold text-ink">{data.service}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-muted">When</dt><dd className="font-semibold text-ink">{fmt}, {data.window}</dd></div>
              </dl>
              <div className="mt-4 flex justify-center"><DemoBadge text="no real appointment exists" /></div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted">No recent booking found in this session. <Link to="/book" className="text-primary underline">Start one →</Link></p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" variant="secondary">Back home</ButtonLink>
            <ButtonLink href={`tel:${siteConfig.business.phone}`} variant="amber"><Icon name="phone" size={16} /> Questions? Call</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
