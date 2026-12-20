import { holidays, holiday } from "@/lib/holidays"
import { ImageResponse } from "next/og"
import { DESTINATIONS, bySlug } from "@/lib/destinations"
import { sections, guideShareKey, guideShareLabel } from "@/lib/metadata"
import { GUIDES } from "@/lib/guides-data"
import { card } from "../card"

export const dynamic = "force-static"
export const dynamicParams = false
export const generateStaticParams = () =>
  [...Object.keys(sections), ...DESTINATIONS.map(d => d.slug), ...GUIDES.map(guideShareKey), ...holidays.map(h => "trip-" + h.slug)].map(key => ({ file: key + ".png" }))

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const key = (await params).file.replace(/\.png$/, "")
  const d = bySlug(key)
  const g = GUIDES.find(x => guideShareKey(x) === key)
  const h = key.startsWith("trip-") ? holiday(key.slice(5)) : undefined
  const info = h ? { heading: h.name, label: "From " + h.city + "  /  " + h.days + " days" }
    : g ? { heading: g.title, label: guideShareLabel(g) }
    : d ? { heading: d.name, label: d.state + "  /  Travel guide" } : sections[key as keyof typeof sections]
  if (!info) return new Response(null, { status: 404 })
  return new ImageResponse(card(info.heading, info.label), { width: 1200, height: 630 })
}
