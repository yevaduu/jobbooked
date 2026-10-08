import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router-dom";

type Variant = "primary" | "secondary" | "amber" | "danger" | "ghost";
const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  amber: "btn-amber",
  danger: "btn-danger",
  ghost: "btn-ghost",
};

interface BaseProps { variant?: Variant; className?: string; full?: boolean }

/**
 * Shared loading state: disables interaction, announces progress via
 * aria-busy + sr-only live text, and preserves button dimensions by
 * rendering the spinner as an inline icon slot (no layout shift).
 */
interface LoadingProps { loading?: boolean }

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
    />
  );
}

type ButtonProps = BaseProps & LoadingProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", className = "", full, loading = false, disabled, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={`${variantClass[variant]} ${full ? "w-full" : ""} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Spinner />}
      {loading && <span className="sr-only">Loading…</span>}
      {children}
    </button>
  );
});

type ButtonLinkProps = BaseProps & Partial<LinkProps> & { href: string; external?: boolean };

export function ButtonLink({ variant = "primary", className = "", full, href, external, children, ...rest }: ButtonLinkProps) {
  const cls = `${variantClass[variant]} ${full ? "w-full" : ""} ${className}`;
  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
