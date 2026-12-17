import type { MetadataRoute } from "next";
import { locales } from "@/content/types";

const SITE = "https://farukgurbuz.com";
const pages = [
  { path: "", priority: 1 },
  { path: "/publications", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}${path}`])) },
    }))
  );
}
