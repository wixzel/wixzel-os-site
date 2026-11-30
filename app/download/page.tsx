import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../chrome";
import { RELEASE, RELEASES, downloads, sumUrlOf, urlOf, type Download } from "../downloads";
import { Copy } from "./copy";

const title = "Download Wixzel OS: Raspberry Pi 5, PCs and ARM";
const description =
  "Download the Wixzel OS developer preview for the Raspberry Pi 5, x86-64 PCs and laptops, and arm64 virtual machines, with step-by-step install instructions.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/download" },
  openGraph: { url: "https://os.wixzel.com/download", title, description },
  twitter: { title, description },
};

const byId = (id: string) => downloads.find((d) => d.id === id)!;
const pi = byId("raspberry-pi-5");
const pc = byId("pc");
const arm = byId("arm");

function Badge({ d }: { d: Download }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        d.onHardware ? "bg-accent-subtle text-fg" : "border border-border text-fg-muted"
      }`}
    >
      <span className={`size-1.5 rounded-full ${d.onHardware ? "bg-[var(--success)]" : "bg-fg-subtle"}`} />
      {d.tested}
    </span>
  );
}

function DownloadButton({ d }: { d: Download }) {
  if (!RELEASE.published) {
    return (
      <span
        aria-disabled
        className="inline-flex cursor-not-allowed self-start rounded-sm bg-bg-muted px-4 py-2.5 text-sm font-semibold text-fg-subtle"
      >
        Not released yet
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

function Checksum({ d }: { d: Download }) {
  if (d.sha256) {
    return (
      <div className="flex items-start gap-2">
        <code className="min-w-0 font-mono text-xs leading-5 break-all text-fg-muted">SHA-256 {d.sha256}</code>
        <Copy text={d.sha256} />
      </div>
    );
  }
  return (
    <p className="text-xs leading-5 text-fg-subtle">
      SHA-256:{" "}
      {RELEASE.published ? (
        <a href={sumUrlOf(d)} className="underline underline-offset-2 hover:text-fg">
          {d.file}.sha256
        </a>
      ) : (
        "published with the release, as a .sha256 file"
      )}
    </p>
  );
}

function Code({ children }: { children: string }) {
  return (
    <div className="mt-3 flex items-start justify-between gap-3 rounded-md border border-border bg-bg-subtle px-3.5 py-3">
      <code className="min-w-0 font-mono text-[13px] leading-5 break-all whitespace-pre-wrap">{children}</code>
      <Copy text={children} />
    </div>
  );
}

function Note({ children, warn = false }: { children: React.ReactNode; warn?: boolean }) {
  return (
    <div
      className={`mt-4 rounded-md border px-4 py-3 text-[15px] leading-6 ${
        warn ? "border-border-strong bg-bg" : "border-border bg-bg-subtle text-fg-muted"
      }`}
    >
      {children}
    </div>
  );
}

function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="mt-8 flex flex-col gap-8">{children}</ol>;
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-4">
      <span className="flex size-8 items-center justify-center rounded-full border border-border-strong text-sm font-bold">
        {n}
      </span>
      <div className="min-w-0 pt-1">
        <h4 className="font-bold tracking-[-0.01em]">{title}</h4>
        <div className="mt-2 text-[15px] leading-6 text-fg-muted [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-fg">
          {children}
        </div>
      </div>
    </li>
  );
}

function Need({ items }: { items: string[] }) {
  return (
    <div className="mt-6 rounded-lg border border-border bg-bg-subtle p-5">
      <p className="text-sm font-bold">You need</p>
      <ul className="mt-2 grid gap-1.5 text-[15px] leading-6 text-fg-muted sm:grid-cols-2">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2.5 size-1 shrink-0 rounded-full bg-fg-subtle" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CheckStep({ d }: { d: Download }) {
  return (
    <Step n={1} title="Download and check the file">
      <p>
        Download <code className="font-mono text-[13px] text-fg">{d.file}</code> and its{" "}
        <code className="font-mono text-[13px] text-fg">.sha256</code> file into the same folder, then check that
        the download is complete and unchanged. On macOS or Linux:
      </p>
      <Code>{`shasum -a 256 -c ${d.file}.sha256`}</Code>
      <p className="mt-3">
        It should print <strong>OK</strong>. On Windows, run this in PowerShell and compare the result with the
        checksum above:
      </p>
      <Code>{`Get-FileHash ${d.file} -Algorithm SHA256`}</Code>
    </Step>
  );
}

function Section({ d, title, children }: { d: Download; title: string; children: React.ReactNode }) {
  return (
    <section id={d.id} className="scroll-mt-20 border-t border-border pt-14">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-bold tracking-[-0.02em]">{title}</h3>
        <Badge d={d} />
      </div>
      {children}
    </section>
  );
}

export default function DownloadPage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Intro */}
        <section className="pt-16 sm:pt-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-full border border-border px-3 py-1 text-xs font-semibold text-fg-muted">
              Developer preview · {RELEASE.tag}
            </p>
            <h1 className="text-4xl leading-[1.1] font-bold tracking-[-0.035em] text-balance sm:text-5xl">
              Download Wixzel OS
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-7 text-pretty text-fg-muted">
              Write the image to a USB stick or SD card and start your computer from it. On a PC, Wixzel runs from
              the stick and leaves the internal disk as it is. This is an early preview: expect rough edges.
            </p>
          </div>

          {!RELEASE.published && (
            <div className="mt-8 flex max-w-3xl gap-3 rounded-lg border border-border-strong px-4 py-3 text-[15px] leading-6">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />
              <p>
                <strong>{RELEASE.tag} isn&rsquo;t published yet.</strong>{" "}
                <span className="text-fg-muted">
                  The download buttons switch on when it is. Releases appear on{" "}
                  <a href={RELEASES} className="text-fg underline underline-offset-2">
                    GitHub
                  </a>
                  .
                </span>
              </p>
            </div>
          )}
        </section>

        {/* The three downloads */}
        <section className="pt-12">
          <div className="grid gap-4 lg:grid-cols-3">
            {downloads.map((d) => (
              <div key={d.id} className="flex flex-col gap-3 rounded-lg border border-border bg-bg p-6">
                <Badge d={d} />
                <h2 className="text-lg font-bold tracking-[-0.01em]">{d.name}</h2>
                <p className="text-[15px] leading-6 text-fg-muted">{d.machines}</p>
                <p className="font-mono text-xs leading-5 break-all text-fg-subtle">
                  {d.kind} · {d.file}
                </p>
                <div className="mt-auto flex flex-col gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <DownloadButton d={d} />
                    <a href={`#${d.id}`} className="text-sm font-semibold text-fg-muted hover:text-fg">
                      How to install ↓
                    </a>
                  </div>
                  <Checksum d={d} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-14 py-20">
          {/* Raspberry Pi 5 */}
          <Section d={pi} title="Install on a Raspberry Pi 5">
            <Need
              items={[
                "A Raspberry Pi 5 and its power supply",
                "A microSD card. Everything on it is erased",
                "A screen, keyboard and mouse",
                "Ethernet or Wi-Fi",
                "Raspberry Pi Imager, on another computer",
              ]}
            />
            <Steps>
              <CheckStep d={pi} />
              <Step n={2} title="Write it to the SD card">
                <p>
                  Open <a href="https://www.raspberrypi.com/software/">Raspberry Pi Imager</a>. Choose{" "}
                  <strong>Raspberry Pi 5</strong> as the device, then <strong>Choose OS → Use custom</strong> and
                  pick the <code className="font-mono text-[13px] text-fg">.img.xz</code> file (no need to unpack
                  it). Choose your SD card and write.
                </p>
                <p className="mt-2">
                  When Imager offers <strong>OS customisation</strong>, choose <strong>No</strong>: it&rsquo;s for
                  Raspberry Pi OS. Wixzel sets itself up on first boot.
                </p>
              </Step>
              <Step n={3} title="Start the Pi">
                <p>
                  Put the card in the Pi, connect the screen, keyboard and mouse, then the power. The first start
                  takes a little longer while the system fills the card.
                </p>
              </Step>
              <Step n={4} title="Set it up">
                <p>
                  The welcome setup asks for your language and keyboard, Wi-Fi and your account, then opens the
                  desktop.
                </p>
              </Step>
            </Steps>
          </Section>

          {/* PCs */}
          <Section d={pc} title="Install on a PC or laptop">
            <Need
              items={[
                "A 64-bit Intel or AMD PC or laptop with UEFI",
                "A USB stick of 16 GB or more. Everything on it is erased",
                "A USB keyboard and mouse, in case the built-in ones don't work yet",
                "balenaEtcher, or dd on Linux",
                "If the PC has Windows with BitLocker: its recovery key",
              ]}
            />
            <Steps>
              <CheckStep d={pc} />
              <Step n={2} title="Write it to the USB stick">
                <p>
                  Open <a href="https://etcher.balena.io">balenaEtcher</a>, choose <strong>Flash from file</strong>{" "}
                  and pick the <code className="font-mono text-[13px] text-fg">.img.xz</code> file, then the stick,
                  then <strong>Flash</strong>. Or on Linux, with <code className="font-mono text-[13px] text-fg">/dev/sdX</code>{" "}
                  as the stick (check it first: everything on it is erased):
                </p>
                <Code>{`xz -dc ${pc.file} | sudo dd of=/dev/sdX bs=4M conv=fsync status=progress`}</Code>
              </Step>
              <Step n={3} title="Before you start from the stick: Secure Boot">
                <p>
                  Wixzel starts through a boot loader signed with Microsoft&rsquo;s third-party certificate. Many PCs
                  accept it as they are, so try the stick first without changing anything.
                </p>
                <Note warn>
                  <p className="font-bold text-fg">If the PC has Windows, don&rsquo;t change which certificates Secure Boot allows.</p>
                  <p className="mt-1 text-fg-muted">
                    On PCs that had Windows&rsquo; 2026 boot manager update, changing the Secure Boot setting (for
                    example to &ldquo;Microsoft and 3rd party CA&rdquo;) can stop Windows from starting. If the
                    stick won&rsquo;t start with Secure Boot on, turn Secure Boot <strong>off</strong> instead, and
                    have your BitLocker recovery key at hand: Windows asks for it the next time it starts.
                  </p>
                </Note>
              </Step>
              <Step n={4} title="Start the PC from the stick">
                <p>
                  Plug in the stick and turn the PC on while pressing its boot menu key, then pick the USB stick.
                  The key is often F12, F11, F10, F9 or Esc. On a Surface, hold <strong>Volume down</strong> while
                  you press Power.
                </p>
              </Step>
              <Step n={5} title="Set it up, then shut down properly">
                <p>
                  The welcome setup asks for your language and keyboard, Wi-Fi and your account, then opens the
                  desktop. After the first start, shut down from the system rather than holding the power button:
                  a power cut soon after the first start can lose its settings.
                </p>
              </Step>
              <Step n={6} title="Going back to Windows">
                <p>
                  Shut down and take the stick out. On its first start the stick adds a &ldquo;Fedora&rdquo; entry
                  to the PC&rsquo;s boot list and puts it first, so the PC may stop there. Open the PC&rsquo;s firmware
                  settings (on a Surface, hold <strong>Volume up</strong> while you press Power) and move{" "}
                  <strong>Windows Boot Manager</strong> back to the top. We&rsquo;re removing this step from the
                  image.
                </p>
              </Step>
            </Steps>
          </Section>

          {/* ARM */}
          <Section d={arm} title="Run on ARM, in a virtual machine">
            <p className="mt-4 max-w-3xl text-[15px] leading-6 text-fg-muted">
              There&rsquo;s no image to start an ARM PC from a stick yet. This disk runs Wixzel in a virtual machine,
              which is how it has been tested, on a MacBook Air M2. The desktop draws without graphics acceleration
              there, so it&rsquo;s slow.
            </p>
            <Need
              items={[
                "A Mac with Apple silicon (or an arm64 Linux PC with QEMU)",
                "About 3 GB of free memory and 15 GB of disk",
                "QEMU, from Homebrew on a Mac",
              ]}
            />
            <Steps>
              <CheckStep d={arm} />
              <Step n={2} title="Install QEMU and get the start script">
                <p>The script starts the disk in a window at your screen&rsquo;s resolution.</p>
                <Code>{"brew install qemu"}</Code>
                <Code>{`curl -LO https://raw.githubusercontent.com/wixzel/wixzel-os/${RELEASE.tag}/dev/mac-vm.sh`}</Code>
              </Step>
              <Step n={3} title="Start it">
                <Code>{`sh mac-vm.sh ${arm.file}`}</Code>
                <p className="mt-3">
                  Set <code className="font-mono text-[13px] text-fg">WX_MEM=2048</code> in front of the command on
                  a Mac with 8 GB if other things are running.
                </p>
              </Step>
              <Step n={4} title="Set it up, then shut down properly">
                <p>
                  The welcome setup asks for your language and keyboard and your account, then opens the desktop.
                  Shut it down from the system, not by closing the window, the first time.
                </p>
              </Step>
            </Steps>
          </Section>

          {/* Known issues */}
          <section className="border-t border-border pt-14">
            <h3 className="text-2xl font-bold tracking-[-0.02em]">Good to know</h3>
            <ul className="mt-6 grid max-w-3xl gap-3 text-[15px] leading-6 text-fg-muted">
              <li>Nothing installs to a PC&rsquo;s internal disk yet. Wixzel runs from the stick.</li>
              <li>
                On PCs the firmware&rsquo;s boot menu still says &ldquo;Fedora&rdquo;, the Linux system Wixzel is built
                on. Our own name there comes later.
              </li>
              <li>
                On some laptops, built-in keyboards, touchpads and touch screens may not work yet. Keep a USB keyboard
                and mouse at hand.
              </li>
              <li>
                Questions and bugs:{" "}
                <a href="https://github.com/wixzel/wixzel-os/issues" className="text-fg underline underline-offset-2">
                  GitHub issues
                </a>
                .
              </li>
            </ul>
          </section>
        </div>
      </main>

      <SiteFooter note="Wixzel OS is open source, built on Linux and written in Rust." />
    </div>
  );
}
