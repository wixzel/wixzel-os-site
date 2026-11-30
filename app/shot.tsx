/** WebP widths made for every screen: `<name>-<width>.webp` next to `<name>.jpg`. */
export const WIDTHS = [960, 1440, 2048];

export const webpSrcSet = (jpg: string) =>
  WIDTHS.map((w) => `${jpg.replace(/\.jpg$/, `-${w}.webp`)} ${w}w`).join(", ");

/** Full width of the 6xl column; half-width columns pass their own. */
export const FULL = "(min-width: 1152px) 1104px, calc(100vw - 32px)";

/** An OS screen: WebP at the size the screen needs, JPG as the fallback. */
export function Shot({
  src,
  alt,
  priority = false,
  sizes = FULL,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <picture>
      <source type="image/webp" srcSet={webpSrcSet(src)} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={2048}
        height={1152}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="block h-auto w-full rounded-lg border border-border shadow-[0_4px_12px_var(--shadow)]"
      />
    </picture>
  );
}
