"use client"

import { useEffect, useState } from "react"

type Trip = { city:string; name:string; days:number; path:string; image:string; highlight:string }

export default function Catalog({ trips }: { trips: Trip[] }) {
  const [city, setCity] = useState("")
  const [route, setRoute] = useState("")
  const [length, setLength] = useState("")
  const cities = [...new Set(trips.map(t => t.city))].sort()
  const routes = [...new Set(trips.map(t => t.name))].sort()
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const get = (key: string, allowed: string[]) => {
      const value = params.get(key) || ""
      return allowed.includes(value) ? value : ""
    }
    setCity(get("city", cities))
    setRoute(get("route", routes))
    setLength(get("days", ["short", "long"]))
  }, [trips])

  function update(nextCity: string, nextRoute: string, nextLength: string) {
    setCity(nextCity)
    setRoute(nextRoute)
    setLength(nextLength)
    const url = new URL(location.href)
    url.hash = ""
    for (const [key, value] of [["city", nextCity], ["route", nextRoute], ["days", nextLength]]) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    history.replaceState(history.state, "", url)
  }
  const matches = trips.filter(t => (!city || t.city === city) && (!route || t.name === route)
    && (!length || (length === "short" ? t.days <= 5 : t.days > 5)))
  function reset() { update("", "", "") }
  return <div className="gindex catalog">
    <div className="tripfilters">
      <label>Leaving from<select value={city} onChange={e => update(e.target.value, route, length)}>
        <option value="">All cities</option>{cities.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Destination<select value={route} onChange={e => update(city, e.target.value, length)}>
        <option value="">All routes</option>{routes.map(r => <option key={r}>{r}</option>)}</select></label>
      <label>Duration<select value={length} onChange={e => update(city, route, e.target.value)}>
        <option value="">Any length</option><option value="short">Up to 5 days</option><option value="long">6 days or more</option></select></label>
      <button type="button" onClick={reset}>Clear filters</button>
    </div>
    <p role="status">{matches.length ? matches.length + (matches.length === 1 ? " itinerary" : " itineraries") : "No matching trips. Try another duration or clear your filters."}</p>
    {cities.map(c => {
      const group = matches.filter(t => t.city === c)
      return group.length ? <section id={c} key={c}>
        <h2>Holidays from {c}</h2>
        <ul className="tripgrid">{group.map(t => <li key={t.path}><a href={t.path}>
          <img loading="lazy" alt="" width="640" height="340" src={t.image} onError={e => {
            const img = e.currentTarget
            if (img.dataset.fallback) return
            img.dataset.fallback = "true"
            img.src = "/share/trip-" + t.path.split("/").pop() + ".png"
          }}/>
          <span>{t.days-1} nights · {t.days} days</span><strong>{t.name} ↗</strong><p>{t.highlight}</p>
        </a></li>)}</ul>
      </section> : null
    })}
  </div>
}
