"use client";

import { useEffect, useState } from "react";
import { FULL, Shot, webpSrcSet } from "./shot";

const screens = [
  { id: "desktop", label: "Desktop", alt: "The Wixzel OS desktop with the Store and Files open" },
  { id: "home", label: "Home", alt: "Home, with every app, agents and Make something" },
  { id: "ask", label: "Ask", alt: "The Ask bar open over the desktop" },
  { id: "store", label: "Store", alt: "The Store's Discover page" },
  { id: "files", label: "Files", alt: "Files with Settings open on Appearance" },
  { id: "terminal", label: "Terminal", alt: "A terminal and Files side by side" },
];

type Theme = "light" | "dark";

export default function Gallery() {
  const [screen, setScreen] = useState(screens[0]);
  const [theme, setTheme] = useState<Theme>("light");

  // Once the page is idle, fetch every other screen at the size this device uses, so switching is instant.
  useEffect(() => {
    const warm = () => {
      for (const t of ["light", "dark"])
        for (const s of screens) {
          const img = new Image();
          img.sizes = FULL;
          img.srcset = webpSrcSet(`/shots/site/${t}/${s.id}.jpg`);
        }
    };
    const id = "requestIdleCallback" in window ? requestIdleCallback(warm) : setTimeout(warm, 1500);
    return () => ("cancelIdleCallback" in window ? cancelIdleCallback(id as number) : clearTimeout(id));
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="-mx-1 flex flex-wrap gap-1" role="tablist" aria-label="Screens">
          {screens.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === screen.id}
              onClick={() => setScreen(s)}
              className={`rounded-sm px-3 py-1.5 text-sm font-semibold transition-colors ${
                s.id === screen.id ? "bg-accent-subtle text-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex rounded-md border border-border p-0.5" role="group" aria-label="Theme">
          {(["light", "dark"] as Theme[]).map((t) => (
            <button
              key={t}
              aria-pressed={t === theme}
              onClick={() => setTheme(t)}
              className={`rounded-sm px-3 py-1 text-sm font-semibold capitalize transition-colors ${
                t === theme ? "bg-accent text-accent-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5">
        <Shot key={`${theme}-${screen.id}`} src={`/shots/site/${theme}/${screen.id}.jpg`} alt={`${screen.alt}, ${theme} theme`} />
      </div>
    </div>
  );
}
