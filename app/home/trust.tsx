"use client"

import { useEffect, useRef, useState } from "react"
import { animate, useInView, useReducedMotion } from "framer-motion"
import { BadgeCheck, Car, Clock } from "lucide-react"

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [n, setN] = useState(to)
  useEffect(() => {
    if (!seen || reduce) return
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: v => setN(Math.round(v)) })
    return () => c.stop()
  }, [seen, reduce, to])
  return <span ref={ref}>{n.toLocaleString("en-US")}{suffix}</span>
}

const METRICS = [
  { to: 64, suffix: "+", label: "Destination guides with seasons, stays and routes" },
  { to: 9, suffix: "", label: "States & regions covered" },
  { to: 6, suffix: "", label: "Travel styles to choose from" },
]

export default function Trust() {
  return <section className="trust" aria-label="Why travel with us">
    <div className="trust-row">
      {METRICS.map(m => <div key={m.label} className="tm"><b><Count to={m.to} suffix={m.suffix}/></b><span>{m.label}</span></div>)}
      <div className="tm"><b>1 day</b><span>Itinerary quote turnaround</span></div>
    </div>
    <ul className="proof">
      <li><BadgeCheck size={16}/>Permit guidance included</li>
      <li><Car size={16}/>Private vehicles with local drivers</li>
      <li><Clock size={16}/>Written quote within one working day</li>
    </ul>
  </section>
}
