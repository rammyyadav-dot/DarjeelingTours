"use client"

import { wa } from "@/lib/whatsapp"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Clock, Plane, Wallet, Route } from "lucide-react"
import { REGIONS, circuit, money } from "@/lib/home-data"
import { useStore } from "./store"
import { useState } from "react"

function Out({ icon: Icon, label, value, sub }: { icon: typeof Clock; label: string; value: string; sub?: string }) {
  return <div className="co"><Icon size={20} aria-hidden/><span>{label}</span>
    <AnimatePresence mode="wait"><motion.b key={value} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>{value}</motion.b></AnimatePresence>
    {sub && <small>{sub}</small>}</div>
}

export default function Circuit() {
  const { circuit: sel, toggleCircuit, currency } = useStore()
  const [warn, setWarn] = useState("")
  const c = circuit(sel)
  const names = sel.map(s => REGIONS.find(r => r.state === s)!.short)

  return <section className="circ" id="circuit">
    <div className="sec-head">
      <div className="label">Build your own circuit</div>
      <h2>Combine up to three regions</h2>
      <p>Tap regions in the order you would like to travel. We estimate time, airports and a starting range, then refine it with you.</p>
    </div>
    <div className="circ-card">
      <div className="circ-pick">
        <div className="pills wrap" role="group" aria-label="Regions in your circuit">
          {REGIONS.map(r => { const i = sel.indexOf(r.state); const on = i >= 0
            return <button key={r.state} type="button" className={"fpill" + (on ? " on" : "")} aria-pressed={on}
              onClick={() => setWarn(toggleCircuit(r.state) ? "" : "A circuit holds up to 3 regions. Remove one to swap.")}>
              {on && <motion.i layoutId={"c-" + r.state} className="fpill-bg" initial={false}/>}<span>{on && <em>{i + 1}</em>}{r.short}</span></button> })}
        </div>
        <p className="warn" role="status">{warn || c.note}</p>
      </div>
      <div className="circ-out">
        <Out icon={Clock} label="Suggested duration" value={sel.length ? `${c.days} days` : "—"} sub={c.transit ? `Includes ${c.transit} transfer ${c.transit > 1 ? "days" : "day"}` : undefined}/>
        <Out icon={Plane} label="Ideal airport route" value={sel.length ? c.airports.join(" → ") : "—"} sub="Main gateway for each region"/>
        <Out icon={Wallet} label="Starting price range" value={sel.length ? `${money(c.low, currency)} – ${money(c.high, currency)}` : "—"} sub="Per person, indicative"/>
        <a className={"pill" + (sel.length ? "" : " off")} aria-disabled={!sel.length} href={sel.length ? wa(`Hello Darjeeling Tours, I’d like a custom quote for this circuit: ${names.join(" → ")} (about ${c.days} days). Could you suggest an itinerary?`) : "#circuit"} {...(sel.length ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Route size={17}/>Get Custom Quote <ArrowUpRight size={16}/></a>
      </div>
    </div>
  </section>
}
