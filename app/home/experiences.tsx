"use client"

import { wa } from "@/lib/whatsapp"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, X } from "lucide-react"
import { EXPERIENCES } from "@/lib/home-data"

const PLANNER: Record<string, string> = { "toy-train": "Toy Train", tea: "Tea gardens", "tiger-hill": "Himalayan sunrise" }
const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`

export default function Experiences() {
  const [open, setOpen] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const last = useRef<HTMLElement | null>(null)
  const cur = EXPERIENCES.find(e => e.id === open)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null) }
    document.addEventListener("keydown", key)
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", key); last.current?.focus() }
  }, [open])

  return <section className="exp" id="experiences">
    <div className="sec-head">
      <div className="label">Start in the hills</div>
      <h2>Darjeeling signature experiences</h2>
    </div>
    <div className="exp-row">
      {EXPERIENCES.map((e, i) => <motion.button key={e.id} type="button" className="ecard" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ delay: i * 0.08 }}
        onClick={ev => { last.current = ev.currentTarget; setOpen(e.id) }} aria-haspopup="dialog">
        <img src={img(e.photo, 900)} width={900} height={1125} alt={e.alt} loading="lazy"/>
        <div className="scrim"/>
        <span className="pbadge">{e.badge}</span>
        <div className="ebody"><span>{e.place}</span><h3>{e.title}</h3><i>Preview <ArrowUpRight size={15}/></i></div>
      </motion.button>)}
    </div>
    <AnimatePresence>{cur && <>
      <motion.div className="drawer-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}/>
      <motion.aside className="xdrawer" role="dialog" aria-modal="true" aria-label={cur.title} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: .4 }}>
        <button ref={closeRef} type="button" className="xclose" aria-label="Close preview" onClick={() => setOpen(null)}><X size={20}/></button>
        <img src={img(cur.photo, 900)} alt={cur.alt} width={900} height={600}/>
        <div className="xbody">
          <span className="label">{cur.place}</span>
          <h3>{cur.title}</h3>
          <p>{cur.info}</p>
          <dl>{cur.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <a className="pill" href={wa(`Hello Darjeeling Tours, I’d like to plan the ${cur.title} (${PLANNER[cur.id]}). Could you share timings and options?`)} target="_blank" rel="noopener noreferrer">Plan this on WhatsApp <ArrowUpRight size={17}/></a>
          <small>Nothing is booked online. Confirm timings with us before you travel.</small>
        </div>
      </motion.aside></>}</AnimatePresence>
  </section>
}
