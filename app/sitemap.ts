import { SITE_URL as origin } from "@/lib/site"
import { DESTINATIONS } from "@/lib/destinations"
import { holidays } from "@/lib/holidays"
import { INTENT_PAGES } from "@/lib/intent-pages"
import { GUIDES } from "@/lib/guides-data"

export const dynamic = "force-static"

export default function sitemap() {
  return ["/", "/about", "/contact", "/destinations", ...DESTINATIONS.map(d => `/destinations/${d.slug}`), "/holidays", ...holidays.map(h => h.path), "/guides", "/northeast-india-tour-packages", ...INTENT_PAGES.map(p => `/${p.slug}`), ...GUIDES.map(g => `/guides/${g.slug}`)].map(path => ({ url: origin + path }))
}
