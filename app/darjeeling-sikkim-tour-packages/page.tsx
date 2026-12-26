import { sectionMetadata } from "@/lib/metadata"
import { holidays } from "@/lib/holidays"
import { wa } from "@/lib/whatsapp"
import { ArrowUpRight, MapPin } from "lucide-react"

export const metadata = sectionMetadata("darjeeling-sikkim-tour-packages")

const NAMES = ["Darjeeling", "Darjeeling Kalimpong", "Darjeeling Gangtok", "Gangtok", "Sikkim", "North Sikkim", "Pelling", "Kalimpong", "Mirik", "Dooars", "Silk Route"]
const KIND: Record<string, string> = {
  "Darjeeling": "Hills, tea and the toy train", "Darjeeling Kalimpong": "Two hill towns, one gentle route", "Darjeeling Gangtok": "Bengal hills plus Sikkim's capital",
  "Gangtok": "A Sikkim city break", "Sikkim": "Gangtok and West Sikkim", "North Sikkim": "Lachung and Yumthang (permits apply)", "Pelling": "Kanchenjunga views and old monasteries",
  "Kalimpong": "Quiet ridges, nurseries and monasteries", "Mirik": "A short lake-and-tea break", "Dooars": "Forest, river and tea foothills", "Silk Route": "The old trade road to Zuluk (permits apply)",
}
const products = NAMES.map(name => {
  const list = holidays.filter(h => h.name === name)
  const f = list[0]
  return { name, kind: KIND[name], days: f.days, places: f.places, gateway: f.gateway, itinerary: f.itinerary, from: list.map(h => ({ city: h.city, path: h.path })) }
}).sort((a, b) => a.days - b.days || a.name.localeCompare(b.name))

const FAQ: [string, string][] = [
  ["How many days do I need for Darjeeling and Sikkim?", "Plan four days for Darjeeling alone, five to six days for Darjeeling with Gangtok, and about a week to add Pelling or Lachung. Road transfers in the hills are slow, so fewer bases usually means a better trip."],
  ["Which airport or station should I use?", "Bagdogra (IXB) and New Jalpaiguri (NJP) serve Darjeeling, Kalimpong, Mirik and most of Sikkim. Pakyong (PYG) is a small airport near Gangtok with limited flights. We plan pickups from your arrival terminal."],
  ["Do I need permits for Sikkim?", "Indian visitors need protected-area permits for places such as Tsomgo Lake, Nathula, Lachen, Gurudongmar, Lachung and Yumthang. Foreign visitors have extra rules, and some areas are closed to them. We explain what applies to your group and prepare the paperwork. Confirm the current rules with official sources before you travel."],
  ["What is the best time to go?", "March to May and October to November are usually clearest for mountain views. Winter is cold with possible snow in North Sikkim, and the monsoon brings landslide risk. Our best-time guides list each month."],
  ["Can the trip be customised?", "Yes. Every route on this page is a starting point. We change the number of nights, the order of stops, the stay style and the pace to match your group."],
  ["How do I get a quote?", "Message us on WhatsApp with your dates, starting city, group size and interests. We reply with an itinerary and a written quote, and nothing is booked online."],
]

export default function Page() {
  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>
    <section className="pagehead" data-reveal>
      <div className="label">Darjeeling &amp; Sikkim</div>
      <h1>Darjeeling &amp; Sikkim <em>tour packages</em></h1>
      <p>Eleven sample routes from a four-day Mirik break to a North Sikkim circuit. Open a route for the day-by-day plan, then ask for it from your city.</p>
      <p><a className="pill" href={wa("Hello Darjeeling Tours, I’d like a Darjeeling and Sikkim tour package. Please share an itinerary and quote.")} target="_blank" rel="noopener noreferrer">Get a written quote <ArrowUpRight size={17}/></a></p>
    </section>

    <div className="gindex">
      <section>
        <h2>Sample routes by length</h2>
        <div className="dgrid two">{products.map(p => <article key={p.name} className="gnote">
          <h3>{p.name} tour package</h3>
          <p><strong>{p.days} days</strong> from {p.gateway}. {p.kind}.</p>
          <p className="rt-places"><MapPin size={14}/>{p.places.map(s => s.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())).join(" · ")}</p>
          <details className="dayplan"><summary>Day-by-day plan</summary>
            <ol>{p.itinerary.map((d, i) => <li key={i}>{d}</li>)}</ol>
          </details>
          <p>Planned from: {p.from.map((f, i) => <span key={f.city}>{i ? ", " : ""}<a href={f.path}>{f.city}</a></span>)}</p>
        </article>)}</div>
        <p className="gnote">These are sample routes. Hotels, vehicles and sightseeing are matched to your dates, and the quote lists exactly what is included.</p>
      </section>

      <section data-reveal>
        <h2>Frequently asked questions</h2>
        <div>{FAQ.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section data-reveal>
        <h2>More ways to plan</h2>
        <ul className="glinks">
          <li><a href="/north-sikkim-gangtok-tours">North Sikkim &amp; Gangtok trip ideas<small>100 sample trips with permit guidance</small></a></li>
          <li><a href="/best-darjeeling-tour-package">Best Darjeeling tour package<small>What to compare before you book</small></a></li>
          <li><a href="/darjeeling-tour-package-for-2-person">Darjeeling for two<small>Couples and small groups</small></a></li>
          <li><a href="/darjeeling-trip-ideas">Darjeeling trip ideas<small>65 guides by length, city and season</small></a></li>
          <li><a href="/holidays">Holidays from your city<small>Compare routes by departure point</small></a></li>
          <li><a href="/guides/sikkim-inner-line-permit">Sikkim permit guide<small>Who needs what</small></a></li>
          <li><a href="/guides/best-time-to-visit-darjeeling">Best time to visit Darjeeling<small>Month by month</small></a></li>
        </ul>
      </section>
    </div>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/darjeeling-tour-package-from-jaipur">Jaipur to Darjeeling</a></li>
      <li><a href="/darjeeling-private-cab-tour">Compare cab quotes</a></li>
      <li><a href="/darjeeling-solo-trip">Arriving alone</a></li>
      <li><a href="/darjeeling-holiday-packages">Choose a holiday length</a></li>
      <li><a href="/darjeeling-kalimpong-tour-package">One transfer or two</a></li>
      <li><a href="/darjeeling-durga-puja-holiday-package">Planning around Puja crowds</a></li>
      <li><a href="/darjeeling-tour-package-with-flight">Check the flight component</a></li>
      <li><a href="/darjeeling-tour-with-kids">A hill day with children</a></li>
      <li><a href="/darjeeling-trip-for-women-travellers">Before an early pickup</a></li>
      <li><a href="/darjeeling-tour-package-from-surat">Surat to the hills</a></li>
    </ul></section>
  </main>
}
