import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../chrome";
import { RELEASE, RELEASES, available, downloads, sumUrlOf, urlOf, type Download } from "../downloads";
import { Copy } from "./copy";

const title = "Download Wixzel OS: PCs, ARM PCs and Raspberry Pi 5";
const description =
  "Download the Wixzel OS developer preview: an installer for x86-64 and ARM PCs, and an SD card image for the Raspberry Pi 5, with step-by-step instructions.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/download" },
  openGraph: { url: "https://os.wixzel.com/download", title, description },
  twitter: { title, description },
};

const byId = (id: string) => downloads.find((d) => d.id === id)!;
const pc = byId("pc");
const arm = byId("arm");
const pi = byId("raspberry-pi-5");

const mono = "font-mono text-[13px] text-fg";

function Pill({ hardware, children }: { hardware: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        hardware ? "bg-accent-subtle text-fg" : "border border-border text-fg-muted"
      }`}
    >
      <span className={`size-1.5 rounded-full ${hardware ? "bg-[var(--success)]" : "bg-fg-subtle"}`} />
      {children}
    </span>
  );
}

const Badge = ({ d }: { d: Download }) => <Pill hardware={d.onHardware}>{d.status}</Pill>;

function DownloadButton({ d }: { d: Download }) {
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

function Checksum({ d }: { d: Download }) {
  if (!d.ready) return null;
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
      {available(d) ? (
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

function CheckCommands({ file }: { file: string }) {
  return (
    <>
      <Code>{`shasum -a 256 -c ${file}.sha256`}</Code>
      <p className="mt-3">
        It should print <strong>OK</strong>. On Windows, run this in PowerShell and compare the result with the
        checksum on this page:
      </p>
      <Code>{`Get-FileHash ${file} -Algorithm SHA256`}</Code>
    </>
  );
}

function Section({
  id,
  title,
  badge,
  children,
}: {
  id: string;
  title: string;
  badge: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border pt-14">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-bold tracking-[-0.02em]">{title}</h3>
        {badge}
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
              On a PC: download the installer, write it to a USB stick, start from it and install, beside Windows or
              on its own.
              On a Raspberry Pi 5: write the image to an SD card and start the Pi. This is an early preview: expect
              rough edges.
            </p>
          </div>

          {!RELEASE.published && (
            <div className="mt-8 flex max-w-3xl gap-3 rounded-lg border border-border-strong px-4 py-3 text-[15px] leading-6">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />
              <p>
                <strong>{RELEASE.tag} isn&rsquo;t published yet, and the PC installer is still being built.</strong>{" "}
                <span className="text-fg-muted">
                  The download buttons switch on when each file is ready. Releases appear on{" "}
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
                    <a
                      href={d.id === pi.id ? `#${pi.id}` : "#install-pc"}
                      className="text-sm font-semibold text-fg-muted hover:text-fg"
                    >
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
          {/* PCs: one flow for x86-64 and ARM */}
          <Section
            id="install-pc"
            title="Install on a PC or laptop"
            badge={<Pill hardware={false}>Installer in progress</Pill>}
          >
            <Note>
              The installer is being built. These steps show how installing will work, and they&rsquo;ll be checked
              against the real installer before it&rsquo;s released. Wixzel OS itself already starts on a Surface
              Laptop 2 (x86-64) and in an ARM virtual machine.
            </Note>
            <Need
              items={[
                "A 64-bit PC or laptop with UEFI: Intel or AMD (x86-64), or ARM (arm64)",
                "A USB stick. Everything on it is erased",
                "Room for Wixzel OS: about 32 GB of free space beside Windows, or a disk you can erase",
                "balenaEtcher, Rufus, Ventoy or dd to write the stick",
                "If the PC has Windows with BitLocker: its recovery key",
                "A wired keyboard and mouse, in case the built-in ones don't work yet",
              ]}
            />
            <Steps>
              <Step n={1} title="Download the installer and check it">
                <p>
                  Pick the installer for your PC: <code className={mono}>{pc.file}</code> for Intel and AMD, or{" "}
                  <code className={mono}>{arm.file}</code> for ARM (for example Snapdragon). Download it and its{" "}
                  <code className={mono}>.sha256</code> file into the same folder, then check the download is
                  complete and unchanged. On macOS or Linux:
                </p>
                <CheckCommands file={pc.file} />
              </Step>
              <Step n={2} title="Write it to a USB stick">
                <p>
                  Open <a href="https://etcher.balena.io">balenaEtcher</a>, choose <strong>Flash from file</strong>,
                  pick the ISO, then the stick, then <strong>Flash</strong>. On Windows you can use{" "}
                  <a href="https://rufus.ie">Rufus</a> instead. If your stick already has{" "}
                  <a href="https://www.ventoy.net">Ventoy</a>, copy the ISO onto it. On Linux you can also use{" "}
                  <code className={mono}>dd</code> (with <code className={mono}>/dev/sdX</code> as the stick; check it
                  first):
                </p>
                <Code>{`sudo dd if=${pc.file} of=/dev/sdX bs=4M conv=fsync status=progress`}</Code>
              </Step>
              <Step n={3} title="Turn Secure Boot off">
                <p>
                  Open the PC&rsquo;s firmware settings (often F2, F10 or Del while it starts; on a Surface, hold{" "}
                  <strong>Volume up</strong> while you press Power) and set Secure Boot to off.
                </p>
                <Note warn>
                  <p className="font-bold text-fg">
                    If the PC has Windows, turn Secure Boot off. Don&rsquo;t change its certificates.
                  </p>
                  <p className="mt-1 text-fg-muted">
                    On PCs that had Windows&rsquo; 2026 boot manager update, switching Secure Boot to another set of
                    certificates (for example &ldquo;Microsoft and 3rd party CA&rdquo;) can stop Windows from
                    starting. With Secure Boot off, Windows asks for your BitLocker recovery key the next time it
                    starts, so have it at hand.
                  </p>
                </Note>
              </Step>
              <Step n={4} title="Start from the stick">
                <p>
                  Plug in the stick and turn the PC on while pressing its boot menu key, then pick the USB stick.
                  The key is often F12, F11, F10, F9 or Esc. On a Surface, hold <strong>Volume down</strong> while
                  you press Power.
                </p>
                <p className="mt-2">
                  The stick starts Wixzel OS itself. Its first page offers <strong>Try Wixzel OS</strong>, which runs
                  from the stick and keeps nothing when you shut down, or <strong>Install on this computer</strong>.
                </p>
              </Step>
              <Step n={5} title="Choose where it goes">
                <p>Pick the disk, then one of:</p>
                <ul className="mt-2 flex flex-col gap-2">
                  <li>
                    <strong>Beside Windows</strong>: uses the disk&rsquo;s free space and keeps Windows and its files.
                    Each time the PC starts, you choose Windows or Wixzel OS. Needs about 32 GB free.
                  </li>
                  <li>
                    <strong>Erase this disk</strong>: everything on it is replaced by Wixzel OS. Back it up first.
                  </li>
                </ul>
                <Note>
                  The installer doesn&rsquo;t shrink Windows. If there isn&rsquo;t enough free space, make room in
                  Windows first: open <strong className="text-fg">Disk Management</strong>, right-click the Windows
                  partition and choose <strong className="text-fg">Shrink Volume</strong>. Have your BitLocker
                  recovery key at hand.
                </Note>
              </Step>
              <Step n={6} title="Lock the disk">
                <p>
                  <strong>Lock the disk</strong> is on by default, so your files can&rsquo;t be read if the PC is lost
                  or stolen. The disk unlocks with the PC&rsquo;s security chip (TPM) when it starts, or with a
                  passphrase you choose if the PC has no TPM.
                </p>
              </Step>
              <Step n={7} title="Install, then restart">
                <p>
                  Confirm, and the installer copies Wixzel OS to the disk (about 10 minutes). Take out the stick and
                  restart. The welcome setup then asks for your language, Wi-Fi and your account.
                </p>
              </Step>
            </Steps>
          </Section>

          {/* Raspberry Pi 5 */}
          <Section id={pi.id} title="Install on a Raspberry Pi 5" badge={<Badge d={pi} />}>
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
              <Step n={1} title="Download the image and check it">
                <p>
                  Download <code className={mono}>{pi.file}</code> and its <code className={mono}>.sha256</code>{" "}
                  file into the same folder, then check the download is complete and unchanged. On macOS or Linux:
                </p>
                <CheckCommands file={pi.file} />
              </Step>
              <Step n={2} title="Write it to the SD card">
                <p>
                  Open <a href="https://www.raspberrypi.com/software/">Raspberry Pi Imager</a>. Choose{" "}
                  <strong>Raspberry Pi 5</strong> as the device, then <strong>Choose OS → Use custom</strong> and
                  pick the <code className={mono}>.img.xz</code> file (no need to unpack it). Choose your SD card and
                  write.
                </p>
                <p className="mt-2">
                  When Imager offers <strong>OS customisation</strong>, choose <strong>No</strong>: it&rsquo;s for
                  Raspberry Pi OS. Wixzel OS sets itself up on first start.
                </p>
                <Note>
                  Coming later: Wixzel OS listed in Raspberry Pi Imager itself, so you can pick it there without
                  downloading the image first.
                </Note>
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
                  desktop. The first time, shut down from the system rather than pulling the power.
                </p>
              </Step>
            </Steps>
          </Section>

          {/* Good to know */}
          <section className="border-t border-border pt-14">
            <h3 className="text-2xl font-bold tracking-[-0.02em]">Good to know</h3>
            <ul className="mt-6 grid max-w-3xl gap-3 text-[15px] leading-6 text-fg-muted">
              <li>
                Wixzel OS is built on Fedora Linux, so some boot screens may still say &ldquo;Fedora&rdquo;. Our own name
                there comes later.
              </li>
              <li>
                On some laptops, built-in keyboards, touchpads and touch screens may not work yet. Keep a wired
                keyboard and mouse at hand.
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
