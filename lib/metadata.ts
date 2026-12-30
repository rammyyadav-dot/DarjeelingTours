import type { Metadata } from "next"
import type { Dest } from "./types"
import { SITE_URL } from "./site"
import { CLUSTERS, type Guide } from "./guides-data"
import { INTENT_PAGES } from "./intent-pages"
import type { IntlPage } from "./international-data"
import type { TmPage } from "./tawang-data"
import type { AkPage } from "./assam-data"
import type { SkPage } from "./sikkim-data"
import { thingsTitle } from "./things"

const intentSections = Object.fromEntries(INTENT_PAGES.map(p => [p.slug, { title: p.title, description: p.description, heading: p.h1, label: p.label, tags: p.tags }]))

export const sections = {
  dmc: {
    title: "Northeast India DMC | B2B Ground Handling",
    description: "Plan transfers, hotel contracts, group travel and local operations across Northeast India and North Bengal. Request an itemised travel agent quote.",
    heading: "Northeast India DMC", label: "B2B ground handling",
    tags: ["Northeast India DMC", "B2B ground handling", "Travel agents"],
  },
  ...intentSections,
  "south-holiday-collection": {
    title: "100 Northeast Holiday Packages from South India",
    description: "Explore 100 Darjeeling, Assam, Meghalaya, Tripura and Northeast holidays from Chennai, Bengaluru, Hyderabad and 17 other South Indian cities.",
    heading: "Holidays from South India", label: "100 trips from 20 cities",
    tags: ["Darjeeling tour packages from Chennai", "Northeast tour packages from Bengaluru", "Tripura holidays from South India", "Assam Meghalaya holidays"],
  },
  "holiday-collection": {
    title: "100 Darjeeling & Northeast India Holiday Packages",
    description: "Compare 100 tailor-made Darjeeling, Sikkim, Assam, Meghalaya and Tawang holiday itineraries from 100 Indian cities. Request a personalised quote.",
    heading: "Darjeeling & Northeast holidays", label: "100 tailor-made trips",
    tags: ["Darjeeling holiday packages", "Northeast India tour packages", "Meghalaya tours", "Assam tours", "Tawang tours"],
  },
  holidays: {
    title: "Northeast India Tour Packages by Departure City",
    description: "Compare Darjeeling, Sikkim and Northeast India holidays from Indian cities. Find a route by departure point, trip length and activities, then ask for a quote.",
    heading: "Holiday packages", label: "Trips from Indian cities",
    tags: ["Northeast India holidays", "Tour packages from India"],
  },
  home: {
    title: "Darjeeling Tours | Tailor-Made Northeast India Trips Since 1988",
    description: "Plan a custom trip from Darjeeling’s tea gardens to Sikkim’s high lakes and Meghalaya’s living root bridges. Explore routes and request a personal itinerary.",
    heading: "Northeast India", label: "Tailor-made trips since 1988",
    tags: ["Darjeeling tours", "Northeast India holidays", "Custom itineraries"],
  },
  destinations: {
    title: "Places to Visit in Northeast India & North Bengal",
    description: "Compare places to visit by state, interest and trip length. Find the best months, local sights and transport options for each stop on your route.",
    heading: "Where to go", label: "Northeast India & North Bengal",
    tags: ["Northeast India destinations", "North Bengal travel", "Travel guides"],
  },
  guides: {
    title: "Travel Guides: Darjeeling, Sikkim & Northeast India",
    description: "Practical guides to Darjeeling, Sikkim and the Seven Sisters: when to go, how to reach, which permits you need and how we would plan the trip.",
    heading: "Travel guides", label: "Darjeeling, Sikkim & Northeast India",
    tags: ["Darjeeling travel guide", "Sikkim travel guide", "Northeast India guides"],
  },
  about: {
    title: "About Darjeeling Tours | Northeast India DMC Since 1988",
    description: "Meet Darjeeling Tours—Northeast India's tailor-made DMC since 1988. Led by Founder & CEO Ram Kumar, crafting bespoke Darjeeling, Sikkim & Northeast itineraries.",
    heading: "About Darjeeling Tours", label: "Northeast India DMC since 1988",
    tags: ["Darjeeling Tours", "Travel partnerships", "Ground handling"],
  },
  "darjeeling-sikkim-tour-packages": {
    title: "Darjeeling & Sikkim Tour Packages | 200 Holidays",
    description: "Explore 200 Darjeeling and Sikkim holidays with day-by-day itineraries, tea and heritage experiences, city departures, permits and private written quotes.",
    heading: "Darjeeling & Sikkim tour packages", label: "200 tailor-made Eastern Himalayan holidays",
    tags: ["Darjeeling Sikkim tour packages", "Darjeeling Gangtok tour package", "Sikkim tour package", "North Sikkim tour package"],
  },
  "hill-from-india": {title:"Darjeeling & Sikkim Holidays from India | 100 Trips", description:"Compare 100 tailor-made Darjeeling and Sikkim holidays from 20 Indian cities. Day-by-day programmes, transport guidance and INR quotes.", heading:"Darjeeling & Sikkim holidays from India", label:"100 tailored India departure programmes", tags:["Darjeeling holiday from India","Sikkim tour packages from Surat","Darjeeling and Sikkim from Mumbai"]},
  "darjeeling-trip-ideas": {
    title: "Darjeeling Trip Ideas: 65 Guides by Length, City & Season",
    description: "Plan Darjeeling by trip length, traveller, route, departure city and season. 65 short guides with sample plans, what to check and a written quote.",
    heading: "Darjeeling trip ideas", label: "65 guides by length, city & season",
    tags: ["Darjeeling trip ideas", "Darjeeling tour packages", "Darjeeling itinerary", "Darjeeling from my city"],
  },
  "northeast-india-tour-packages": {
    title: "Northeast India Tour Packages: Themes, Seasons & FAQs",
    description: "Plan Northeast India by theme: offbeat, wildlife, luxury, family or honeymoon. See the best months, gateway airports, permits and answers to common questions.",
    heading: "Northeast India tour packages", label: "Themes, seasons & questions",
    tags: ["Northeast India tour packages", "Offbeat Northeast India", "Northeast India honeymoon"],
  },
  "places-to-visit-in-north-east-india": {
    title: "Places to Visit in North East India: 50 Top Picks",
    description: "Fifty places to visit in North East India, by state, interest and month: hills, waterfalls, wildlife, monasteries and festivals, with the best time for each.",
    heading: "Places to visit in North East India", label: "50 places by state, interest and month",
    tags: ["Places to visit in North East India", "Northeast India tourist places", "Best time to visit Northeast India"],
  },
  "north-sikkim-gangtok-tours": {
    title: "North Sikkim and Gangtok Tours: 100 Trip Ideas | Darjeeling Tours",
    description: "Sample Gangtok, Lachung, Yumthang and North Sikkim trips from Indian cities and abroad, with permit guidance and a written quote on WhatsApp.",
    heading: "North Sikkim & Gangtok tours", label: "Gangtok, Lachung, Yumthang & Lachen",
    tags: ["North Sikkim tour packages", "Gangtok tour packages", "Yumthang Valley tour"],
  },
  "assam-kaziranga-tours": {
    title: "Assam and Kaziranga Tours: 100 Trip Ideas | Darjeeling Tours",
    description: "Sample Kaziranga safari, Majuli, Manas and Assam tea trips from Indian cities and abroad, with permit guidance and a written quote on WhatsApp.",
    heading: "Assam & Kaziranga tours", label: "Kaziranga, Majuli, Manas & Assam tea",
    tags: ["Kaziranga tour packages", "Assam tour packages", "Majuli island tour"],
  },
  "tawang-meghalaya-tours": {
    title: "Tawang and Meghalaya Tours: 100 Trip Ideas | Darjeeling Tours",
    description: "Sample Tawang, Laitlum Canyon and Cherrapunji (Sohra) trips from Indian cities and abroad, with permit guidance and a written quote on WhatsApp.",
    heading: "Tawang & Meghalaya tours", label: "Tawang, Laitlum Canyon & Sohra",
    tags: ["Tawang tour packages", "Laitlum Canyon tour", "Cherrapunji Sohra tour"],
  },
  "nepal-tour-packages": {
    title: "200 Nepal Tour Packages & Holidays | Darjeeling Tours",
    description: "Explore 200 Nepal holidays, including 100 India departures. Compare Kathmandu, Pokhara, Everest, Chitwan, Lumbini and luxury trips. Request a quote.",
    heading: "Nepal Tour Packages", label: "200 tailor-made Himalayan holidays",
    tags: ["Nepal tour packages", "Nepal holidays", "Everest Base Camp trek", "Kathmandu Pokhara tours", "Chitwan safari", "Lumbini pilgrimage"],
  },
  "pokhara-tour-packages": {
    title: "Pokhara Tour Packages & Travel Guides | Darjeeling Tours",
    description: "Pokhara tour packages, Kathmandu and Mustang routes, travel guides and budgets. Choose a trip and request a written quote for your dates.",
    heading: "Pokhara Tour Packages", label: "Lake holidays and Himalayan routes",
    tags: ["Pokhara tour package", "Pokhara holiday package", "Pokhara trip", "Kathmandu Pokhara tour", "Muktinath from Pokhara"],
  },
  "nepal-from-india": {
    title: "100 Nepal Tour Packages from India | Darjeeling Tours",
    description: "Compare 100 Nepal tour packages from 20 Indian cities: Surat, Mumbai, Ahmedabad, Delhi and more. Tailored itineraries, entry guidance and INR quotes.",
    heading: "Nepal Tour Packages from India", label: "100 holidays · 20 departure cities",
    tags: ["Nepal tour packages from India","Nepal tour package from Surat","Nepal tours from Mumbai","Nepal Muktinath yatra","Nepal family holiday"],
  },
  "bhutan-tour-packages": {
    title: "200 Bhutan Tour Packages & Holidays | Darjeeling Tours",
    description: "Compare 200 Bhutan holidays, including 100 India departures. Explore Paro, Thimphu, Punakha, Tiger’s Nest, festivals and treks. Request a quote.",
    heading: "Bhutan Tour Packages", label: "200 tailor-made Bhutan holidays",
    tags: ["Bhutan Tour Packages", "Thimphu, Punakha and Paro", "Himalayan journeys"],
  },
  "bhutan-from-india": {
    title: "100 Bhutan Tour Packages from India | Darjeeling Tours",
    description: "Compare 100 Bhutan holidays from 20 Indian cities, including Surat, Delhi, Mumbai, Kolkata and Bengaluru. Day-by-day itineraries, SDF and INR quotes.",
    heading: "Bhutan Tour Packages from India", label: "100 holidays · 20 departure cities",
    tags: ["Bhutan tour package from India", "Bhutan tour package from Surat", "Bhutan package cost", "Bhutan tour package from Kolkata", "Bhutan from Siliguri"],
  },
  "kailash-mansarovar-yatra": {
    title: "Kailash Mansarovar Yatra: 200 Plans | Darjeeling Tours",
    description: "Explore 200 Kailash Mansarovar pilgrimage planning concepts, Indian departures, aerial darshan, permits, route status and official MEA guidance.",
    heading: "Kailash Mansarovar Yatra", label: "200 global and Indian pilgrimage plans",
    tags: ["Kailash Mansarovar Yatra","Kailash Yatra 2027","Kailash Yatra route","Kailash aerial darshan","Kailash registration and cost"],
  },
  "kailash-from-india": {
    title: "100 Kailash Yatra Plans from India | Darjeeling Tours",
    description: "Compare 100 Kailash Mansarovar Yatra plans from 20 Indian cities. Route status, aerial darshan, entry permits, MEA support and INR enquiries.",
    heading: "Kailash Mansarovar Yatra from India", label: "100 plans · 20 departure cities",
    tags: ["Kailash Mansarovar Yatra from India","Kailash Yatra from Surat","Kailash Yatra from Lucknow","Kailash aerial darshan","Kailash Mansarovar Yatra cost"],
  },
  international: {
    title: "Holidays for International Travellers | Darjeeling Tours",
    description: "Darjeeling, Sikkim and Northeast India trips planned for travellers from abroad: sample routes by home city, visa and permit guidance and a written quote.",
    heading: "For international travellers", label: "Darjeeling, Sikkim & Northeast India",
    tags: ["Darjeeling tours for foreigners", "Sikkim tour from abroad", "India visa and permits"],
  },
  contact: {
    title: "Plan a Northeast India Trip | Darjeeling Tours",
    description: "Message a travel planner on WhatsApp with your dates, group size and destinations. We reply with a custom itinerary and written quote within one working day.",
    heading: "Plan your trip", label: "Chat with a travel planner",
    tags: ["Trip planner", "Tour enquiry", "Northeast India itinerary"],
  },
}

const FILLER_TAGS = ["Darjeeling Tours", "Northeast India tour packages", "Custom itinerary", "Written quote on WhatsApp", "Private transfers"]

function enrich(description: string, tags: string[]) {
  const suffix = " Written quote from Darjeeling Tours."
  const desc = description.length < 120 && description.length + suffix.length <= 160 ? description + suffix : description
  const seen = new Set<string>()
  const out: string[] = []
  for (const t of [...tags, ...FILLER_TAGS]) {
    const k = t.toLowerCase()
    if (!seen.has(k) && out.length < (tags.length >= 5 ? tags.length : 6)) { seen.add(k); out.push(t) }
  }
  return { desc, tags: out }
}

export function metadata(path: string, key: string, title: string, rawDescription: string, rawTags: string[], alt: string, article = false): Metadata {
  const { desc: description, tags } = enrich(rawDescription, rawTags)
  const url = SITE_URL + path
  const image = { url: SITE_URL + "/share/" + key + ".jpg", width: 1200, height: 630, alt, type: "image/jpeg" }
  const details = { title, description, images: [image] }
  return {
    title, description, keywords: tags, category: "Travel", publisher: "Darjeeling Tours",
    alternates: { canonical: url },
    openGraph: {
      ...details, url, siteName: "Darjeeling Tours", locale: "en_IN",
      ...(article ? { type: "article", section: "Travel guides", tags } : { type: "website" }),
    },
    twitter: { ...details, card: "summary_large_image" },
    robots: { index: true, follow: true, "max-image-preview": "large" },
  }
}

export function sectionMetadata(key: string) {
  const s = (sections as Record<string, (typeof sections)["home"]>)[key]
  return metadata(key === "home" ? "/" : key === "holiday-collection" ? "/packages" : key === "south-holiday-collection" ? "/packages/south-india" : "/" + key, key, s.title, s.description, s.tags, s.heading + " — " + s.label)
}

export function guideMetadata(d: Dest) {
  const place = d.name + ", " + d.state
  const title = place + " Travel Guide | Best Time & Sights"
  const sights = d.attractions.slice(0, 2).map(([name]) => name)
  const duration = d.days === 1 ? "one day" : d.days + " days"
  const start = `Plan ${duration} in ${d.name}.`
  const options = [
    `${start} Highlights include ${sights.join(" and ")}. Visit in ${d.best.replace("; ", " or ")}. Find routes and places to stay.`,
    `${start} Highlights include ${sights.join(" and ")}. Find the best time to visit, places to stay and travel routes.`,
    `${start} Highlights include ${sights.join(" and ")}. Check the best months and how to get there.`,
    `${start} Explore local sights including ${sights[0]}. Compare travel routes, stays and the best months to go.`,
    `${start} Compare the best months to visit, local sights, places to stay and routes by air, rail and road.`,
  ]
  return metadata("/destinations/" + d.slug, d.slug,
    title.length <= 64 ? title : place + " Travel Guide",
    options.find(s => s.length <= 160) ?? options[options.length - 1], [d.name, d.state, ...d.interests, ...sights], place + " travel guide", true)
}

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s)

export const guideShareKey = (g: Guide) => "g-" + g.slug
export const guideShareLabel = (g: Guide) => CLUSTERS.find(c => c.id === g.cluster)!.name + "  /  Travel guide"

export function tripGuideMetadata(g: Guide) {
  const branded = g.title + " | Darjeeling Tours"
  return metadata("/guides/" + g.slug, guideShareKey(g), branded.length <= 65 ? branded : g.title, clip(g.hook, 160),
    [g.keyword, ...g.related], g.title + " — " + g.tagline, true)
}

export const intlShareKey = (p: IntlPage) => "i-" + p.slug

export function intlMetadata(p: IntlPage) {
  const options = p.local ? [
    `${p.name}: a ${p.duration.toLowerCase()} guided trip starting in ${p.origin}. Private vehicle, local guide and a written quote.`,
  ] : [
    `${p.name}: a sample ${p.duration} trip for travellers from ${p.origin}. Visa and permit guidance, private transfers and a written quote.`,
    `${p.name}: a sample ${p.duration} trip for travellers from ${p.origin}. Visa guidance, private transfers and a quote.`,
    `${p.name}: a ${p.duration} trip idea for travellers from ${p.origin}. Ask for a written quote.`,
  ]
  const description = options.find(o => o.length <= 160) ?? clip(options[options.length - 1], 160)
  const title = p.short + " | Darjeeling Tours"
  return metadata("/international/" + p.slug, intlShareKey(p), title.length <= 65 ? title : p.short, description,
    [p.theme, `${p.theme} from ${p.origin}`, "Darjeeling tours for international travellers"], p.name + " — " + p.duration, true)
}

export const tmShareKey = (p: TmPage) => "tm-" + p.slug

export function tmMetadata(p: TmPage) {
  const who = p.abroad ? `travellers from ${p.origin}` : `travellers from ${p.origin}`
  const options = [
    `${p.name}: a sample ${p.duration} trip for ${who}. Permit guidance, private transfers and a written quote.`,
    `${p.name}: a sample ${p.duration} trip for ${who}. Permit guidance and a written quote.`,
    `${p.name}: a ${p.duration} trip idea. Ask for a written quote.`,
  ]
  const description = options.find(o => o.length <= 160) ?? clip(options[options.length - 1], 160)
  const title = p.short + " | Darjeeling Tours"
  return metadata("/tawang-meghalaya-tours/" + p.slug, tmShareKey(p), title.length <= 65 ? title : p.short, description,
    [p.theme, `${p.theme} from ${p.origin}`, "Tawang tour packages", "Laitlum Canyon and Cherrapunji tours"], p.name + " — " + p.duration, true)
}

export const akShareKey = (p: AkPage) => "ak-" + p.slug

export function akMetadata(p: AkPage) {
  const options = [
    `${p.name}: a sample ${p.duration} trip for travellers from ${p.origin}. Permit guidance, private transfers and a written quote.`,
    `${p.name}: a sample ${p.duration} trip for travellers from ${p.origin}. Guidance and a written quote.`,
    `${p.name}: a ${p.duration} trip idea. Ask for a written quote.`,
  ]
  const description = options.find(o => o.length <= 160) ?? clip(options[options.length - 1], 160)
  const title = p.short + " | Darjeeling Tours"
  return metadata("/assam-kaziranga-tours/" + p.slug, akShareKey(p), title.length <= 65 ? title : p.short, description,
    [p.theme, `${p.theme} from ${p.origin}`, "Kaziranga tour packages", "Assam tour packages"], p.name + " — " + p.duration, true)
}

export const skShareKey = (p: SkPage) => "sk-" + p.slug

export function skMetadata(p: SkPage) {
  const options = [
    `${p.name}: a sample ${p.duration} trip for travellers from ${p.origin}. Permit guidance, private transfers and a written quote.`,
    `${p.name}: a sample ${p.duration} trip for travellers from ${p.origin}. Guidance and a written quote.`,
    `${p.name}: a ${p.duration} trip idea. Ask for a written quote.`,
  ]
  const description = options.find(o => o.length <= 160) ?? clip(options[options.length - 1], 160)
  const title = p.short + " | Darjeeling Tours"
  return metadata("/north-sikkim-gangtok-tours/" + p.slug, skShareKey(p), title.length <= 65 ? title : p.short, description,
    [p.theme, `${p.theme} from ${p.origin}`, "North Sikkim tour packages", "Gangtok tour packages"], p.name + " — " + p.duration, true)
}

export const thingsShareKey = (d: Dest) => "t-" + d.slug

export function thingsMetadata(d: Dest) {
  const top = d.attractions.slice(0, 2).map(a => a[0])
  const duration = d.days === 1 ? "one-day" : `${d.days}-day`
  const options = [
    `Things to do in ${d.name}: ${top.join(" and ")}. A ${duration} plan, best months and how to reach it.`,
    `Things to do in ${d.name}: ${top[0]} and more. A ${duration} plan, best months and how to get there.`,
    `Things to do in ${d.name}: a ${duration} plan, the best months and how to get there.`,
  ]
  return metadata("/things-to-do/" + d.slug, thingsShareKey(d), thingsTitle(d), options.find(o => o.length <= 160) ?? options[2],
    [`things to do in ${d.name}`, d.name, d.state, ...top], `Things to do in ${d.name}`, true)
}
