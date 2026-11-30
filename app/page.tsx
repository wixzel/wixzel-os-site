const GITHUB = "https://github.com/wixzel/wixzel-os";
const PI_GUIDE = `${GITHUB}#try-it-on-a-raspberry-pi-5`;

/** An OS screen that follows the visitor's light or dark setting. */
function Shot({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  return (
    <picture>
      <source srcSet={`/shots/dark-${name}.jpg`} media="(prefers-color-scheme: dark)" />
      { }
      <img
        src={`/shots/light-${name}.jpg`}
        alt={alt}
        width={2048}
        height={1152}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="block h-auto w-full rounded-lg border border-border shadow-[0_4px_12px_var(--shadow)]"
      />
    </picture>
  );
}

function Status({ ready }: { ready: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        ready ? "bg-accent-subtle text-fg" : "border border-border text-fg-muted"
      }`}
    >
      <span className={`size-1.5 rounded-full ${ready ? "bg-[var(--success)]" : "bg-fg-subtle"}`} />
      {ready ? "Works today" : "In progress"}
    </span>
  );
}

const features = [
  {
    title: "Its own desktop",
    body: "Dock, Files, Settings, login and lock screens, light and dark. One design language from boot to the last pixel, not a themed Linux desktop.",
    ready: true,
  },
  {
    title: "Voice, on your machine",
    body: "Hold a key and speak in any app. Rambling becomes clean sentences, transcribed locally and never stored unless you choose to.",
    ready: true,
  },
  {
    title: "A broker, not blind trust",
    body: "Wixzel's own AI goes through capd, which hands out only what each task needs and asks you on a panel no agent can draw.",
    ready: true,
  },
  {
    title: "An MCP server for the OS",
    body: "Claude Code and other agents connect through os-mcp to see and use the system, under the same rules as everything else.",
    ready: true,
  },
  {
    title: "Agents set up at install",
    body: "Pick your agents during setup. They're ready when the desktop appears, with your choice of cloud or local models.",
    ready: false,
  },
  {
    title: "Apps made by agents",
    body: "New → App or New → Widget: describe it, watch a preview, click Add. Real desktop apps with an icon and a window.",
    ready: false,
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-border bg-[var(--frost-veil)] backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/wixzel-mark.svg" alt="" width={22} height={22} className="dark:invert" />
            Wixzel OS
          </a>
          <div className="flex items-center gap-1 text-sm font-semibold">
            <a href={GITHUB} className="rounded-sm px-3 py-2 text-fg-muted transition-colors hover:text-fg">
              GitHub
            </a>
            <a
              href="#try"
              className="rounded-sm bg-accent px-3 py-2 text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Try it
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 inline-flex rounded-full border border-border px-3 py-1 text-xs font-semibold text-fg-muted">
              Developer preview · Raspberry Pi 5
            </p>
            <h1 className="text-4xl leading-[1.1] font-bold tracking-[-0.035em] text-balance sm:text-6xl">
              A beautifully designed, AI&#8209;native operating system.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-pretty text-fg-muted">
              Its own desktop and apps, designed from scratch. AI agents that are part of the system and
              ask before they act. Built on Linux, written in Rust.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#try"
                className="rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
              >
                Try it on a Raspberry Pi 5
              </a>
              <a
                href={GITHUB}
                className="rounded-sm border border-border-strong px-5 py-3 text-sm font-semibold transition-colors hover:bg-bg-subtle"
              >
                View the source
              </a>
            </div>
          </div>
          <div className="mt-14 sm:mt-16">
            <Shot name="desktop" alt="The Wixzel OS desktop with Files and Settings open above the dock" priority />
          </div>
        </section>

        {/* Ask */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-28 sm:px-6 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-balance">Say what you want done.</h2>
            <p className="mt-4 text-lg leading-7 text-fg-muted">
              Press Super Space and type, or just talk. Wixzel shows a plan, you OK it once, and every step
              can be undone for 30 days.
            </p>
          </div>
          <Shot name="ask" alt="The Ask bar showing a plan to move 12 beach photos into a folder" />
        </section>

        {/* Agents */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-28 sm:px-6 lg:grid-cols-[3fr_2fr]">
          <Shot name="approval" alt="A system panel asking to allow an agent to delete three files, once" />
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-balance">The AI asks. The system decides.</h2>
            <p className="mt-4 text-lg leading-7 text-fg-muted">
              Before an agent deletes, sends or shares, Wixzel asks on a panel only the system can draw, with
              exactly what will happen. Allow it once, or never.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pt-28 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-balance">See what every agent can touch.</h2>
            <p className="mt-4 text-lg leading-7 text-fg-muted">
              Settings lists each agent, what it may reach and what it did today, with Undo next to every
              change.
            </p>
          </div>
          <div className="mt-10">
            <Shot name="agents" alt="Settings showing three agents, their permissions and today's activity" />
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 pt-28 sm:px-6">
          <h2 className="text-3xl font-bold tracking-[-0.025em]">What&rsquo;s in it</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="flex flex-col gap-3 bg-bg p-6">
                <Status ready={f.ready} />
                <h3 className="text-lg font-bold tracking-[-0.01em]">{f.title}</h3>
                <p className="text-[15px] leading-6 text-fg-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Try it */}
        <section id="try" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-28 sm:px-6">
          <div className="rounded-xl border border-border bg-bg-subtle p-6 sm:p-10">
            <h2 className="text-3xl font-bold tracking-[-0.025em]">Try it on a Raspberry Pi 5</h2>
            <p className="mt-3 max-w-2xl text-fg-muted">
              It&rsquo;s a developer preview: expect rough edges. Images for PCs are coming.
            </p>
            <ol className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                ["Download", "Get the latest Pi 5 image and its checksum from GitHub."],
                ["Flash", "Raspberry Pi Imager → Choose OS → Use custom. Skip its OS customisation."],
                ["Boot", "Connect a screen, keyboard and mouse. The welcome setup takes it from there."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent font-mono text-sm text-accent-fg">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-1 text-[15px] leading-6 text-fg-muted">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={PI_GUIDE}
              className="mt-8 inline-flex rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Read the guide
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-fg-muted sm:px-6">
          <p>Screens shown are Wixzel OS designs; the preview on the Pi runs most of them today.</p>
          <div className="flex gap-5">
            <a href={GITHUB} className="hover:text-fg">GitHub</a>
            <a href="https://wixzel.com" className="hover:text-fg">Wixzel</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
