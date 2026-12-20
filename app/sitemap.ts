import type { MetadataRoute } from "next"
import { DESTINATIONS } from "@/lib/destinations"
import { SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  // Sitemap URLs must be absolute; with no site address configured, emit an empty (valid) sitemap.
  if (!SITE_URL) return []
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly") =>
    ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority })
  return [
    page("/", 1, "weekly"),
    page("/destinations", 0.9, "weekly"),
    ...DESTINATIONS.map(d => page(`/destinations/${d.slug}`, 0.8, "monthly")),
    page("/about", 0.5, "monthly"),
    page("/contact", 0.6, "monthly"),
  ]
}
