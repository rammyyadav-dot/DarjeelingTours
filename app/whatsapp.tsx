"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { MessageCircle, X, ArrowUpRight } from "lucide-react"
import { bySlug } from "@/lib/destinations"

// WhatsApp number in international format, digits only (same number shown in the header and footer).
const NUMBER = "919172712982"
const link = (text: string) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`

const GENERAL = {
  title: "Where would you like to go?",
  main: "Hello Darjeeling Tours, I’d like help planning a trip to Northeast India. Could you suggest an itinerary?",
  topics: [
    ["Darjeeling & Sikkim", "Hello, I’m planning a trip to Darjeeling and Sikkim. Could you share suggested itineraries and the best time to travel?"],
    ["Meghalaya & Assam", "Hello, I’m planning a trip to Meghalaya and Assam. Could you suggest an itinerary including Shillong, Cherrapunji and Kaziranga?"],
    ["Arunachal & beyond", "Hello, I’m interested in Arunachal Pradesh, Nagaland, Manipur, Mizoram or Tripura. Could you advise on routes, permits and the best season?"],
    ["Group & custom trips", "Hello, we’re a group planning a custom Northeast India trip. Could you help with an itinerary, stays and transfers?"],
  ],
}

export default function WhatsApp() {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    const away = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener("keydown", key); document.addEventListener("mousedown", away)
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("mousedown", away) }
  }, [open])

  const slug = path.startsWith("/destinations/") ? path.split("/")[2] : ""
  const d = slug ? bySlug(slug) : undefined
  const c = d ? {
    title: `Planning ${d.name}?`,
    main: `Hello Darjeeling Tours, I’d like help planning a trip to ${d.name}, ${d.state}. Could you share an itinerary and costs?`,
    topics: [
      ["Plan this trip", `Hello, I’d like a suggested ${d.days}-day plan for ${d.name}, ${d.state}.`],
      ["Best time & permits", `Hello, what is the best time to visit ${d.name}, ${d.state}, and are any permits needed?`],
      ["Stays & transfers", `Hello, could you suggest stays and arrange transfers for ${d.name}, ${d.state}?`],
      ["Group or family", `Hello, we’re a group planning ${d.name}, ${d.state}. Could you help with a custom plan?`],
    ],
  } : GENERAL

  return <div className="wa" ref={box}>
    {open && <div className="wa-panel" role="dialog" aria-label="Chat with Darjeeling Tours on WhatsApp">
      <div className="wa-head">
        <span className="wa-av" aria-hidden>D</span>
        <div><strong>Darjeeling Tours</strong><span>Trip planning · replies on WhatsApp</span></div>
        <button className="wa-x" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18}/></button>
      </div>
      <div className="wa-body">
        <p className="wa-bubble">{c.title}<small>Pick a starting point and we’ll open WhatsApp with a message ready to send.</small></p>
        <div className="wa-kicker">Choose a starting point</div>
        <div className="wa-topics">
          {c.topics.map(([label, msg]) =>
            <a key={label} href={link(msg)} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={14} aria-hidden/></a>)}
        </div>
        <a className="wa-cta" href={link(c.main)} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/>Chat on WhatsApp</a>
        <p className="wa-note">Editable draft · you can change it before sending</p>
      </div>
    </div>}
    <button className="wa-fab" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}>
      {open ? <X size={22}/> : <MessageCircle size={24}/>}
    </button>
  </div>
}
