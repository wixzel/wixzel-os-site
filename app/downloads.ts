/**
 * The release the Download page points at, with files named the way CI
 * names them. The Pi image is on GitHub Releases (wixzel/wixzel-os). The
 * installer ISOs are on Cloudflare R2, served at /dl/ by
 * functions/dl/[[path]].ts: the x86-64 one is over GitHub's 2 GiB limit.
 *
 * v0.1.0-preview.2 is published (a pre-release; the ISOs are on R2 but not listed). For
 * a new release: set `tag`, and fill in each file's `sha256` and `size` from
 * the release's `.sha256` files. `published: false` switches every download
 * button off and shows a "not published yet" notice.
 *
 * The ISOs have `ready: false`, so the page shows them as coming. A version
 * tag's `release-iso` CI job uploads them to R2, but set `ready: true`
 * (with `size` and `sha256`) only once that version's ISO has booted and
 * installed on real hardware.
 */
export const RELEASE = {
  tag: "v0.1.0-preview.2",
  published: true,
};

const REPO = "https://github.com/wixzel/wixzel-os";
const base = `${REPO}/releases/download/${RELEASE.tag}`;

export type Download = {
  id: string;
  name: string;
  /** One line under the name: which machines, and how it's installed. */
  machines: string;
  file: string;
  /** What the file is, in a few words. */
  kind: string;
  /** e.g. "1.2 GB", once known. */
  size?: string;
  /** Filled in from the release's .sha256 file. */
  sha256?: string;
  /** Where the file is served: GitHub Releases, or R2 at /dl. */
  host: "github" | "r2";
  /** The file exists (or will be in RELEASE). false: still being built. */
  ready: boolean;
  /** What's ready, in general terms (no named test devices). */
  status: string;
};

const file = (stem: string, ext: string) => `${stem}-${RELEASE.tag}.${ext}`;

export const downloads: Download[] = [
  {
    id: "pc",
    name: "PCs and laptops",
    machines: "For 64-bit Intel and AMD PCs (x86-64). Boot the installer from a USB stick and install to the PC's disk.",
    file: file("wixzel-os-x86-64", "iso"),
    kind: "Installer ISO",
    host: "r2",
    ready: false,
    status: "Installer in progress",
  },
  {
    id: "arm",
    name: "ARM PCs",
    machines: "For 64-bit ARM PCs (arm64) with UEFI. Boot the installer from a USB stick and install to the PC's disk.",
    file: file("wixzel-os-arm64", "iso"),
    kind: "Installer ISO",
    host: "r2",
    ready: false,
    status: "Installer in progress",
  },
  {
    id: "raspberry-pi-5",
    name: "Raspberry Pi 5",
    machines: "For the Raspberry Pi 5. Write the image to an SD card and start the Pi.",
    file: file("wixzel-os-rpi5", "img.xz"),
    kind: "SD card image",
    host: "github",
    size: "588 MB",
    sha256: "8395a411a69fc46c55141bd78802af020a86f848ac4fdae5d4203f14d40df088",
    ready: true,
    status: "Image ready",
  },
];

export const urlOf = (d: Download) => (d.host === "r2" ? `/dl/${d.file}` : `${base}/${d.file}`);
export const sumUrlOf = (d: Download) => `${urlOf(d)}.sha256`;
/** A file can be downloaded now. */
export const available = (d: Download) => RELEASE.published && d.ready;
export const RELEASES = `${REPO}/releases`;
export const GITHUB = REPO;
