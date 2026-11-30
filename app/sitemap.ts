import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://os.wixzel.com", changeFrequency: "weekly", priority: 1 },
    { url: "https://os.wixzel.com/download", changeFrequency: "weekly", priority: 0.9 },
  ];
}
