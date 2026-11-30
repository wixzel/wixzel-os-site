import { available, urlOf, type Download } from "./downloads";

/** The file's download link, or a disabled "Coming soon" until it's ready. */
export function DownloadButton({ d }: { d: Download }) {
  if (!available(d)) {
    return (
      <span
        aria-disabled
        className="inline-flex cursor-not-allowed self-start rounded-sm bg-bg-muted px-4 py-2.5 text-sm font-semibold text-fg-subtle"
      >
        {d.ready ? "Not released yet" : "Coming soon"}
      </span>
    );
  }
  return (
    <a
      href={urlOf(d)}
      className="inline-flex self-start rounded-sm bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
    >
      Download{d.size ? ` · ${d.size}` : ""}
    </a>
  );
}
