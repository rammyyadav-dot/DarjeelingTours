import tradeOnly from "@/lib/trade-only.json"
import { records } from "@/lib/dmc.json"
import { SITE_URL as origin } from "@/lib/site"
import { DESTINATIONS } from "@/lib/destinations"
import { holidays } from "@/lib/holidays"
import { INTENT_PAGES } from "@/lib/intent-pages"
import { GUIDES } from "@/lib/guides-data"
import { TM } from "@/lib/tawang-data"
import { AK } from "@/lib/assam-data"
import { SK } from "@/lib/sikkim-data"
import { INTL } from "@/lib/international-data"
import { THINGS } from "@/lib/things"
import { allHolidayProducts, packagePath } from "@/lib/packages-catalogue"
import { allNepalProducts, nepalPath, NEPAL_HUB, NEPAL_INDIA_HUB } from "@/lib/nepal-holidays"
import { allBhutanProducts, bhutanPath, BHUTAN_HUB, BHUTAN_INDIA_HUB } from "@/lib/bhutan-holidays"
import { allKailashProducts, kailashPath, KAILASH_HUB, KAILASH_INDIA_HUB } from "@/lib/kailash-holidays"
import {allHillProducts,hillPath,HILL_INDIA_HUB} from "@/lib/hill-holidays"
import { pokharaIndexed, pokharaPath, POKHARA_HUB } from "@/lib/pokhara"
import lastmod from "@/lib/lastmod.json"

export const dynamic = "force-static"

// lastmod is the date the page's source last changed (see scripts/update-lastmod.mjs).
const entry = (path: string, key: keyof typeof lastmod) => ({ url: origin + path, lastModified: lastmod[key] })

export default function sitemap() {
  return [
    entry("/", "home"), entry("/about", "about"), entry("/contact", "contact"),
    entry("/destinations", "destinations"), ...DESTINATIONS.map(d => entry(`/destinations/${d.slug}`, "destination")),
    entry("/packages", "holidayCollection"), entry("/packages/south-india", "southHolidays"), ...allHolidayProducts.map(p => entry(packagePath(p), p.origin ? "southHolidays" : "holidayCollection")),
    entry("/holidays", "holidays"), ...holidays.map(h => entry(h.path, "holidays")),
    entry("/guides", "guides"), entry("/northeast-india-tour-packages", "packages"), entry("/darjeeling-sikkim-tour-packages", "hill"), entry(HILL_INDIA_HUB,"hill"), ...allHillProducts.map(p=>entry(hillPath(p),"hill")), entry("/darjeeling-trip-ideas", "intents"),
    ...INTENT_PAGES.map(p => entry(`/${p.slug}`, "intents")),
    ...GUIDES.map(g => entry(`/guides/${g.slug}`, "guides")),
    entry("/places-to-visit-in-north-east-india", "things"), ...THINGS.map(d => entry(`/things-to-do/${d.slug}`, "things")),
    entry("/tawang-meghalaya-tours", "tawang"), ...TM.map(p => entry(`/tawang-meghalaya-tours/${p.slug}`, "tawang")),
    entry("/assam-kaziranga-tours", "assam"), ...AK.map(p => entry(`/assam-kaziranga-tours/${p.slug}`, "assam")),
    entry("/north-sikkim-gangtok-tours", "sikkim"), ...SK.map(p => entry(`/north-sikkim-gangtok-tours/${p.slug}`, "sikkim")),
    entry("/dmc", "dmc"), ...records.filter(s => !tradeOnly.includes(s.slug)).map(s => entry(`/dmc/${s.slug}`, "dmc")),
    entry(NEPAL_HUB, "nepal"), entry(NEPAL_INDIA_HUB, "nepal"), ...allNepalProducts.map(p => entry(nepalPath(p), "nepal")),
    entry(POKHARA_HUB, "pokhara"), ...pokharaIndexed.map(p => entry(pokharaPath(p), "pokhara")),
    entry(BHUTAN_HUB, "bhutan"), entry(BHUTAN_INDIA_HUB,"bhutan"), ...allBhutanProducts.map(p=>entry(bhutanPath(p),"bhutan")),
    entry(KAILASH_HUB,"kailash"), entry(KAILASH_INDIA_HUB,"kailash"), ...allKailashProducts.map(p=>entry(kailashPath(p),"kailash")),
    entry("/international", "international"), ...INTL.map(p => entry(`/international/${p.slug}`, "international")),
  ]
}
