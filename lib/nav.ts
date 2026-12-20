import type { Interest } from "./types"
import { INTERESTS, STATES, STATE_INFO } from "./types"
import { DESTINATIONS, inState } from "./destinations"
import { REGIONS } from "./home-data"

export const INTEREST_INFO: Record<Interest, string> = {
  "Mountains": "Passes, peaks and hill stations",
  "Wildlife": "Rhinos, tigers and rainforest birds",
  "Culture": "Tribal heritage, festivals and old capitals",
  "Adventure": "Treks, rafting and remote valleys",
  "Spiritual": "Monasteries, temples and Shakti Peeths",
  "Lakes & Falls": "Lakes, waterfalls and river islands",
}

export const TRIP_LENGTHS = [
  { key: "short", label: "Quick escape", sub: "1–2 days" },
  { key: "mid", label: "Long weekend", sub: "3 days" },
  { key: "long", label: "Full journey", sub: "4+ days" },
]

export const GATEWAYS = ["guwahati", "gangtok", "imphal", "dimapur", "agartala", "aizawl", "dibrugarh", "itanagar"]
export const POPULAR = ["darjeeling", "kaziranga", "cherrapunji", "tawang", "gangtok", "dzukou-valley", "loktak-lake", "unakoti"]

export const q = (k: string, v: string) => `/destinations?${k}=${encodeURIComponent(v)}`

export function navData() {
  const pick = (slugs: string[]) => slugs.map(s => DESTINATIONS.find(d => d.slug === s)!).map(d => ({ slug: d.slug, name: d.name }))
  return {
    states: STATES.map(s => ({
      name: s, count: inState(s).length, line: STATE_INFO[s].line,
      codes: REGIONS.find(r => r.state === s)!.codes, season: REGIONS.find(r => r.state === s)!.season,
      items: inState(s).slice(0, 4).map(d => ({ slug: d.slug, name: d.name })),
    })),
    interests: INTERESTS.map(i => ({ name: i, desc: INTEREST_INFO[i] })),
    lengths: TRIP_LENGTHS,
    popular: pick(POPULAR),
    gateways: pick(GATEWAYS),
    total: DESTINATIONS.length,
  }
}
export type NavData = ReturnType<typeof navData>
