import { useRef, useState } from "react";
import DemoBadge from "../ui/DemoBadge";

/**
 * Premium before/after comparison using the bundle artwork as DEMO visual.
 * Keyboard accessible (arrow keys on slider) + pointer drag. Not real project photography.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(52);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(98, Math.max(2, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <figure className="card overflow-hidden">
      <div
        ref={ref}
        className="relative aspect-[16/9] w-full cursor-ew-resize touch-pan-y select-none"
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); setFromClientX(e.clientX); }}
        onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
      >
        {/* AFTER layer (full) */}
        <img
          src="/images/backgrounds/commercial-interior-1600.jpg"
          srcSet="/images/backgrounds/commercial-interior-800.jpg 800w, /images/backgrounds/commercial-interior-1600.jpg 1600w"
          sizes="(max-width: 1024px) 100vw, 960px"
          alt="Demo artwork — finished interior after service (illustrative, not a real project)"
          width={1600} height={900} loading="lazy" decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* BEFORE layer clipped */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img
            src="/images/backgrounds/exterior-evening-1600.jpg"
            srcSet="/images/backgrounds/exterior-evening-800.jpg 800w, /images/backgrounds/exterior-evening-1600.jpg 1600w"
            sizes="(max-width: 1024px) 100vw, 960px"
            alt="" aria-hidden="true"
            width={1600} height={900} loading="lazy" decoding="async"
            className="h-full max-w-none object-cover grayscale-[35%] brightness-75"
            style={{ width: ref.current ? ref.current.getBoundingClientRect().width : "100%" }}
          />
        </div>
        <div className="absolute left-3 top-3 rounded-sm bg-black/60 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">Before</div>
        <div className="absolute right-3 top-3 rounded-sm bg-primary/85 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#04121d]">After</div>
        {/* Handle */}
        <div className="absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-white/80" />
          <div className="absolute top-1/2 -ml-5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-pill border border-white/40 bg-black/50 text-xs font-bold text-white shadow-lift">⇄</div>
        </div>
        <input
          type="range"
          min={2} max={98} value={Math.round(pos)}
          aria-label="Comparison position: drag to compare before and after demo artwork"
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-x-0 bottom-3 mx-auto w-[85%] accent-[var(--jb-color-blue)] opacity-80 sm:w-[70%]"
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] px-4 py-3 text-xs text-muted">
        <span>Drag the handle or use arrow keys to compare.</span>
        <DemoBadge text="demo artwork — not real project photos" />
      </figcaption>
    </figure>
  );
}
