/**
 * The release the Download page points at. Files live on GitHub Releases
 * (wixzel/wixzel-os), named the way the CI `release` job names them.
 *
 * PLACEHOLDER: no version release exists yet. While `published` is false the
 * page says so and every download button is switched off. When the release
 * is out: set `tag`, set `published: true`, and fill in each file's `sha256`
 * and `size` from the release's `.sha256` files.
 *
 * PLACEHOLDER: the x86-64 and arm64 installer ISOs don't exist yet (being
 * planned in ai-native-os). Their entries have `ready: false`, so the page
 * shows them as coming even after the release is published. Today's
 * run-from-USB disk images are deliberately not linked as installers. Set
 * `ready: true` once the release carries the ISO. The release job also has
 * to attach them; today it only publishes the Pi image.
 */
export const RELEASE = {
  tag: "v0.1.0-preview.1",
  published: false,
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
  /** The file exists (or will be in RELEASE). false: still being built. */
  ready: boolean;
  /** Where it has actually run, honestly. */
  status: string;
  /** true: proven on real hardware. */
  onHardware: boolean;
};

const file = (stem: string, ext: string) => `${stem}-${RELEASE.tag}.${ext}`;

export const downloads: Download[] = [
  {
    id: "pc",
    name: "PCs and laptops",
    machines: "For 64-bit Intel and AMD PCs (x86-64). Boot the installer from a USB stick and install to the PC's disk.",
    file: file("wixzel-os-x86-64", "iso"),
    kind: "Installer ISO",
    ready: false,
    status: "Installer in progress",
    onHardware: false,
  },
  {
    id: "arm",
    name: "ARM PCs",
    machines: "For 64-bit ARM PCs (arm64) with UEFI. Boot the installer from a USB stick and install to the PC's disk.",
    file: file("wixzel-os-arm64", "iso"),
    kind: "Installer ISO",
    ready: false,
    status: "Installer in progress",
    onHardware: false,
  },
  {
    id: "raspberry-pi-5",
    name: "Raspberry Pi 5",
    machines: "For the Raspberry Pi 5. Write the image to an SD card and start the Pi.",
    file: file("wixzel-os-rpi5", "img.xz"),
    kind: "SD card image",
    ready: true,
    status: "Runs on a Raspberry Pi 5",
    onHardware: true,
  },
];

export const urlOf = (d: Download) => `${base}/${d.file}`;
export const sumUrlOf = (d: Download) => `${base}/${d.file}.sha256`;
/** A file can be downloaded now. */
export const available = (d: Download) => RELEASE.published && d.ready;
export const RELEASES = `${REPO}/releases`;
export const GITHUB = REPO;
