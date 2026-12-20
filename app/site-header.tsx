"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Binoculars, ChevronDown, Compass, Landmark, Mail, Menu, Mountain, Phone, Sparkles, Waves, X, MountainSnow } from "lucide-react"
import type { NavData } from "@/lib/nav"

const ICONS: Record<string, typeof Mountain> = {
  "Mountains": Mountain, "Wildlife": Binoculars, "Culture": Landmark, "Adventure": Compass, "Spiritual": Sparkles, "Lakes & Falls": Waves,
}
const enc = encodeURIComponent

export default function SiteHeader({ nav }: { nav: NavData }) {
  const path = usePathname()
  const [open, setOpen] = useState<"" | "dest" | "style">("")
  const [drawer, setDrawer] = useState(false)
  const pinned = useRef(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { pinned.current = false; setOpen(""); setDrawer(false) } }
    const out = (e: MouseEvent) => { if (root.current && !root.current.contains(e.target as Node)) { pinned.current = false; setOpen("") } }
    document.addEventListener("keydown", esc); document.addEventListener("mousedown", out)
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("mousedown", out) }
  }, [])
  useEffect(() => { document.body.style.overflow = drawer ? "hidden" : "" }, [drawer])

  const cur = (href: string, prefix = false) => (prefix ? path.startsWith(href) : path === href) ? "page" : undefined
  // Hover previews a menu; a click pins it open; a second click closes it.
  const toggle = (k: "dest" | "style") => {
    if (open === k && pinned.current) { pinned.current = false; setOpen("") }
    else { pinned.current = true; setOpen(k) }
  }
  const hover = (k: "dest" | "style") => ({
    onMouseEnter: () => { if (matchMedia("(hover: hover)").matches) { pinned.current = false; setOpen(k) } },
    onMouseLeave: () => { if (!pinned.current) setOpen("") },
  })

  const destMenu = <div className="mega-grid dest">
    {nav.states.map(s => <div key={s.name} className="mcol">
      <a className="mhead" href={`/destinations?state=${enc(s.name)}`}>{s.name}<span>{s.count}</span></a>
      <ul>{s.items.map(i => <li key={i.slug}><a href={`/destinations/${i.slug}`}>{i.name}</a></li>)}</ul>
      <a className="mall" href={`/destinations?state=${enc(s.name)}`}>All {s.name} <ArrowUpRight size={14}/></a>
    </div>)}
    <div className="mcol promo">
      <span className="mhead plain">Not sure where?</span>
      <p>Filter {nav.total} guides by interest, season and trip length.</p>
      <a className="pill" href="/destinations">Browse all <ArrowUpRight size={16}/></a>
      <a className="mall" href="/contact">Or ask us to plan it</a>
    </div>
  </div>

  const styleMenu = <div className="mega-grid style">
    <div className="mcol wide">
      <span className="mhead plain">Travel styles</span>
      <ul className="styles">{nav.interests.map(i => { const Icon = ICONS[i.name]; return <li key={i.name}>
        <a href={`/destinations?interest=${enc(i.name)}`}><Icon size={20} strokeWidth={1.5}/><span><b>{i.name}</b><small>{i.desc}</small></span></a></li> })}</ul>
    </div>
    <div className="mcol">
      <span className="mhead plain">Trip length</span>
      <ul>{nav.lengths.map(l => <li key={l.key}><a href={`/destinations?days=${l.key}`}>{l.label}<small>{l.sub}</small></a></li>)}</ul>
      <span className="mhead plain mt">Gateways</span>
      <ul>{nav.gateways.slice(0, 4).map(g => <li key={g.slug}><a href={`/destinations/${g.slug}`}>{g.name}</a></li>)}</ul>
    </div>
  </div>

  return <>
    <div className="topbar">
      <span>Free itinerary quote within one working day</span>
      <span className="tb-links">
        <a href="tel:+919172712982"><Phone size={13}/>+91 91727 12982</a>
        <a href="mailto:rammy.yadav@gmail.com"><Mail size={13}/>Email us</a>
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
            <div className="mfoot"><a href="/destinations">Browse all {nav.total} destinations <ArrowUpRight size={15}/></a></div></div>
        </div>
        <div className="navitem" {...hover("style")}>
          <button type="button" className="navbtn" aria-expanded={open === "style"} aria-controls="m-style" onClick={() => toggle("style")}>
            Travel styles <ChevronDown size={15}/></button>
          <div id="m-style" className="mega narrow" hidden={open !== "style"}>{styleMenu}</div>
        </div>
        <a href="/#experiences">Experiences</a>
        <a href="/guides" aria-current={cur("/guides", true)}>Guides</a>
        <a href="/about" aria-current={cur("/about")}>About</a>
        <a className="pill" href="/contact" aria-current={cur("/contact")}>Plan a trip <ArrowUpRight size={17}/></a>
      </nav>

      <button type="button" className="burger" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(d => !d)}>
        {drawer ? <X size={24}/> : <Menu size={24}/>}</button>
    </header>

    <div id="drawer" className="drawer" hidden={!drawer}>
      <details><summary>Destinations <ChevronDown size={16}/></summary>
        {nav.states.map(s => <div key={s.name} className="dsec"><a className="dhead" href={`/destinations?state=${enc(s.name)}`}>{s.name} <small>{s.count}</small></a>
          <div className="dlinks">{s.items.map(i => <a key={i.slug} href={`/destinations/${i.slug}`}>{i.name}</a>)}</div></div>)}
        <a className="dall" href="/destinations">All {nav.total} destinations →</a>
      </details>
      <details><summary>Travel styles <ChevronDown size={16}/></summary>
        <div className="dlinks col">{nav.interests.map(i => <a key={i.name} href={`/destinations?interest=${enc(i.name)}`}>{i.name}<small>{i.desc}</small></a>)}</div>
        <div className="dlinks col">{nav.lengths.map(l => <a key={l.key} href={`/destinations?days=${l.key}`}>{l.label}<small>{l.sub}</small></a>)}</div>
      </details>
      <a className="dplain" href="/#experiences">Experiences</a>
      <a className="dplain" href="/guides">Guides</a>
      <a className="dplain" href="/about">About</a>
      <a className="pill" href="/contact">Plan a trip <ArrowUpRight size={17}/></a>
      <p className="dcontact"><a href="tel:+919172712982">+91 91727 12982</a> · <a href="mailto:rammy.yadav@gmail.com">rammy.yadav@gmail.com</a></p>
    </div>
  </>
}
