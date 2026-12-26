// "Things to do" pages: 50 of the destination guides get a second page built around what to do there.
import { DESTINATIONS } from "./destinations"
import type { Dest } from "./types"
import { isRetired } from "./seo-policy"

const SKIP = new Set(["sepahijala", "dumboor-lake", "jampui-hills", "udaipur-tripura", "serchhip", "dampa", "hmuifang", "mokokchung", "wokha", "tamenglong", "ukhrul", "mao", "haflong", "sivasagar"])

export const THINGS: Dest[] = DESTINATIONS.filter(d => !SKIP.has(d.slug))
export const hasThings = (slug: string) => !isRetired("/things-to-do/" + slug) && THINGS.some(d => d.slug === slug)
export const thingsBySlug = (slug: string) => THINGS.find(d => d.slug === slug)

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
/** Months named in a "best" string such as "Mar–May and Oct–Nov". */
export function monthsOf(best: string): string[] {
  const out = new Set<string>()
  for (const [, a, b] of best.matchAll(/([A-Z][a-z]{2})\s*[–-]\s*([A-Z][a-z]{2})/g)) {
    let i = MONTHS.indexOf(a); const end = MONTHS.indexOf(b)
    if (i < 0 || end < 0) continue
    for (let n = 0; n < 12; n++) { out.add(MONTHS[i]); if (i === end) break; i = (i + 1) % 12 }
  }
  return [...out]
}
export { MONTHS }

/** Day-by-day grouping of a place's attractions. */
export function plan(d: Dest): string[] {
  const names = d.attractions.map(a => a[0])
  const n = Math.max(1, Math.min(d.days, names.length))
  const per = Math.ceil(names.length / n)
  return Array.from({ length: n }, (_, i) => names.slice(i * per, (i + 1) * per)).filter(c => c.length)
    .map((c, i, all) => `${all.length > 1 ? `Day ${i + 1}` : "Plan"}: ${c.join(", ")}.`)
}

export function thingsTitle(d: Dest) {
  for (const t of [`Things to Do in ${d.name}, ${d.state} | Darjeeling Tours`, `Things to Do in ${d.name} | Darjeeling Tours`, `Things to Do in ${d.name}`])
    if (t.length <= 65) return t
  return `Things to Do in ${d.name}`.slice(0, 65)
}
