import type { Metadata } from "next"
import type { Dest } from "./types"
import { SITE_URL } from "./site"
import { CLUSTERS, type Guide } from "./guides-data"
import type { Holiday } from "./holidays-data"

export const sections = {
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
    title: "About Darjeeling Tours | Northeast India Travel Partners",
    description: "Meet the Darjeeling Tours team and find contacts for custom holidays, hotel contracting, transfers and local support for travel agencies in Northeast India.",
    heading: "About our team", label: "Travel planning & agency partnerships",
    tags: ["Darjeeling Tours", "Travel partnerships", "Ground handling"],
  },
  holidays: {
    title: "Holiday Packages from Indian Cities | Darjeeling Tours",
    description: "Sample Darjeeling, Sikkim and Northeast India trips by departure city, from Delhi and Mumbai to Kolkata and Guwahati. Pick a route and ask for a written quote.",
    heading: "Holidays from your city", label: "Darjeeling, Sikkim & Northeast India",
    tags: ["Darjeeling tour packages", "Northeast India packages", "Holidays from Indian cities"],
  },
  contact: {
    title: "Plan a Northeast India Trip | Darjeeling Tours",
    description: "Choose a destination, dates and group size to prepare a tour enquiry. Copy your request to ask a travel planner for a custom itinerary and quote.",
    heading: "Plan your trip", label: "Itineraries & tour enquiries",
    tags: ["Trip planner", "Tour enquiry", "Northeast India itinerary"],
  },
}

function metadata(path: string, key: string, title: string, description: string, tags: string[], alt: string, article = false): Metadata {
  const url = SITE_URL + path
  const image = { url: SITE_URL + "/share/" + key + ".png", width: 1200, height: 630, alt, type: "image/png" }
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

export function sectionMetadata(key: keyof typeof sections) {
  const s = sections[key]
  return metadata(key === "home" ? "/" : "/" + key, key, s.title, s.description, s.tags, s.heading + " — " + s.label)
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

export const holidayShareKey = (h: Holiday) => "h-" + h.slug

export function holidayMetadata(h: Holiday) {
  const branded = h.title + " | Darjeeling Tours"
  const route = h.route.replace(/ → /g, " to ")
  const options = [
    `${h.duration} ${h.theme.toLowerCase()} idea from ${h.city}. Sample route ${route}. ${h.hook}. Tailor-made, with a written quote.`,
    `${h.duration} ${h.theme.toLowerCase()} idea from ${h.city}. ${h.hook}. Tailor-made, with a written quote.`,
    `${h.duration} trip idea from ${h.city}. ${h.hook}. Ask for a written quote.`,
  ]
  return metadata("/holidays/" + h.slug, holidayShareKey(h), branded.length <= 65 ? branded : h.title,
    options.find(o => o.length <= 160) ?? clip(options[2], 160), [...h.keywords, h.title], h.title + " — " + h.duration, true)
}
