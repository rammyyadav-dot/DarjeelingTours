"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"

type Trip = { name: string; origin: string; duration: string; slug: string; cluster: string }
type Group = { name: string; id: string }

export default function InternationalCatalog({ trips, groups }: { trips: Trip[]; groups: readonly Group[] }) {
  const origins = [...new Set(trips.map(t => t.origin))].sort()
  const [origin, setOrigin] = useState("")
  const [group, setGroup] = useState("")
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const start = params.get("from") || ""
    const theme = params.get("theme") || ""
    if (trips.some(t => t.origin === start)) setOrigin(start)
    if (groups.some(g => g.id === theme)) setGroup(theme)
  }, [trips, groups])

  function update(start: string, theme: string) {
    setOrigin(start)
    setGroup(theme)
    const url = new URL(location.href)
    url.hash = ""
    if (start) url.searchParams.set("from", start)
    else url.searchParams.delete("from")
    if (theme) url.searchParams.set("theme", theme)
    else url.searchParams.delete("theme")
    history.replaceState(history.state, "", url)
  }

  const matches = trips.filter(t => (!origin || t.origin === origin) && (!group || t.cluster === group))
  return <div className="gindex catalog">
    <div className="tripfilters international-filters">
      <label>Starting point<select value={origin} onChange={e => update(e.target.value, group)}>
        <option value="">All starting points</option>{origins.map(o => <option key={o}>{o}</option>)}
      </select></label>
      <label>Trip type<select value={group} onChange={e => update(origin, e.target.value)}>
        <option value="">All trip types</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
      </select></label>
      <button type="button" onClick={() => update("", "")}>Clear filters</button>
    </div>
    <p role="status">{matches.length ? matches.length + (matches.length === 1 ? " itinerary" : " itineraries") : "No matching trips. Try another starting point or clear the filters."}</p>
    {groups.map(g => {
      const items = matches.filter(t => t.cluster === g.id)
      return items.length ? <section key={g.id} id={g.id}>
        <h2>{g.name}</h2>
        <ul className="glinks wide world-trips">{items.map(t => <li key={t.slug}>
          <a href={"/international/" + t.slug}><small>{t.duration}<ArrowUpRight size={18} aria-hidden="true"/></small>{t.name}</a>
        </li>)}</ul>
      </section> : null
    })}
  </div>
}
