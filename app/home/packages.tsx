"use client"

import { wa } from "@/lib/whatsapp"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Heart, MapPin, X } from "lucide-react"
import { PACKAGES, PACKAGE_TABS, MONTHS, money, regionOf, type Pkg } from "@/lib/home-data"
import { POOLS, photo, srcSet, SIZES } from "@/lib/images"
import { useStore } from "./store"

const shot = (p: Pkg, i: number, w = 800) => { const [st, k] = p.imgs[i]; const pool = POOLS[st]; const it = pool[k % pool.length]; return { src: photo(it.id, w), alt: it.alt } }

function PkgCard({ p, i, month }: { p: Pkg; i: number; month: number | null }) {
  const { currency, wishlist, toggleWish } = useStore()
  const [idx, setIdx] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const wished = wishlist.includes(p.id)
  const inSeason = month && p.states.every(s => regionOf(s).months.includes(month))
  useEffect(() => () => { if (timer.current) clearInterval(timer.current) }, [])
  const start = () => { if (!timer.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) timer.current = setInterval(() => setIdx(n => (n + 1) % p.imgs.length), 1400) }
  const stop = () => { if (timer.current) { clearInterval(timer.current); timer.current = null } }
  const cur = shot(p, idx)

  return <motion.article layout className="pcard" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} exit={{ opacity: 0, scale: .96 }} transition={{ delay: (i % 4) * 0.06 }}
    onMouseEnter={start} onMouseLeave={() => { stop(); setIdx(0) }}>
    <div className="pshot">
      <AnimatePresence initial={false}><motion.img key={idx} src={cur.src} srcSet={srcSet(cur.src)} sizes={SIZES.rail} alt={idx === 0 ? cur.alt : ""} width={800} height={600} loading="lazy"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .5 }}/></AnimatePresence>
      <div className="scrim"/>
      <span className="pbadge">{p.badge}</span>
      <motion.button type="button" className={"heart" + (wished ? " on" : "")} aria-pressed={wished} aria-label={wished ? `Remove ${p.title} from wishlist` : `Save ${p.title} to wishlist`}
        onClick={() => toggleWish(p.id)} whileTap={{ scale: .8 }}>
        <motion.span key={String(wished)} initial={{ scale: wished ? .4 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 520, damping: 12 }}><Heart size={18} fill={wished ? "currentColor" : "none"}/></motion.span>
      </motion.button>
      <div className="dots" aria-label="Photos">{p.imgs.map((_, k) => <button key={k} type="button" className={k === idx ? "on" : ""} aria-label={`Photo ${k + 1}`} onClick={() => setIdx(k)}/>)}</div>
    </div>
    <div className="pbody">
      <div className="pmeta"><span>{p.days}D / {p.nights}N</span>{inSeason ? <span className="seas">In season in {MONTHS[(month as number) - 1]}</span> : null}</div>
      <h3>{p.title}</h3>
      <p className="route"><MapPin size={13}/>{p.route.join(" → ")}</p>
      <p className="blurb">{p.blurb}</p>
      <div className="pfoot">
        <div className="price"><small>From</small><b>{money(p.price, currency)}</b><small>/ person · indicative</small></div>
        <a className="itin" href={p.href}>View Itinerary <ArrowRight size={15}/></a>
      </div>
    </div>
  </motion.article>
}

export default function Packages() {
  const [tab, setTab] = useState<(typeof PACKAGE_TABS)[number]>("All")
  const { applied, apply } = useStore()
  const list = PACKAGES.filter(p =>
    (tab === "All" || (p.styles as string[]).includes(tab)) &&
    (!applied || ((!applied.regions.length || p.states.some(s => applied.regions.includes(s))) && (!applied.style || (p.styles as string[]).includes(applied.style)))))
  const parts = applied ? [applied.regions.map(s => regionOf(s).short).join(" + "), applied.month ? MONTHS[applied.month - 1] : "", applied.style].filter(Boolean) : []

  return <section className="pk" id="packages">
    <div className="sec-head">
      <div className="label">Signature packages</div>
      <h2>Signature trips our guests love</h2>
      <a className="link" href="/holidays">Find a holiday from your city →</a>
    </div>
    <div className="pills" role="group" aria-label="Filter trips by style">
      {PACKAGE_TABS.map(t => <button key={t} type="button" className={"fpill" + (tab === t ? " on" : "")} aria-pressed={tab === t} onClick={() => setTab(t)}>
        {tab === t && <motion.i layoutId="pk-pill" className="fpill-bg" transition={{ type: "spring", stiffness: 420, damping: 38 }}/>}<span>{t}</span></button>)}
    </div>
    {applied && <div className="applied" role="status"><span>{list.length} {list.length === 1 ? "trip" : "trips"}{parts.length ? ` for ${parts.join(" · ")}` : ""}</span>
      <button type="button" onClick={() => apply(null)}><X size={14}/>Clear search</button></div>}
    <motion.div className="pk-grid" layout>
      <AnimatePresence mode="popLayout">{list.map((p, i) => <PkgCard key={p.id} p={p} i={i} month={applied?.month ?? null}/>)}</AnimatePresence>
    </motion.div>
    {list.length === 0 && <div className="empty-pk"><p>No ready-made trip matches that yet. We can build one around your dates.</p>
      <a className="pill" href={wa("Hello Darjeeling Tours, I couldn’t find a matching trip. Could you plan a custom itinerary for me?")} target="_blank" rel="noopener noreferrer">Get a custom quote <ArrowRight size={16}/></a></div>}
    <p className="hub-foot">Prices are indicative starting points per person, and depend on season, stays and group size. Your quote is confirmed in writing.</p>
  </section>
}
