/**
 * The release the Download page points at. Files live on GitHub Releases
 * (wixzel/wixzel-os), named the way the CI `release` job names them.
 *
 * PLACEHOLDER: no version release exists yet. While `published` is false the
 * page says so and the download buttons are switched off. When the release
 * is out: set `tag`, set `published: true`, and fill in each file's `sha256`
 * and `size` from the release's `.sha256` files.
 *
 * The x86-64 and arm64 files are not attached by the release job yet: today
 * it only publishes the Pi image (ai-native-os, .github/workflows/ci.yml).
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
  /** One line under the name: which machines. */
  machines: string;
  file: string;
  /** What the file is, in a few words. */
  kind: string;
  /** e.g. "1.2 GB", once known. */
  size?: string;
  /** Filled in from the release's .sha256 file. */
  sha256?: string;
  /** Where it has actually run. */
  tested: string;
  /** true: on real hardware; false: only in a virtual machine. */
  onHardware: boolean;
};

const file = (stem: string, ext: string) => `${stem}-${RELEASE.tag}.${ext}`;

export const downloads: Download[] = [
  {
    id: "raspberry-pi-5",
    name: "Raspberry Pi 5",
    machines: "For the Raspberry Pi 5, on an SD card.",
    file: file("wixzel-os-rpi5", "img.xz"),
    kind: "SD card image",
    tested: "Runs on a Raspberry Pi 5",
    onHardware: true,
  },
  {
    id: "pc",
    name: "PCs and laptops",
    machines: "For 64-bit Intel and AMD PCs (x86-64) with UEFI, from a USB stick.",
    file: file("wixzel-os-x86-64-usb", "img.xz"),
    kind: "USB stick image",
    tested: "Boots from a stick on a Surface Laptop 2",
    onHardware: true,
  },
  {
    id: "arm",
    name: "ARM (virtual machine)",
    machines: "For 64-bit ARM (arm64), in a virtual machine such as QEMU on an Apple silicon Mac.",
    file: file("wixzel-os-arm64-vm", "qcow2"),
    kind: "Virtual machine disk",
    tested: "Has only run in a virtual machine",
    onHardware: false,
  },
];

export const urlOf = (d: Download) => `${base}/${d.file}`;
export const sumUrlOf = (d: Download) => `${base}/${d.file}.sha256`;
export const RELEASES = `${REPO}/releases`;
export const GITHUB = REPO;
