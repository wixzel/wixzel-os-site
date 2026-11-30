import Gallery from "./gallery";
import { Shot } from "./shot";

const GITHUB = "https://github.com/wixzel/wixzel-os";
const PI_GUIDE = `${GITHUB}#try-it-on-a-raspberry-pi-5`;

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

const devices = [
  {
    name: "Raspberry Pi 5",
    body: "Download the image, flash it with Raspberry Pi Imager and boot. The welcome setup takes it from there.",
    ready: true,
  },
  {
    name: "PCs and laptops",
    body: "Intel and AMD machines. The image already builds; it ships once it's tested on real hardware.",
    ready: false,
  },
  {
    name: "ARM PCs",
    body: "Other 64-bit ARM computers. The image builds today and is waiting on hardware tests.",
    ready: false,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Wixzel OS",
      url: "https://os.wixzel.com",
      description:
        "A beautifully designed, AI-native operating system with its own desktop and apps, local voice, and AI agents that ask before they act.",
      applicationCategory: "OperatingSystem",
      operatingSystem: "Raspberry Pi 5, x86-64, ARM64",
      softwareVersion: "Developer preview",
      image: "https://os.wixzel.com/og.jpg",
      screenshot: "https://os.wixzel.com/shots/site/light/desktop.jpg",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      codeRepository: GITHUB,
      author: { "@id": "https://wixzel.com/#org" },
    },
    { "@type": "Organization", "@id": "https://wixzel.com/#org", name: "Wixzel", url: "https://wixzel.com", logo: "https://os.wixzel.com/brand/wixzel-mark.svg" },
    { "@type": "WebSite", name: "Wixzel OS", url: "https://os.wixzel.com" },
  ],
};

export default function Home() {
  return (
    <div id="top" className="min-h-dvh">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="sticky top-0 z-10 border-b border-border bg-[var(--frost-veil)] backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/wixzel-mark.svg" alt="" width={22} height={22} />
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
              Developer preview
            </p>
            <h1 className="text-4xl leading-[1.1] font-bold tracking-[-0.035em] text-balance sm:text-6xl">
              A beautifully designed, AI&#8209;native operating system.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-pretty text-fg-muted">
              Its own desktop and apps, designed from scratch. AI agents that are part of the system and
              ask before they act. For PCs, laptops and the Raspberry Pi. Built on Linux, written in Rust.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#try"
                className="rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
              >
                Try the preview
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
            <Shot src="/shots/site/light/files.jpg" alt="The Wixzel OS desktop with Files and Settings open above the dock" priority />
          </div>
        </section>

        {/* Ask */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-28 sm:px-6 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-balance">Say what you want done.</h2>
            <p className="mt-4 text-lg leading-7 text-fg-muted">
              Press Super Space and type, or just talk. Ask a question and get an answer, or hand it the
              job and let it do it for you.
            </p>
          </div>
          <Shot sizes="(min-width: 1024px) 640px, calc(100vw - 32px)" src="/shots/site/light/ask.jpg" alt="The Ask bar open over the Wixzel OS desktop" />
        </section>

        {/* Agents */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-28 sm:px-6 lg:grid-cols-[3fr_2fr]">
          <Shot sizes="(min-width: 1024px) 640px, calc(100vw - 32px)" src="/shots/light-approval.jpg" alt="A system panel asking to allow an agent to delete three files, once" />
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
            <Shot src="/shots/light-agents.jpg" alt="Settings showing three agents, their permissions and today's activity" />
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-6xl px-4 pt-28 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-balance">Light or dark, every screen.</h2>
            <p className="mt-4 text-lg leading-7 text-fg-muted">
              Desktop, Home, Store, Files and the rest, all in one design. Switch screens, or flip the
              theme.
            </p>
          </div>
          <div className="mt-8">
            <Gallery />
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
            <h2 className="text-3xl font-bold tracking-[-0.025em]">Try the developer preview</h2>
            <p className="mt-3 max-w-2xl text-fg-muted">
              Wixzel OS is for PCs, laptops and the Raspberry Pi. The Pi 5 is the first device it runs on, and
              more follow as each is tested on real hardware. Expect rough edges.
            </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {devices.map((d) => (
                <div key={d.name} className="flex flex-col gap-3 rounded-lg border border-border bg-bg p-6">
                  <span
                    className={`inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      d.ready ? "bg-accent-subtle text-fg" : "border border-border text-fg-muted"
                    }`}
                  >
                    <span className={`size-1.5 rounded-full ${d.ready ? "bg-[var(--success)]" : "bg-fg-subtle"}`} />
                    {d.ready ? "Available now" : "Coming next"}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.01em]">{d.name}</h3>
                  <p className="text-[15px] leading-6 text-fg-muted">{d.body}</p>
                  {d.ready && (
                    <a
                      href={PI_GUIDE}
                      className="mt-auto inline-flex self-start rounded-sm bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                    >
                      Install guide
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-fg-muted sm:px-6">
          <p>Screens shown are Wixzel OS designs, based on the preview running on a Raspberry Pi 5.</p>
          <div className="flex gap-5">
            <a href={GITHUB} className="hover:text-fg">GitHub</a>
            <a href="https://wixzel.com" className="hover:text-fg">Wixzel</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
