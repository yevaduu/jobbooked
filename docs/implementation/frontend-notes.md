# Frontend Implementation Notes

## Images
- Prefer AVIF for modern browsers, with WebP fallback when needed.
- Use responsive `srcset`/`sizes`.
- Do not load 4K hero images at 100% size on small mobile screens.
- Lazy-load below-the-fold photography.

## SVG
- Inline only when manipulating fills/strokes is necessary.
- Otherwise use external SVGs to improve caching.

## Accessibility
- Visible focus rings.
- Labels for every form control.
- Error text connected with `aria-describedby`.
- Do not use color alone to communicate status.

## Performance
- Keep above-the-fold CSS small.
- Avoid expensive mousemove-driven React state.
- Pause offscreen videos/canvases.
- Reserve image dimensions to prevent layout shift.
