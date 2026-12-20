import { ArrowUp, ArrowUpRight, Mail, MapPin, MountainSnow, Phone } from "lucide-react"
import { q, type NavData } from "@/lib/nav"

export default function SiteFooter({ nav }: { nav: NavData }) {
  const year = new Date().getFullYear()
  return <footer>
    <div className="fcta">
      <div><h2>Ready for the hills?</h2><p>Tell us where and when. We reply with an itinerary and quote.</p></div>
      <a className="pill" href="/contact">Plan a trip <ArrowUpRight size={17}/></a>
    </div>

    <div className="fgrid">
      <div className="fbrand">
        <a href="/" className="brand"><MountainSnow size={28} strokeWidth={1.5}/>Darjeeling Tours</a>
        <p>Northeast India, Tailor-Made for You Since 1988.</p>
        <ul className="fcontact">
          <li><Phone size={15}/><a href="tel:+919172712982">+91 91727 12982</a></li>
          <li><Mail size={15}/><a href="mailto:rammy.yadav@gmail.com">rammy.yadav@gmail.com</a></li>
          <li><MapPin size={15}/>Darjeeling and Northeast India</li>
        </ul>
      </div>

      <nav aria-label="Destinations by state"><h3>By state</h3>
        <ul>{nav.states.map(s => <li key={s.name}><a href={q("state", s.name)}>{s.name}<small>{s.count}</small></a></li>)}</ul></nav>

      <nav aria-label="Popular destinations"><h3>Popular</h3>
        <ul>{nav.popular.map(d => <li key={d.slug}><a href={`/destinations/${d.slug}`}>{d.name}</a></li>)}</ul></nav>

      <nav aria-label="Travel styles"><h3>Travel styles</h3>
        <ul>{nav.interests.map(i => <li key={i.name}><a href={q("interest", i.name)}>{i.name}</a></li>)}</ul>
        <h3 className="sub">Trip length</h3>
        <ul>{nav.lengths.map(l => <li key={l.key}><a href={q("days", l.key)}>{l.label}<small>{l.sub}</small></a></li>)}</ul></nav>

      <nav aria-label="Gateways and company"><h3>Gateways</h3>
        <ul>{nav.gateways.slice(0, 6).map(g => <li key={g.slug}><a href={`/destinations/${g.slug}`}>{g.name}</a></li>)}</ul>
        <h3 className="sub">Company</h3>
        <ul>
          <li><a href="/guides">Travel guides</a></li>
          <li><a href="/about">About us</a></li>
          <li><a href="/about#partners">Travel partners</a></li>
          <li><a href="/contact">Plan a trip</a></li>
          <li><a href="/#experiences">Darjeeling experiences</a></li>
        </ul></nav>
    </div>

    <div className="fbase">
      <span>© {year} Darjeeling Tours, part of JobReady Business OS Private Limited.</span>
      <span className="credit">Photography via Unsplash contributors. Timings, permits and road conditions change; confirm before you travel.</span>
      <a href="#top" className="totop"><ArrowUp size={15}/>Back to top</a>
    </div>
  </footer>
}
