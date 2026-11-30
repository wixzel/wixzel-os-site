"use client";

import { useState } from "react";

/** A small Copy button for a command or a checksum. */
export function Copy({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
      className="shrink-0 rounded-xs border border-border bg-bg px-2 py-1 text-xs font-semibold text-fg-muted transition-colors hover:text-fg"
    >
      {done ? "Copied" : label}
    </button>
  );
}
