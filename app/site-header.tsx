"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { wa, WA_GENERAL } from "@/lib/whatsapp"
import { ArrowUpRight, ChevronDown, Mail, Menu, MessageCircle, Phone, Search, X, MountainSnow } from "lucide-react"
import type { NavData } from "@/lib/nav"
import { useStore } from "./home/store"

const enc = encodeURIComponent

export default function SiteHeader({ nav }: { nav: NavData }) {
  const path = usePathname()
  const { currency, setCurrency } = useStore()
  const [open, setOpen] = useState<"" | "dest">("")
  const [drawer, setDrawer] = useState(false)
  const pinned = useRef(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { pinned.current = false; setOpen(""); setDrawer(false) } }
    const out = (e: MouseEvent) => { if (root.current && !root.current.contains(e.target as Node)) { pinned.current = false; setOpen("") } }
    document.addEventListener("keydown", esc); document.addEventListener("mousedown", out)
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("mousedown", out) }
  }, [])
  const burger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : ""
    document.body.classList.toggle("menu-open", drawer)
    if (drawer) panel.current?.querySelector<HTMLElement>("summary, a")?.focus()
    return () => { document.body.classList.remove("menu-open") }
  }, [drawer])
  useEffect(() => { setDrawer(false) }, [path])
  // Keep Tab inside the open menu; the burger stays reachable as the close control.
  const trap = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panel.current) return
    const items = [burger.current, ...panel.current.querySelectorAll<HTMLElement>("summary, a[href], button")].filter((x): x is HTMLElement => !!x && x.offsetParent !== null)
    const first = items[0], last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }

  const cur = (href: string, prefix = false) => (prefix ? path.startsWith(href) : path === href) ? "page" : undefined
  // Hover previews a menu; a click pins it open; a second click closes it.
  const toggle = (k: "dest") => {
    if (open === k && pinned.current) { pinned.current = false; setOpen("") }
    else { pinned.current = true; setOpen(k) }
  }
  const hover = (k: "dest") => ({
    onMouseEnter: () => { if (matchMedia("(hover: hover)").matches) { pinned.current = false; setOpen(k) } },
    onMouseLeave: () => { if (!pinned.current) setOpen("") },
  })

  const destMenu = <div className="mega-grid dest">
    {nav.states.map(s => <div key={s.name} className="mcol">
      <a className="mhead" href={`/destinations?state=${enc(s.name)}`}>{s.name}<span>{s.count}</span></a>
      <p className="mmeta"><b>{s.codes}</b><span>{s.season}</span></p>
      <ul>{s.items.map(i => <li key={i.slug}><a href={`/destinations/${i.slug}`}>{i.name}</a></li>)}</ul>
      <a className="mall" href={`/destinations?state=${enc(s.name)}`}>All {s.name} <ArrowUpRight size={14}/></a>
    </div>)}
    <div className="mcol promo">
      <span className="mhead plain">Not sure where?</span>
      <p>Filter {nav.total} guides by interest, season and trip length.</p>
      <a className="pill" href="/destinations">Browse all <ArrowUpRight size={16}/></a>
      <a className="mall" href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer">Or ask us to plan it</a>
    </div>
  </div>

  return <>
    <div className="topbar">
      <div className="tb-copy">
        <strong>Local experts · Bespoke routes · Quote in 24 hrs</strong>
        <span>Handcrafted Eastern Himalaya &amp; Northeast itineraries</span>
      </div>
      <span className="tb-links">
        <a href="tel:+919172712982"><Phone size={13}/>+91 91727 12982</a>
        <a href="mailto:sales@darjeelingtours.in"><Mail size={13}/>Email us</a>
        <a href="/about#partners">Travel partners</a>
      </span>
    </div>
    <header ref={root as unknown as React.RefObject<HTMLElement>}>
      <a href="/" className="brand"><MountainSnow size={30} strokeWidth={1.5}/>Darjeeling Tours</a>

      <nav className="primary" aria-label="Primary">
        <div className="navitem" {...hover("dest")}>
          <button type="button" className="navbtn" aria-expanded={open === "dest"} aria-controls="m-dest" aria-current={path.startsWith("/destinations") ? "page" : undefined} onClick={() => toggle("dest")}>
            Destinations <ChevronDown size={15}/></button>
          <div id="m-dest" className="mega" hidden={open !== "dest"}>{destMenu}
            <div className="mfoot"><a href="/darjeeling-sikkim-tour-packages">Darjeeling &amp; Sikkim</a><a href="/nepal-tour-packages">Nepal</a><a href="/bhutan-tour-packages">Bhutan</a><a href="/kailash-mansarovar-yatra">Kailash Mansarovar</a><a href="/destinations">Browse all {nav.total} destinations <ArrowUpRight size={15}/></a></div></div>
        </div>
        <a href="/packages" aria-current={cur("/packages", true)}>Holiday Packages</a>
        <a href="/#experiences">Experiences</a>
        <a href="/guides/luxury-hotels-in-darjeeling">Luxury Stays</a>
        <a href="/guides" aria-current={cur("/guides", true)}>Travel Guides</a>
        <span className="hact">
          <div className="cur" role="group" aria-label="Currency">
            {(["INR", "USD"] as const).map(c => <button key={c} type="button" aria-pressed={currency === c} className={currency === c ? "on" : ""} onClick={() => setCurrency(c)}>{c === "INR" ? "INR ₹" : "USD $"}</button>)}
          </div>
          <a className="wa-ico srch" href="/destinations#search" aria-label="Search destinations" title="Search destinations"><Search size={19}/></a>
          <a className="wa-ico" href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer" aria-label="Chat with a specialist on WhatsApp" title="Chat with a specialist"><MessageCircle size={20}/></a>
        </span>
        <a className="pill" href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer">Plan My Trip <ArrowUpRight size={17}/></a>
      </nav>

      <button type="button" ref={burger} className="burger" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(d => !d)}>
        {drawer ? <X size={24}/> : <Menu size={24}/>}</button>
    </header>

    <div id="drawer" ref={panel} className="drawer" role="dialog" aria-label="Site menu" hidden={!drawer} onKeyDown={trap}>
      <details><summary>Destinations <ChevronDown size={16}/></summary>
        {nav.states.map(s => <div key={s.name} className="dsec"><a className="dhead" href={`/destinations?state=${enc(s.name)}`}>{s.name} <small>{s.count} places</small></a>
          <div className="dlinks">{s.items.map(i => <a key={i.slug} href={`/destinations/${i.slug}`}>{i.name}</a>)}</div></div>)}
        <div className="dlinks"><a href="/darjeeling-sikkim-tour-packages">Darjeeling &amp; Sikkim</a><a href="/nepal-tour-packages">Nepal</a><a href="/bhutan-tour-packages">Bhutan</a><a href="/kailash-mansarovar-yatra">Kailash Mansarovar</a></div>
        <a className="dall" href="/destinations">All {nav.total} destinations →</a>
      </details>
      <a className="dplain" href="/packages">Holiday Packages</a>
      <a className="dplain" href="/#experiences">Experiences</a>
      <a className="dplain" href="/guides/luxury-hotels-in-darjeeling">Luxury Stays</a>
      <a className="dplain" href="/guides">Travel Guides</a>
      <a className="dplain" href="/destinations#search"><Search size={20}/>&nbsp;Search destinations</a>
      <a className="dplain" href="/about">About</a>
      <div className="cur drawer-cur" role="group" aria-label="Currency">
        {(["INR", "USD"] as const).map(c => <button key={c} type="button" aria-pressed={currency === c} className={currency === c ? "on" : ""} onClick={() => setCurrency(c)}>{c === "INR" ? "INR ₹" : "USD $"}</button>)}
      </div>
      <a className="pill" href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer">Plan My Trip <ArrowUpRight size={17}/></a>
      <a className="pill ghost" href="tel:+919172712982"><Phone size={17}/> Call +91 91727 12982</a>
      <a className="dplain wa-line" href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>WhatsApp Concierge</a>
      <p className="dcontact"><a href="tel:+919172712982">+91 91727 12982</a> · <a href="mailto:sales@darjeelingtours.in">sales@darjeelingtours.in</a></p>
    </div>
  </>
}
