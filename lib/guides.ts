import { bySlug } from "./destinations"
import type { Dest } from "./types"
import { GUIDES, CLUSTERS, type Cluster, type Guide } from "./guides-data"

export { GUIDES, CLUSTERS }
export type { Guide }
export { guideBySlug, guidesIn } from "./guides-data"

// Words in a guide's keyword/title that point at one of our destination guides.
const ALIASES: [RegExp, string[]][] = [
  [/kurseong/, ["darjeeling", "mirik"]], [/darjeeling|sandakphu|singalila|tiger hill|toy train|tea/, ["darjeeling"]],
  [/kalimpong/, ["kalimpong"]], [/gangtok|tsomgo|nathula/, ["gangtok"]], [/pelling/, ["pelling"]],
  [/lachung|yumthang/, ["lachung-yumthang"]], [/lachen|gurudongmar/, ["lachen-gurudongmar"]], [/zuluk|silk route/, ["zuluk"]],
  [/ravangla/, ["ravangla"]], [/namchi/, ["namchi"]], [/sikkim/, ["gangtok", "pelling", "lachung-yumthang"]],
  [/shillong|umiam/, ["shillong"]], [/cherrapunji|sohra/, ["cherrapunji"]], [/dawki|umngot/, ["dawki"]], [/mawlynnong/, ["mawlynnong"]],
  [/root bridge/, ["nongriat"]], [/meghalaya/, ["shillong", "cherrapunji", "mawlynnong"]],
  [/kaziranga/, ["kaziranga"]], [/majuli/, ["majuli"]], [/manas/, ["manas"]], [/guwahati|kamakhya/, ["guwahati"]],
  [/assam/, ["kaziranga", "majuli", "guwahati"]],
  [/tawang|sela pass/, ["tawang"]], [/ziro/, ["ziro"]], [/dirang/, ["dirang"]], [/bomdila/, ["bomdila"]], [/mechuka/, ["mechuka"]],
  [/arunachal/, ["tawang", "ziro", "dirang"]],
  [/kohima|hornbill/, ["kohima"]], [/dzukou/, ["dzukou-valley"]], [/konyak/, ["mon"]], [/nagaland/, ["kohima", "dzukou-valley", "mon"]],
  [/imphal|loktak|manipur/, ["imphal", "loktak-lake"]], [/aizawl|mizoram/, ["aizawl", "reiek"]],
  [/agartala|tripura|unakoti|neer ?mahal/, ["agartala", "unakoti", "neermahal"]],
  [/northeast|seven sisters/, ["guwahati", "kaziranga", "shillong", "tawang"]],
]

const FALLBACK: Record<Cluster, string[]> = {
  dj: ["darjeeling", "kalimpong", "mirik", "dooars"], sk: ["gangtok", "pelling", "lachung-yumthang", "zuluk"],
  ne: ["kaziranga", "cherrapunji", "tawang", "gangtok"], mg: ["shillong", "cherrapunji", "mawlynnong", "dawki"],
  as: ["kaziranga", "majuli", "guwahati", "manas"], ar: ["tawang", "ziro", "dirang", "mechuka"],
  nm: ["kohima", "imphal", "aizawl", "agartala"], md: ["guwahati", "darjeeling", "mirik", "gangtok"],
  wl: ["darjeeling", "gangtok", "shillong", "tawang"], ad: ["darjeeling", "gangtok", "cherrapunji", "tawang"],
  ec: ["darjeeling", "kaziranga", "namdapha", "mawlynnong"], mi: ["darjeeling", "gangtok", "shillong", "guwahati"],
}

export function destsFor(g: Guide): Dest[] {
  const text = `${g.keyword} ${g.title}`.toLowerCase()
  const slugs: string[] = []
  for (const [re, list] of ALIASES) if (re.test(text)) for (const s of list) if (!slugs.includes(s)) slugs.push(s)
  for (const s of FALLBACK[g.cluster]) if (slugs.length < 3 && !slugs.includes(s)) slugs.push(s)
  return slugs.slice(0, 4).map(s => bySlug(s)).filter((d): d is Dest => !!d)
}

export const PLAN: Record<Cluster, { h: string; items: string[] }> = {
  dj: { h: "How we plan Darjeeling trips", items: ["Stays matched to your style, from tea-estate bungalows to heritage hotels.", "Private transfers from Bagdogra or New Jalpaiguri, with sensible driving days.", "Sunrise, toy train and tea-estate visits timed around weather and crowds.", "A written itinerary and quote you can compare before you commit."] },
  sk: { h: "How we plan Sikkim trips", items: ["Routes paced for altitude, with acclimatisation days where they matter.", "Permit guidance and the documents you will need, prepared before you travel.", "Private vehicles with drivers who know mountain roads and seasonal closures.", "Plan B options for landslides and weather, which are common in the hills."] },
  ne: { h: "How we plan multi-state trips", items: ["Realistic routes between Assam, Meghalaya and beyond, without long driving days.", "Flights, rail and road legs combined to save time.", "Seasons and festivals built into the plan.", "One quote covering transfers, stays and guides."] },
  mg: { h: "How we plan Meghalaya trips", items: ["Stays near the sights you care about, so you spend less time on the road.", "Guides for root-bridge treks and caves, which are best done with local knowledge.", "Monsoon-aware planning: waterfalls peak in the rains, views are clearest after.", "Day trips from Shillong or Cherrapunji, whichever suits your base."] },
  as: { h: "How we plan Assam trips", items: ["Safari zones and lodges chosen for the season you travel.", "Brahmaputra legs by road, ferry or cruise, depending on your time.", "Tea-estate and cultural visits slotted in around park timings.", "Guwahati arrival and departure handled smoothly."] },
  ar: { h: "How we plan Arunachal trips", items: ["Permit guidance for Indian and foreign visitors, prepared ahead of travel.", "Realistic road timings; Himalayan roads can close with snow or slides.", "Stays chosen for altitude and heating, especially in winter.", "Flexible buffers so a weather delay does not break your trip."] },
  nm: { h: "How we plan these trips", items: ["Itineraries built around festivals, seasons and local access rules.", "Village and homestay visits arranged respectfully through local hosts.", "Transfers from the nearest airport or railhead.", "Permit and entry requirements checked before you book."] },
  md: { h: "What we help with", items: ["Airport and station transfers, and accessible vehicles where needed.", "Nearby stays for patients and family, close to the hospital.", "Recovery time in the hills, planned around your doctor's advice.", "Local support so family members are not left to coordinate alone."] },
  wl: { h: "How we plan restorative trips", items: ["Quiet stays with space for rest, not a packed schedule.", "Practitioners, classes or monastery visits arranged where available.", "Meals and pacing suited to your needs.", "Easy transfers so you arrive relaxed."] },
  ad: { h: "How we plan adventure trips", items: ["Licensed operators and guides for treks, rafting, caving and flying.", "Season and altitude checked before you commit.", "Support vehicles and rest days built into longer routes.", "Honest guidance on fitness level and what to carry."] },
  ec: { h: "How we plan responsible trips", items: ["Small stays and community hosts, so spending stays local.", "Naturalist-led walks and drives with sensible group sizes.", "Seasons matched to wildlife, birds or bloom.", "Clear expectations: wildlife sightings are never guaranteed."] },
  mi: { h: "How we plan group and event travel", items: ["Venue and stay shortlists for your group size and budget.", "Group transfers, flights and ground fleet coordinated in one plan.", "Activities, meals and evening programmes arranged for your team or guests.", "A single point of contact before and during the trip."] },
}

export const NOTE: Partial<Record<Cluster, string>> = {
  md: "Darjeeling Tours is a travel planner, not a medical provider. We do not recommend treatment or hospitals. Choose your doctors and hospital directly, and confirm visa rules with official sources.",
  ad: "Adventure activities carry risk. Operators, season and your fitness decide what is suitable. Ask us before you book.",
}

export const CTA: Record<string, string> = { Transactional: "Get a tailored itinerary", Commercial: "Compare options and enquire", Informational: "Ask us about this trip" }
