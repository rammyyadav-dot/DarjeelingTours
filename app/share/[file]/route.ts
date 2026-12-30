import { records } from "@/lib/dmc.json"
import { holidays, holiday } from "@/lib/holidays"
import { ImageResponse } from "next/og"
import { DESTINATIONS, bySlug } from "@/lib/destinations"
import { sections, guideShareKey, guideShareLabel, intlShareKey, thingsShareKey, tmShareKey, akShareKey, skShareKey } from "@/lib/metadata"
import { THINGS } from "@/lib/things"
import { TM } from "@/lib/tawang-data"
import { AK } from "@/lib/assam-data"
import { SK } from "@/lib/sikkim-data"
import { INTL } from "@/lib/international-data"
import { GUIDES } from "@/lib/guides-data"
import { allHolidayProducts, packageShareKey } from "@/lib/packages-catalogue"
import { allNepalProducts, nepalShareKey } from "@/lib/nepal-holidays"
import { pokharaPages, pokharaShareKey, pokharaKind } from "@/lib/pokhara"
import { allBhutanProducts, bhutanShareKey } from "@/lib/bhutan-holidays"
import { allKailashProducts, kailashShareKey, statusLabel } from "@/lib/kailash-holidays"
import {allHillProducts,hillShareKey} from "@/lib/hill-holidays"
import { card } from "../card"
import sharp from "sharp"

export const dynamic = "force-static"
export const dynamicParams = false
export const generateStaticParams = () =>
  [...Object.keys(sections), ...records.map(s => "dmc-"+s.slug), ...DESTINATIONS.map(d => d.slug), ...GUIDES.map(guideShareKey), ...holidays.map(h => "trip-" + h.slug), ...INTL.map(intlShareKey), ...THINGS.map(thingsShareKey), ...pokharaPages.map(pokharaShareKey), ...TM.map(tmShareKey), ...AK.map(akShareKey), ...SK.map(skShareKey), ...allHolidayProducts.map(packageShareKey), ...allNepalProducts.map(nepalShareKey), ...allBhutanProducts.map(bhutanShareKey), ...allKailashProducts.map(kailashShareKey), ...allHillProducts.map(hillShareKey)].map(key => ({ file: key + ".jpg" }))

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const key = (await params).file.replace(/\.jpg$/, "")
  const d = bySlug(key)
  const g = GUIDES.find(x => guideShareKey(x) === key)
  const h = key.startsWith("trip-") ? holiday(key.slice(5)) : undefined
  const t = THINGS.find(x => thingsShareKey(x) === key)
  const k = SK.find(x => skShareKey(x) === key)
  const a = AK.find(x => akShareKey(x) === key)
  const m = TM.find(x => tmShareKey(x) === key)
  const i = INTL.find(x => intlShareKey(x) === key)
  const pkg = allHolidayProducts.find(p => packageShareKey(p) === key)
  const np = allNepalProducts.find(p => nepalShareKey(p) === key)
  const bp = allBhutanProducts.find(p => bhutanShareKey(p) === key)
  const kp = allKailashProducts.find(p => kailashShareKey(p) === key)
  const hp=allHillProducts.find(p=>hillShareKey(p)===key)
  const trade = records.find(s => "dmc-"+s.slug === key)
  const info = trade ? {heading: "B2B ground handling", label: trade.name}
    : hp ? {heading: hp.name, label: "Eastern Himalayas / "+hp.days+" days"}
    : kp ? { heading: kp.name, label: "Kailash planning / " + statusLabel(kp) }
    : bp ? { heading: bp.name, label: "Bhutan holiday  /  " + bp.days + " days" }
    : pokharaPages.some(p => pokharaShareKey(p) === key) ? (p => ({ heading: p.title, label: "Pokhara  /  " + pokharaKind(p) }))(pokharaPages.find(p => pokharaShareKey(p) === key)!)
    : np ? { heading: np.name, label: "Nepal holiday  /  " + np.days + " days" }
    : pkg ? { heading: pkg.name, label: (pkg.origin ? "From "+pkg.origin.city : pkg.region) + "  /  " + pkg.days + " days" }
    : t ? { heading: "Things to do in " + t.name, label: t.state + "  /  Travel guide" }
    : k ? { heading: k.name, label: "From " + k.origin + "  /  " + k.duration }
    : a ? { heading: a.name, label: "From " + a.origin + "  /  " + a.duration }
    : m ? { heading: m.name, label: "From " + m.origin + "  /  " + m.duration }
    : i ? { heading: i.name, label: i.local ? "Day tour  /  " + i.duration : "From " + i.origin + "  /  " + i.duration }
    : h ? { heading: h.name, label: "From " + h.city + "  /  " + h.days + " days" }
    : g ? { heading: g.title, label: guideShareLabel(g) }
    : d ? { heading: d.name, label: d.state + "  /  Travel guide" } : sections[key as keyof typeof sections]
  if (!info) return new Response(null, { status: 404 })
  const png = Buffer.from(await new ImageResponse(card(info.heading, info.label), { width: 1200, height: 630 }).arrayBuffer())
  const jpg = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toBuffer()
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } })
}
