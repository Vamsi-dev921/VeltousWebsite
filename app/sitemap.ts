import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://veltous.com/",
      lastModified: new Date("2026-12-11T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
