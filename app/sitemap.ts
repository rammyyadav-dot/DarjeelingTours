import { SITE_URL as origin } from "@/lib/site"
import { DESTINATIONS } from "@/lib/destinations"

export const dynamic = "force-static"

export default function sitemap() {
  return ["/", "/about", "/contact", "/destinations", ...DESTINATIONS.map(d => `/destinations/${d.slug}`)].map(path => ({ url: origin + path }))
}
