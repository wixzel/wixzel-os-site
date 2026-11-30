import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/Manrope-Variable.ttf",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/JetBrainsMono-Regular.ttf",
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Wixzel OS is a beautifully designed, AI-native operating system: its own desktop and apps, voice that runs on your machine, and AI agents built into the system that ask before they act. For PCs, laptops and the Raspberry Pi. Open source, written in Rust.";

export const metadata: Metadata = {
  metadataBase: new URL("https://os.wixzel.com"),
  title: { absolute: "Wixzel OS: a beautifully designed, AI-native operating system" },
  description,
  applicationName: "Wixzel OS",
  keywords: [
    "Wixzel OS",
    "AI operating system",
    "AI-native OS",
    "Linux desktop",
    "Raspberry Pi 5 OS",
    "AI agents",
    "MCP",
    "open source operating system",
    "Rust",
  ],
  authors: [{ name: "Wixzel", url: "https://wixzel.com" }],
  creator: "Wixzel",
  publisher: "Wixzel",
  alternates: { canonical: "/" },
  icons: { icon: "/brand/wixzel-mark.svg", apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    url: "https://os.wixzel.com",
    siteName: "Wixzel OS",
    title: "Wixzel OS: a beautifully designed, AI-native operating system",
    description:
      "Its own desktop and apps, designed from scratch. AI agents that are part of the system and ask before they act.",
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Wixzel OS: its desktop with the Store and Files open" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wixzel OS: a beautifully designed, AI-native operating system",
    description:
      "Its own desktop and apps, designed from scratch. AI agents that are part of the system and ask before they act.",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
