"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, MessageCircle } from "lucide-react"
import { wa } from "@/lib/whatsapp"

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  // Respect reduced motion: leave the video paused on its first frame.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { video.current?.pause(); setPlaying(false) }
  }, [])
  function toggleVideo() {
    const v = video.current; if (!v) return
    if (v.paused) { v.play().then(() => setPlaying(true)).catch(() => {}) } else { v.pause(); setPlaying(false) }
  }
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })

  return <>
    <section className="h3" aria-label="Introduction">
      <div className="h3-card">
        <video ref={video} className="h3-video" autoPlay muted loop playsInline preload="metadata" poster="/media/north-east-hero.jpg" aria-hidden="true" tabIndex={-1}>
          <source src="/media/north-east-hero-sm.mp4" type="video/mp4" media="(max-width: 800px)"/>
          <source src="/media/north-east-hero.mp4" type="video/mp4"/>
        </video>
        <div className="h3-scrim"/>
        <div className="h3-copy">
          <div className="label h3-label rise" style={{ "--d": ".1s" } as React.CSSProperties}><i/>Darjeeling · Sikkim · Seven Sisters<i/></div>
          <h1 className="rise" style={{ "--d": ".2s" } as React.CSSProperties}>Discover Darjeeling<br/><em>&amp; Northeast India</em></h1>
          <p className="rise" style={{ "--d": ".35s" } as React.CSSProperties}>Private tea-estate bungalows, glacial lakes &amp; bespoke Himalayan journeys, curated end to end.</p>
          <div className="h3-cta rise" style={{ "--d": ".5s" } as React.CSSProperties}>
            <a className="pill" href="#packages" onClick={e => { e.preventDefault(); go("packages") }}>Explore trips</a>
            <a className="h3-ghost" href={wa("Hello Darjeeling Tours, I’d like help planning a trip to Northeast India. Could you suggest an itinerary?")} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Plan on WhatsApp</a>
          </div>
        </div>
        <button type="button" className="h3-pp" onClick={toggleVideo} aria-label={playing ? "Pause background video" : "Play background video"}>
          {playing ? <Pause size={18}/> : <Play size={18}/>}</button>
      </div>
    </section>
  </>
}
