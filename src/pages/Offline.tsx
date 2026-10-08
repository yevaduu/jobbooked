import { Seo } from "../lib/seo";
import { ButtonLink } from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import { siteConfig } from "../config/active";

export default function Offline() {
  return (
    <>
      <Seo title="Offline" description="You appear to be offline." path="/offline" noindex />
      <section className="section">
        <div className="container-page mx-auto max-w-md text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-pill bg-amber/12 text-amber ring-1 ring-inset ring-amber/25"><Icon name="bolt" size={26} /></span>
          <h1 className="mt-5 text-2xl font-extrabold tracking-tight md:text-4xl">You're offline</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">Pages you've already opened stay available. Urgent problem? Your phone still works — call directly.</p>
          <ButtonLink href={`tel:${siteConfig.business.phone}`} variant="danger" className="mt-6 !py-4 !text-base"><Icon name="phone" size={18} /> {siteConfig.business.phone}</ButtonLink>
          <div className="mt-4"><ButtonLink href="/" variant="secondary">Retry connection</ButtonLink></div>
        </div>
      </section>
    </>
  );
}
