import { POKHARA_PLANS, POKHARA_ROWS } from "./pokhara-data"
import { POKHARA_ROUTES } from "./pokhara-routes"

export const POKHARA_HUB = "/pokhara-tour-packages"

export const POKHARA_KINDS = [
  ["package", "Tour packages", "pokhara"], ["transport", "Getting there and around", "fishtail"],
  ["guide", "Travel guides", "pokhara"], ["activity", "Activities", "annapurna"],
  ["stay", "Places to stay", "fishtail"], ["cost", "Prices and budgets", "pokhara"],
  ["service", "Guides and vehicles", "annapurna"], ["operator", "Operator booking notes", "pokhara"],
] as const
export type PokharaKind = typeof POKHARA_KINDS[number][0]
export type PokharaPage = {
  keyword: string; slug: string; kind: PokharaKind; title: string; tagline: string; hook: string
  intro: string; tips: string[]; plan: string[]; image: "pokhara" | "fishtail" | "annapurna" | "mustang" | "chitwan" | "lumbini"
}

// Same search intent in different words: the page stays, its canonical points at the primary one.
const SAME_AS: Record<string, string> = {
  "trip-pokhara": "pokhara-trip",
  "nepal-pokhara-tour": "kathmandu-to-pokhara-tour-package",
  "kathmandu-pokhara-chitwan-tour": "kathmandu-pokhara-and-chitwan-tour",
  "pokhara-to-muktinath-tour-daily": "pokhara-to-muktinath-tour-package",
  "pokhara-to-muktinath-package": "muktinath-tour-from-pokhara",
  "pokhara-jagadamba-travel": "jagadamba-travels-pokhara",
}

const routes = new Map(POKHARA_ROUTES.split("\n").map(row => {
  const [old, slug, title, hook, intro, plan] = row.split("|")
  return [old, { slug, title, hook, intro, plan }]
}))
export const POKHARA_PILLAR = "kathmandu-to-pokhara-tour-package"

const imageFor = (slug: string, kind: PokharaKind): PokharaPage["image"] =>
  /mustang|muktinath|jomsom/.test(slug) ? "mustang" : /chitwan/.test(slug) ? "chitwan" : /lumbini/.test(slug) ? "lumbini"
    : POKHARA_KINDS.find(k => k[0] === kind)![2]

export const pokharaPages: PokharaPage[] = POKHARA_ROWS.split("\n").map(row => {
  const [keyword, kind, title, tagline, intro, tips, plan] = row.split("|")
  const oldSlug = keyword.replace(/[^a-z0-9]+/g, "-")
  const route = routes.get(oldSlug)
  const slug = route?.slug ?? oldSlug
  const planKey = route?.plan || plan
  const steps = planKey ? POKHARA_PLANS[planKey]?.split("^") : []
  if (!steps) throw new Error("Unknown Pokhara itinerary: " + planKey)
  const hook = route?.hook ?? tagline
  return {
    keyword, slug, kind: kind as PokharaKind, title: route?.title ?? title, hook, tagline: hook.replace(/\*\*/g, ""),
    intro: route?.intro || intro, tips: tips.split("^"), plan: steps, image: imageFor(slug, kind as PokharaKind),
  }
})

export const pokharaBySlug = (slug: string) => pokharaPages.find(p => p.slug === slug)
export const pokharaPath = (p: PokharaPage) => POKHARA_HUB + "/" + p.slug
export const pokharaPrimary = (p: PokharaPage) => pokharaBySlug(SAME_AS[p.slug] ?? p.slug)!
export const pokharaIndexed = pokharaPages.filter(p => !SAME_AS[p.slug])
export const pokharaShareKey = (p: PokharaPage) => "pokhara-" + p.slug
export const pokharaKind = (p: PokharaPage) => POKHARA_KINDS.find(k => k[0] === p.kind)![1]
export const pokharaDescription = (p: PokharaPage) => {
  const text = p.tagline + " " + p.intro
  return text.length <= 158 ? text : text.slice(0, 158).replace(/\s+\S*$/, "").replace(/[;,:.\s]+$/, "") + "."
}
export const relatedPokhara = (p: PokharaPage) => {
  const pool = pokharaIndexed.filter(x => x.kind === p.kind && x.slug !== p.slug)
  const start = pokharaPages.indexOf(p) % Math.max(pool.length, 1)
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, 6)
}
export function pokharaFaqs(p: PokharaPage): [string, string][] {
  return [
    ["How much will it cost?", "Price on request. Share your dates, group size and preferred stay, and review the itemised quotation before accepting. No fixed fare or confirmed departure is advertised on this page."],
    ["Do Indian citizens need a visa for Nepal?", "No. For air travel between India and Nepal, carry a valid Indian passport or original voter ID issued by the Election Commission. Aadhaar and PAN are not accepted. Other nationalities should check current Nepal immigration rules."],
    p.kind === "operator"
      ? ["Is this the operator's official website?", "No. Darjeeling Tours is an independent tour operator. Confirm the business's services, fares and contact details with them directly."]
      : ["When is a good time to go?", "October to April is generally comfortable, with the clearest mountain views often in autumn. Monsoon months bring rain, cloud and slower roads. Weather and access are never guaranteed."],
  ]
}
