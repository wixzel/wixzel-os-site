"use client";

import { useState } from "react";

const screens = [
  { id: "desktop", label: "Desktop", alt: "The Wixzel OS desktop with widgets, icons and the dock" },
  { id: "home", label: "Home", alt: "Home, with every app, agents and Make something" },
  { id: "ask-bar", label: "Ask", alt: "The Ask bar open over the desktop" },
  { id: "files", label: "Files", alt: "Files showing a folder of wallpapers" },
  { id: "settings-appearance", label: "Appearance", alt: "Settings open on Appearance" },
  { id: "settings-main", label: "Settings", alt: "Settings open on Display" },
  { id: "store", label: "Store", alt: "The Store's Discover page" },
  { id: "terminal-and-files", label: "Terminal", alt: "A terminal and Files side by side" },
];

type Theme = "light" | "dark";

export default function Gallery() {
  const [screen, setScreen] = useState(screens[0]);
  const [theme, setTheme] = useState<Theme>("light");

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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={`${theme}-${screen.id}`}
          src={`/shots/pi/${theme}/${screen.id}.jpg`}
          alt={`${screen.alt}, ${theme} theme`}
          width={2048}
          height={1152}
          className="block h-auto w-full rounded-lg border border-border shadow-[0_4px_12px_var(--shadow)]"
        />
      </div>
      {/* Warm the cache for the other theme of this screen. */}
      <link rel="prefetch" href={`/shots/pi/${theme === "light" ? "dark" : "light"}/${screen.id}.jpg`} />
    </div>
  );
}
