import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://farukgurbuz.com/", changeFrequency: "monthly", priority: 1 },
    { url: "https://farukgurbuz.com/publications", changeFrequency: "monthly", priority: 0.8 },
  ];
}
