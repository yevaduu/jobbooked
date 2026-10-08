/**
 * Canonical icon registry. Service icons (icons/services) are the source of truth;
 * system icons deduplicated in Phase 1 import live under public/icons/system.
 * Rendered as inline <img> with mask technique would be overkill — these are small SVGs,
 * so we use CSS mask to allow currentColor styling.
 */
const SYSTEM = new Set([
  "phone","quote","booking","calendar","clock","shield","star","check","arrow-right","menu",
  "close","search","filter","location","truck","wrench","toolbox","upload","camera","analytics",
  "leads","bolt","spark","home",
]);
const SERVICE = new Set([
  "hvac","plumbing","electrical","roofing","pest-control","garage-door","landscaping",
  "cleaning","handyman","water-heater",
]);

export type IconName = string;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  label?: string; // when provided, exposed to AT; otherwise decorative
}

export function iconUrl(name: IconName): string {
  if (SERVICE.has(name)) return `/icons/services/${name}.svg`;
  if (SYSTEM.has(name)) return `/icons/system/${name}.svg`;
  return "/icons/system/check.svg";
}

export default function Icon({ name, size = 20, className = "", label }: IconProps) {
  const url = iconUrl(name);
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 align-middle ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: "currentColor",
        maskImage: `url(${url})`,
        WebkitMaskImage: `url(${url})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
