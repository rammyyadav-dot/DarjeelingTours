"use client"

import { HimalayanLinks, matchesJourney } from "@/app/himalaya"
import { useEffect, useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import Card, { type CardData } from "./card"

type Item = CardData
const DURATIONS = [
  { key: "short", label: "1–2 days", test: (d: number) => d <= 2 },
  { key: "mid", label: "3 days", test: (d: number) => d === 3 },
  { key: "long", label: "4+ days", test: (d: number) => d >= 4 },
]

export default function Explorer({ items, states, interests }: { items: Item[]; states: string[]; interests: string[] }) {
  const [q, setQ] = useState("")
  const [state, setState] = useState("")
  const [interest, setInterest] = useState("")
  const [dur, setDur] = useState("")

  useEffect(() => { if (location.hash === "#search") document.getElementById("dest-search")?.focus({ preventScroll: false }) }, [])
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    const s = p.get("state"), i = p.get("interest"), u = p.get("days"), t = p.get("q")
    if (s && states.includes(s)) setState(s)
    if (i && interests.includes(i)) setInterest(i)
    if (u && DURATIONS.some(d => d.key === u)) setDur(u)
    if (t) setQ(t)
  }, [states, interests])

  useEffect(() => {
    const p = new URLSearchParams()
    if (q.trim()) p.set("q", q.trim())
    if (state) p.set("state", state)
    if (interest) p.set("interest", interest)
    if (dur) p.set("days", dur)
    const qs = p.toString()
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname)
  }, [q, state, interest, dur])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    const test = DURATIONS.find(d => d.key === dur)?.test
    return items.filter(d =>
      (!state || d.state === state) &&
      (!interest || d.interests.includes(interest)) &&
      (!test || test(d.days)) &&
      (!term || `${d.name} ${d.state} ${d.tag} ${d.interests.join(" ")}`.toLowerCase().includes(term)))
  }, [items, q, state, interest, dur])

  const active = !!(q || state || interest || dur)
  const clear = () => { setQ(""); setState(""); setInterest(""); setDur("") }
  const chip = (on: boolean, label: string, set: () => void) =>
    <button type="button" key={label} className="fchip" aria-pressed={on} onClick={set}>{label}</button>

  return <div>
    <div className="filters" role="search">
      <label className="searchbox"><Search size={18}/><span className="sr">Search destinations</span>
        <input id="dest-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search places or interests"/></label>

      <fieldset><legend>State</legend><div className="chips">
        {chip(!state, "All", () => setState(""))}
        {states.map(s => chip(state === s, s, () => setState(state === s ? "" : s)))}
      </div></fieldset>

      <div className="frow">
        <fieldset><legend>Interest</legend><div className="chips">
          {chip(!interest, "Any", () => setInterest(""))}
          {interests.map(i => chip(interest === i, i, () => setInterest(interest === i ? "" : i)))}
        </div></fieldset>
        <fieldset><legend>Trip length</legend><div className="chips">
          {chip(!dur, "Any", () => setDur(""))}
          {DURATIONS.map(d => chip(dur === d.key, d.label, () => setDur(dur === d.key ? "" : d.key)))}
        </div></fieldset>
      </div>
    </div>

    <HimalayanLinks query={q}/>
    <div className="resultbar" aria-live="polite">
      <b>{results.length}</b> Indian {results.length === 1 ? "destination" : "destinations"}
      {active && <button type="button" className="clear" onClick={clear}><X size={14}/>Clear filters</button>}
    </div>

    {results.length
      ? <div className="dgrid">{results.map((d, i) => <Card key={d.slug} d={d} eager={i < 6}/>)}</div>
      : matchesJourney(q).length && q.trim() ? null : <div className="empty"><h3>No matches</h3><p>Try removing a filter, or search for a state such as Sikkim or Meghalaya.</p>
          <button type="button" className="pill" onClick={clear}>Clear filters</button></div>}
  </div>
}
