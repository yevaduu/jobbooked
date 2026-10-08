interface BadgeProps { tone?: "neutral" | "accent" | "amber" | "success" | "danger"; children: React.ReactNode; className?: string }
const tones = {
  neutral: "border-white/12 bg-white/[0.04] text-muted",
  accent: "border-primary/30 bg-primary/10 text-accent",
  amber: "border-amber/30 bg-amber/10 text-amber",
  success: "border-success/30 bg-success/10 text-success",
  danger: "border-danger/30 bg-danger/10 text-danger",
} as const;

export default function Badge({ tone = "neutral", children, className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
