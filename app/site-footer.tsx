import { ArrowUp, Mail, MapPin, MountainSnow, Phone } from "lucide-react"
import Concierge from "./home/concierge"

const g = (slug: string) => `/guides/${slug}`
const COLS: { h: string; links: [string, string][] }[] = [
  { h: "Destinations", links: [
    ["Darjeeling tour packages", g("darjeeling-tour-package")], ["Sikkim tour packages", g("sikkim-tour-package")], ["Kalimpong tours", g("kalimpong-tour-package")],
    ["Meghalaya tour packages", g("meghalaya-tour-package")], ["Assam tour packages", g("assam-tour-package")], ["Arunachal Pradesh tours", g("arunachal-pradesh-tour-package")],
    ["Nagaland tour packages", g("nagaland-tour-package")], ["Manipur tour packages", g("manipur-tour-package")], ["Mizoram tour packages", g("mizoram-tour-package")],
    ["Tripura tour packages", g("tripura-tour-package")], ["Nepal holiday packages", "/nepal-tour-packages"], ["Nepal tours from India", "/nepal-tour-packages/from-india"], ["Pokhara tour packages", "/pokhara-tour-packages"], ["Bhutan holiday packages", "/bhutan-tour-packages"], ["Bhutan tours from India", "/bhutan-tour-packages/from-india"], ["Kailash Mansarovar", "/kailash-mansarovar-yatra"], ["Kailash Yatra from India", "/kailash-mansarovar-yatra/from-india"], ["All destinations", "/destinations"] ] },
  { h: "By Style", links: [
    ["Honeymoon packages", g("darjeeling-honeymoon-package")], ["Luxury tours", g("luxury-darjeeling-tour")], ["Family holidays", g("darjeeling-family-tour-package")],
    ["Trekking & adventure", g("sandakphu-trek-darjeeling")], ["Wellness retreats", g("wellness-retreats-in-darjeeling")], ["Wildlife safaris", g("kaziranga-national-park-safari")],
    ["Eco lodges", g("eco-lodges-in-northeast-india")], ["Weddings & events", g("destination-wedding-darjeeling-sikkim")], ["Corporate retreats", g("corporate-retreat-darjeeling")] ] },
  { h: "Planning Guides", links: [
    ["Best time to visit Darjeeling", g("best-time-to-visit-darjeeling")], ["Best time for Northeast India", g("best-time-to-visit-northeast-india")], ["How to reach Darjeeling", g("how-to-reach-darjeeling")],
    ["Sikkim permit guide", g("sikkim-inner-line-permit")], ["Arunachal permit guide", g("arunachal-inner-line-permit")], ["Darjeeling trip cost", g("darjeeling-trip-cost")],
    ["10-day Northeast itinerary", g("northeast-india-itinerary-10-days")], ["Darjeeling & Sikkim tour packages", "/darjeeling-sikkim-tour-packages"], ["Darjeeling & Sikkim from India", "/darjeeling-sikkim-tour-packages/from-india"], ["Darjeeling trip ideas", "/darjeeling-trip-ideas"], ["Northeast India tour packages", "/northeast-india-tour-packages"], ["All travel guides", "/guides"], ["Places to visit in Northeast India", "/places-to-visit-in-north-east-india"], ["North Sikkim & Gangtok tours", "/north-sikkim-gangtok-tours"], ["Assam & Kaziranga tours", "/assam-kaziranga-tours"], ["Tawang & Meghalaya tours", "/tawang-meghalaya-tours"], ["For international travellers", "/international"], ["100 holiday packages", "/packages"], ["South India holiday packages", "/packages/south-india"], ["Holidays by city", "/holidays"] ] },
  { h: "Company", links: [
    ["About us", "/about"], ["DMC", "/dmc"], ["Travel partners", "/about#partners"], ["Contact us", "/contact"], ["Signature experiences", "/#experiences"], ["Browse by state", "/destinations"] ] },
]

const offices = [
  ["Siliguri · HQ Office", "Baghajatin Road, Ward 17, Subhas Pally, Siliguri, West Bengal 734001"],
  ["Darjeeling · West Bengal Office", "304, Chowks Bazar, Darjeeling, West Bengal 734014"],
  ["Guwahati · Assam Office", "5th Floor, Chatribari, Guwahati, Assam 781001"],
  ["Gangtok · Sikkim Office", "Enchey Compound, Tibet Road, Gangtok"],
  ["Tawang · Arunachal Pradesh", "Contact our team to confirm your meeting location.", "/contact"],
  ["New Delhi · Delhi Office", "Mehrauli-Gurgaon Rd, Ghitorni, New Delhi, Delhi 110030"],
  ["Shillong · Meghalaya Office", "MG Road, Shillong, Meghalaya 793001"],
  ["Imphal · Manipur Office", "Sanakhwa Yaima Kollup, Imphal, Manipur 795001"],
]

export default function SiteFooter() {
  const year = new Date().getFullYear()
  return <footer>
    <Concierge/>

    <div className="fgrid f4">
      <div className="fbrand">
        <a href="/" className="brand"><MountainSnow size={28} strokeWidth={1.5}/>Darjeeling Tours</a>
        <p>Northeast India, Tailor-Made for You Since 1988.</p>
        <ul className="fcontact">
          <li><Phone size={15}/><a href="tel:+919172712982">+91 91727 12982</a></li>
          <li><Mail size={15}/><a href="mailto:sales@darjeelingtours.in">sales@darjeelingtours.in</a></li>
          <li><MapPin size={15}/>Darjeeling and Northeast India</li>
        </ul>
        <p className="footer-positioning">North East&apos;s <span className="whitespace-nowrap">Tailor-made</span> Destination Management Company</p>
      </div>
      {COLS.map(c => <nav key={c.h} aria-label={c.h}><h3>{c.h}</h3>
        <ul>{c.links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></nav>)}
    </div>

    <section className="footer-offices" aria-label="Our offices">
      {offices.map(([office, address, contact]) => (
        <address key={office}>
          <a href={contact ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}>
            <strong>{office}</strong>
            <span>{address}</span>
          </a>
        </address>
      ))}
    </section>

    <div className="fbase">
      <span>© {year} Darjeeling Tours, part of JobReady Business OS Private Limited.</span>
      <span className="credit">Photography via Unsplash contributors. Timings, permits and road conditions change; confirm before you travel.</span>
      <a href="#top" className="totop"><ArrowUp size={15}/>Back to top</a>
    </div>
  </footer>
}
