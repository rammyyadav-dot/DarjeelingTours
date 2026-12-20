"use client"

import { useEffect } from "react"

// Scroll-reveal, header shadow and number count-up. Respects reduced motion.
export default function Motion() {
  useEffect(() => {
    const header = document.querySelector("header")
    const onScroll = () => header?.toggleAttribute("data-scrolled", window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]")
    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count)
      if (reduce || !end) return
      const t0 = performance.now()
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1400, 1)
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))).toLocaleString("en-US")
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return
      const el = e.target as HTMLElement
      el.classList.add("in")
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(count)
      io.unobserve(el)
    }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" })
    targets.forEach(el => io.observe(el))

    return () => { window.removeEventListener("scroll", onScroll); io.disconnect() }
  }, [])
  return null
}
