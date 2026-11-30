import Link from "next/link";
import { GITHUB } from "./downloads";

/** The bar at the top of every page. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-[var(--frost-veil)] backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/wixzel-mark.svg" alt="" width={22} height={22} />
          Wixzel OS
        </Link>
        <div className="flex items-center gap-1 text-sm font-semibold">
          <a href={GITHUB} className="rounded-sm px-3 py-2 text-fg-muted transition-colors hover:text-fg">
            GitHub
          </a>
          <Link
            href="/download"
            className="rounded-sm bg-accent px-3 py-2 text-accent-fg transition-colors hover:bg-accent-hover"
          >
            Download
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter({ note }: { note: string }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-fg-muted sm:px-6">
        <p>{note}</p>
        <div className="flex gap-5">
          <Link href="/download" className="hover:text-fg">Download</Link>
          <a href={GITHUB} className="hover:text-fg">GitHub</a>
          <a href="https://wixzel.com" className="hover:text-fg">Wixzel</a>
        </div>
      </div>
    </footer>
  );
}
