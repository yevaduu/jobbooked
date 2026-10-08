interface ResponsiveImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Optional alternate formats, e.g. ["/img/hero.avif", "/img/hero.webp"] — falls back to src */
  sources?: { srcSet: string; type: string; media?: string }[];
  priority?: boolean;
  className?: string;
  sizes?: string;
}

/** Reserved-dimension image with AVIF/WebP source support and LCP controls. */
export default function ResponsiveImage({ src, alt, width, height, sources, priority, className = "", sizes }: ResponsiveImageProps) {
  return (
    <picture>
      {sources?.map((s) => (
        <source key={s.type + (s.media ?? "")} srcSet={s.srcSet} type={s.type} sizes={sizes} media={s.media} />
      ))}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={`h-auto w-full ${className}`}
      />
    </picture>
  );
}
