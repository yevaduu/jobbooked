import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { siteConfig } from "../../config/active";
import { track } from "../../lib/analytics";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/emergency", label: "Emergency" },
  { to: "/projects", label: "Projects" },
  { to: "/service-areas", label: "Service Areas" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors duration-fast ${
      isActive ? "bg-white/[0.06] text-ink" : "text-muted hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkCls}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink href={`tel:${siteConfig.business.phone}`} variant="secondary" className="!px-4 !py-2.5" >
            <Icon name="phone" size={16} /> Call Now
          </ButtonLink>
          <ButtonLink href="/quote" variant="primary" className="!px-4 !py-2.5">
            Get a Quote <Icon name="arrow-right" size={16} />
          </ButtonLink>
        </div>
        <button
          type="button"
          className="btn-secondary !px-3 !py-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-white/[0.06] bg-bg-2 lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `rounded-md px-3 py-2.5 text-[15px] font-medium ${isActive ? "bg-white/[0.06] text-ink" : "text-muted"}`}>
                {n.label}
              </NavLink>
            ))}
            <a
              href={`tel:${siteConfig.business.phone}`}
              onClick={() => track("CALL_CLICK", { surface: "mobile-menu" })}
              className="mt-2 rounded-md border border-white/15 px-3 py-2.5 text-center text-[15px] font-semibold text-ink"
            >
              Call {siteConfig.business.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
