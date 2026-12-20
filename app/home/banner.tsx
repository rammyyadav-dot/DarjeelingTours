"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Check, Copy, MessageCircle, X } from "lucide-react"
import { MONTHS } from "@/lib/home-data"
import { useStore } from "./store"

const NUMBER = "919172712982"
const WHO = ["Just me", "Couple", "Family with children", "Friends or group", "With seniors"]
const TIER = [["Comfortable", "Clean, well-located stays"], ["Premium", "Heritage and boutique properties"], ["Luxury", "The finest stays available, private transfers"]]

export default function Banner() {
  const { quiz, openQuiz } = useStore()
  const [step, setStep] = useState(1)
  const [who, setWho] = useState(""); const [tier, setTier] = useState("")
  const [month, setMonth] = useState(""); const [name, setName] = useState(""); const [contact, setContact] = useState("")
  const [err, setErr] = useState(""); const [copied, setCopied] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!quiz) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") openQuiz(false) }
    document.addEventListener("keydown", key)
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", key) }
  }, [quiz, openQuiz])

  const msg = [
    "Hello Darjeeling Tours, I’d like a custom day-by-day itinerary.",
    `Travelling: ${who}`, `Comfort level: ${tier}`, `Month: ${month || "Flexible"}`,
    `Name: ${name.trim()}`, `Contact: ${contact.trim()}`,
  ].join("\n")

  function next() {
    setErr("")
    if (step === 1 && !who) return setErr("Choose who is travelling.")
    if (step === 2 && !tier) return setErr("Choose a comfort level.")
    if (step === 3) {
      if (!name.trim()) return setErr("Add your name.")
      if (contact.trim().length < 5) return setErr("Add a phone number or email so we can reply.")
    }
    setStep(s => s + 1)
  }
  const close = () => { openQuiz(false); setTimeout(() => { setStep(1); setErr("") }, 300) }
  async function copy() { try { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {} }

  return <>
    <section className="mid" id="itinerary">
      <h2>Your own quiet corner of the Himalaya</h2>
      <p>Tell us your dates, pace and comfort level. Our local specialists will shape a custom day-by-day itinerary and reply within one working day.</p>
      <button type="button" className="pill" onClick={() => openQuiz(true)}>Build My Custom Itinerary <ArrowRight size={17}/></button>
    </section>

    <AnimatePresence>{quiz && <motion.div className="qbg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) close() }}>
      <motion.div className="quiz" role="dialog" aria-modal="true" aria-labelledby="qt" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }}>
        <button ref={closeRef} type="button" className="xclose" aria-label="Close" onClick={close}><X size={20}/></button>
        {step <= 3 && <div className="qprog" aria-label={`Step ${step} of 3`}>{[1, 2, 3].map(n => <i key={n} className={n <= step ? "on" : ""}/>)}</div>}
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: .25 }}>
            {step === 1 && <><h3 id="qt">1. Who’s travelling?</h3><div className="qopts">{WHO.map(w => <button key={w} type="button" className={who === w ? "on" : ""} aria-pressed={who === w} onClick={() => setWho(w)}>{w}</button>)}</div></>}
            {step === 2 && <><h3 id="qt">2. Comfort tier?</h3><div className="qopts col">{TIER.map(([t, d]) => <button key={t} type="button" className={tier === t ? "on" : ""} aria-pressed={tier === t} onClick={() => setTier(t)}><b>{t}</b><small>{d}</small></button>)}</div></>}
            {step === 3 && <><h3 id="qt">3. Month &amp; contact details</h3>
              <label className="qf">Travel month<select value={month} onChange={e => setMonth(e.target.value)}><option value="">Flexible</option>{MONTHS.map(m => <option key={m}>{m}</option>)}</select></label>
              <label className="qf">Your name<input value={name} onChange={e => setName(e.target.value)} autoComplete="name"/></label>
              <label className="qf">Phone or email<input value={contact} onChange={e => setContact(e.target.value)} autoComplete="email"/></label></>}
            {step === 4 && <><h3 id="qt">Your request is ready</h3>
              <p className="qnote">Nothing has been sent yet. Send it on WhatsApp, or copy it and email it. Your details stay on this page.</p>
              <pre className="qmsg">{msg}</pre>
              <div className="qact"><a className="pill wa-go" href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Send on WhatsApp</a>
                <button type="button" className="ghost" onClick={copy}>{copied ? <Check size={16}/> : <Copy size={16}/>}{copied ? "Copied" : "Copy message"}</button></div></>}
          </motion.div>
        </AnimatePresence>
        {err && <p className="qerr" role="alert">{err}</p>}
        {step <= 3 && <div className="qnav">{step > 1 ? <button type="button" className="ghost" onClick={() => { setErr(""); setStep(s => s - 1) }}><ArrowLeft size={16}/>Back</button> : <span/>}
          <button type="button" className="pill" onClick={next}>{step === 3 ? "Review request" : "Continue"} <ArrowRight size={16}/></button></div>}
      </motion.div></motion.div>}</AnimatePresence>
  </>
}
