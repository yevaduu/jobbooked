import Icon from "../ui/Icon";

/** Polished shared success/failure states. Never color-only: always icon + text. */
export function SuccessState({ title, body }: { title: string; body: string }) {
  return (
    <div role="status" aria-live="polite" className="card flex items-start gap-4 border-success/30 p-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-success/15 text-success ring-1 ring-inset ring-success/30"><Icon name="check" size={20} /></span>
      <div>
        <h3 className="font-bold text-ink">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
      </div>
    </div>
  );
}

export function ErrorState({ title, body, onRetry }: { title: string; body: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="card flex items-start gap-4 border-danger/30 p-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-danger/15 text-danger ring-1 ring-inset ring-danger/30"><Icon name="close" size={20} /></span>
      <div>
        <h3 className="font-bold text-ink">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
        {onRetry && <button onClick={onRetry} className="btn-secondary mt-3 !px-4 !py-2 !text-xs">Try again</button>}
      </div>
    </div>
  );
}
