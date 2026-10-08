import { Link } from "react-router-dom";
import Icon from "../ui/Icon";
import type { ServiceItem } from "../../types";
import { track } from "../../lib/analytics";

interface Props { service: ServiceItem; onStartHref?: string }

export default function ServiceCard({ service, onStartHref }: Props) {
  const href = onStartHref ?? `/services/${service.slug}`;
  return (
    <Link
      to={href}
      onClick={() => track("SERVICE_VIEW", { slug: service.slug })}
      className="card card-hover group flex flex-col gap-3 p-5"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-accent ring-1 ring-inset ring-primary/20 transition-colors duration-fast group-hover:bg-primary/15">
        <Icon name={service.icon} size={22} />
      </span>
      <h3 className="text-base font-bold leading-snug text-ink">{service.name}</h3>
      <p className="text-sm leading-relaxed text-muted">{service.shortDescription}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-primary">
        {onStartHref ? "Start request" : "Learn more"} <Icon name="arrow-right" size={15} />
      </span>
    </Link>
  );
}
