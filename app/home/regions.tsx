"use client"
import { srcSet, SIZES } from "@/lib/images"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Plus, Check, CalendarDays, Plane } from "lucide-react"
import { REGIONS, THEMES, regionPhoto, type Theme } from "@/lib/home-data"
import { useStore } from "./store"

export default function Regions() {
  const [theme, setTheme] = useState<Theme>("all")
  const [msg, setMsg] = useState("")
  const { circuit, toggleCircuit } = useStore()
  const list = REGIONS.filter(r => theme === "all" || r.themes.includes(theme))

  function add(state: (typeof REGIONS)[number]["state"], name: string) {
    const had = circuit.includes(state)
    const ok = toggleCircuit(state)
    setMsg(!ok ? "A circuit holds up to 3 regions. Remove one first." : had ? `${name} removed from your circuit.` : `${name} added to your circuit.`)
  }

  return <section className="hub" id="regions">
    <div className="sec-head">
      <div className="label">Browse by region</div>
      <h2>Your private pass to the Eastern Himalaya</h2>
    </div>
    <div className="pills" role="group" aria-label="Filter regions by theme">
      {THEMES.map(t => <button key={t.id} type="button" className={"fpill" + (theme === t.id ? " on" : "")} aria-pressed={theme === t.id} onClick={() => setTheme(t.id)}>
        {theme === t.id && <motion.i layoutId="hub-pill" className="fpill-bg" transition={{ type: "spring", stiffness: 420, damping: 38 }}/>}<span>{t.label}</span></button>)}
    </div>
    <p className="sr" role="status" aria-live="polite">{msg || `${list.length} regions shown`}</p>
    <motion.div className="hub-grid" layout>
      <AnimatePresence mode="popLayout">
        {list.map((r, i) => { const ph = regionPhoto(r, 800); const on = circuit.includes(r.state)
          return <motion.article key={r.state} layout className="rcard" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }}
            exit={{ opacity: 0, scale: .96 }} transition={{ delay: i * 0.06 }}>
            <img src={ph.src} srcSet={srcSet(ph.src)} sizes={SIZES.rail} alt={ph.alt} width={800} height={600} loading="lazy"/>
            <div className="scrim"/>
            <span className="season"><CalendarDays size={13}/>{r.season}</span>
            <div className="rbody">
              <h3>{r.name}</h3>
              <p>{r.vibe}</p>
              <small><Plane size={13}/>{r.codes}</small>
              <div className="ract">
                <a className="rbtn solid" href={`/destinations?state=${encodeURIComponent(r.state)}`}>View Trips <ArrowUpRight size={15}/></a>
                <button type="button" className={"rbtn" + (on ? " on" : "")} aria-pressed={on} onClick={() => add(r.state, r.short)}>{on ? <Check size={15}/> : <Plus size={15}/>}{on ? "In circuit" : "Add to Circuit"}</button>
              </div>
            </div>
          </motion.article> })}
      </AnimatePresence>
    </motion.div>
    <p className="hub-foot">Gateway airport codes are shown for each region. Best seasons are a guide; weather in the hills changes quickly.</p>
  </section>
}
