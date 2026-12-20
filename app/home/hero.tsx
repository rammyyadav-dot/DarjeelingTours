"use client"

import { useEffect, useId, useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { Search, ChevronDown, Minus, Plus, Check } from "lucide-react"
import { REGIONS, MONTHS, STYLES, LUXURY_GUIDE } from "@/lib/home-data"
import type { State } from "@/lib/types"
import { useStore, type Tab } from "./store"

const TABS: [Tab, string][] = [["packages", "Holiday Packages"], ["circuits", "Multi-State Circuits"], ["stays", "Luxury Stays"], ["experiences", "Experiences"]]

function Pop({ label, value, children, wide }: { label: string; value: string; children: React.ReactNode; wide?: boolean }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const id = useId()
  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("mousedown", away); document.addEventListener("keydown", key)
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", key) }
  }, [open])
  return <div className="sf" ref={box}>
    <button type="button" className="sf-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>
      <span>{label}</span><b>{value}</b><ChevronDown size={16} aria-hidden/></button>
    <AnimatePresence>{open && <motion.div id={id} className={"sf-pop" + (wide ? " wide" : "")} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: .2 }}>{children}</motion.div>}</AnimatePresence>
  </div>
}

function Stepper({ label, sub, value, min, max, onChange }: { label: string; sub: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return <div className="step"><div><b>{label}</b><small>{sub}</small></div>
    <div className="step-c"><button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus size={16}/></button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={16}/></button></div></div>
}

export default function Hero() {
  const { search, setSearch, apply, setCircuit } = useStore()
  const [tab, setTab] = useState<Tab>("packages")
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 60])

  const names = search.regions.map(s => REGIONS.find(r => r.state === s)!.short)
  const regionLabel = names.length === 0 ? "Anywhere in the region" : names.length <= 2 ? names.join(" + ") : `${names.length} regions`
  const travelLabel = `${search.adults} adult${search.adults > 1 ? "s" : ""}${search.kids ? `, ${search.kids} child${search.kids > 1 ? "ren" : ""}` : ""}`
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
  const toggleRegion = (s: State) => setSearch({ ...search, regions: search.regions.includes(s) ? search.regions.filter(x => x !== s) : [...search.regions, s] })

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (tab === "packages") { apply({ ...search }); setTimeout(() => go("packages"), 30) }
    else if (tab === "circuits") { if (search.regions.length) setCircuit(search.regions); setTimeout(() => go("circuit"), 30) }
    else if (tab === "stays") {
      const first = search.regions.find(s => LUXURY_GUIDE[s])
      location.assign(first ? `/guides/${LUXURY_GUIDE[first]}` : "/guides/luxury-hotels-in-darjeeling")
    } else go("experiences")
  }

  return <section className="h2" ref={ref}>
    <motion.img className="h2-img" style={{ y }} src="https://images.unsplash.com/photo-1615462067592-d7ae31015538?w=2000&q=70&auto=format&fit=crop"
      width={2000} height={1333} alt="Snow-covered ridges of Kanchenjunga under a clear blue sky" fetchPriority="high"/>
    <div className="h2-scrim"/>
    <div className="h2-copy">
      <div className="label rise" style={{ "--d": ".1s" } as React.CSSProperties}>Darjeeling · Sikkim · Seven Sisters</div>
      <h1 className="rise" style={{ "--d": ".2s" } as React.CSSProperties}>Discover Darjeeling<br/><em>&amp; Northeast India</em></h1>
      <p className="rise" style={{ "--d": ".35s" } as React.CSSProperties}>Private tea-estate bungalows, glacial lakes &amp; bespoke Himalayan journeys, curated end to end.</p>

      <form className="osb rise" style={{ "--d": ".5s" } as React.CSSProperties} onSubmit={submit} role="search" aria-label="Search trips">
        <div className="osb-tabs" role="tablist" aria-label="What are you looking for?">
          {TABS.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {l}{tab === k && <motion.i layoutId="osb-ink" className="osb-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }}/>}</button>)}
        </div>
        <div className="osb-row">
          <Pop label="Destinations" value={regionLabel} wide>
            <div className="chk-list" role="group" aria-label="Choose one or more regions">
              {REGIONS.map(r => { const on = search.regions.includes(r.state)
                return <button key={r.state} type="button" className={"chk" + (on ? " on" : "")} aria-pressed={on} onClick={() => toggleRegion(r.state)}>
                  <span className="box">{on && <Check size={13}/>}</span><span>{r.name}</span><small>{r.codes}</small></button> })}
            </div>
            {search.regions.length > 0 && <button type="button" className="mini-clear" onClick={() => setSearch({ ...search, regions: [] })}>Clear selection</button>}
          </Pop>
          <label className="sf sf-sel"><span>Travel month</span>
            <select value={search.month ?? ""} onChange={e => setSearch({ ...search, month: e.target.value ? +e.target.value : null })}>
              <option value="">Flexible</option>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></label>
          <Pop label="Travellers" value={travelLabel}>
            <Stepper label="Adults" sub="Age 12+" value={search.adults} min={1} max={12} onChange={n => setSearch({ ...search, adults: n })}/>
            <Stepper label="Children" sub="Under 12" value={search.kids} min={0} max={8} onChange={n => setSearch({ ...search, kids: n })}/>
          </Pop>
          <label className="sf sf-sel"><span>Style</span>
            <select value={search.style} onChange={e => setSearch({ ...search, style: e.target.value as typeof search.style })}>
              <option value="">Any style</option>{STYLES.map(s => <option key={s}>{s}</option>)}</select></label>
          <button className="pill osb-go" type="submit"><Search size={18}/>{tab === "packages" ? "Search Trips" : tab === "circuits" ? "Build Circuit" : tab === "stays" ? "Find Stays" : "See Experiences"}</button>
        </div>
      </form>
    </div>
  </section>
}
