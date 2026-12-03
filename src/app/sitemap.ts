import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date();
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/peakcut-vs-openshorts-vs-supoclip", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/peakcut-vs-opus-clip", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/peakcut-vs-klap", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/cloud-alternatives", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/install/windows", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/install/docker", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/guides/ollama-local-llm", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/troubleshooting", priority: 0.85, changeFrequency: "weekly" as const },
  ];

  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
