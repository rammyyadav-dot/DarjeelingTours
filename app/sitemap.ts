import { SITE_URL as origin } from "@/lib/site"
import { DESTINATIONS } from "@/lib/destinations"
import { GUIDES } from "@/lib/guides-data"

export const dynamic = "force-static"

export default function sitemap() {
  return ["/", "/about", "/contact", "/destinations", ...DESTINATIONS.map(d => `/destinations/${d.slug}`), "/guides", ...GUIDES.map(g => `/guides/${g.slug}`)].map(path => ({ url: origin + path }))
}
