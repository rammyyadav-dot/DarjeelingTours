import { ImageResponse } from "next/og"
import { DESTINATIONS, bySlug } from "@/lib/destinations"
import { sections } from "@/lib/metadata"
import { card } from "../card"

export const dynamic = "force-static"
export const dynamicParams = false
export const generateStaticParams = () =>
  [...Object.keys(sections), ...DESTINATIONS.map(d => d.slug)].map(key => ({ file: key + ".png" }))

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const key = (await params).file.replace(/\.png$/, "")
  const d = bySlug(key)
  const info = d ? { heading: d.name, label: d.state + "  /  Travel guide" } : sections[key as keyof typeof sections]
  if (!info) return new Response(null, { status: 404 })
  return new ImageResponse(card(info.heading, info.label), { width: 1200, height: 630 })
}
