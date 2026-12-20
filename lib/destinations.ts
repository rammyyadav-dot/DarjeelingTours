import type { Dest, Interest, State } from "./types"
import { STATES } from "./types"
import { POOLS, photo } from "./images"
import { westBengal } from "./data/west-bengal"
import { sikkim } from "./data/sikkim"
import { meghalaya } from "./data/meghalaya"
import { assam } from "./data/assam"
import { arunachal } from "./data/arunachal"
import { nagaland } from "./data/nagaland"
import { manipur } from "./data/manipur"
import { mizoram } from "./data/mizoram"
import { tripura } from "./data/tripura"

export const DESTINATIONS: Dest[] = [
  ...westBengal, ...sikkim, ...meghalaya, ...assam, ...arunachal, ...nagaland, ...manipur, ...mizoram, ...tripura,
]

export const bySlug = (slug: string) => DESTINATIONS.find(d => d.slug === slug)
export const inState = (s: State) => DESTINATIONS.filter(d => d.state === s)
export const stateSlug = (s: State) => s.toLowerCase().replace(/\s+/g, "-")

export function pic(d: Dest, w: number) {
  const pool = POOLS[d.state]
  const item = pool[d.p % pool.length]
  return { src: photo(item.id, w), alt: item.alt }
}

export function related(d: Dest, n = 4): Dest[] {
  const score = (o: Dest) =>
    (o.state === d.state ? 3 : 0) + o.interests.filter(i => d.interests.includes(i as Interest)).length
  return DESTINATIONS.filter(o => o.slug !== d.slug)
    .map(o => ({ o, s: score(o) }))
    .sort((a, b) => b.s - a.s || a.o.name.localeCompare(b.o.name))
    .slice(0, n).map(x => x.o)
}

export { STATES }
