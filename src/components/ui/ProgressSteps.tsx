interface ProgressStepsProps {
  steps: string[];
  current: number; // 0-based
}

export default function ProgressSteps({ steps, current }: ProgressStepsProps) {
  const pct = Math.max(0, Math.min(100, ((current + 1) / steps.length) * 100));
  return (
    <div aria-label={`Step ${current + 1} of ${steps.length}: ${steps[current]}`} role="group">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        <span>Step {current + 1} / {steps.length}</span>
        <span className="text-accent">{steps[current]}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-pill bg-white/[0.08]" aria-hidden="true">
        <div className="h-full rounded-pill bg-primary transition-all duration-slow ease-out" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
