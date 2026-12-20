import { ImageResponse } from "next/og"
import { DESTINATIONS, bySlug } from "@/lib/destinations"
import { sections, guideShareKey, guideShareLabel, holidayShareKey } from "@/lib/metadata"
import { HOLIDAYS } from "@/lib/holidays-data"
import { GUIDES } from "@/lib/guides-data"
import { card } from "../card"

export const dynamic = "force-static"
export const dynamicParams = false
export const generateStaticParams = () =>
  [...Object.keys(sections), ...DESTINATIONS.map(d => d.slug), ...GUIDES.map(guideShareKey), ...HOLIDAYS.map(holidayShareKey)].map(key => ({ file: key + ".png" }))

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const key = (await params).file.replace(/\.png$/, "")
  const d = bySlug(key)
  const g = GUIDES.find(x => guideShareKey(x) === key)
  const h = HOLIDAYS.find(x => holidayShareKey(x) === key)
  const info = h ? { heading: h.title, label: `From ${h.city}  /  ${h.duration}` } : g ? { heading: g.title, label: guideShareLabel(g) }
    : d ? { heading: d.name, label: d.state + "  /  Travel guide" } : sections[key as keyof typeof sections]
  if (!info) return new Response(null, { status: 404 })
  return new ImageResponse(card(info.heading, info.label), { width: 1200, height: 630 })
}
