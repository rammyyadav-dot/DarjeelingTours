import { sectionMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import { MessageCircle } from "lucide-react"
import { STATES, INTERESTS } from "@/lib/types"
import { REGIONS } from "@/lib/home-data"
import { wa, WA_GENERAL } from "@/lib/whatsapp"
import { THINGS, MONTHS, monthsOf } from "@/lib/things"

export const metadata = sectionMetadata("places-to-visit-in-north-east-india")

const FAQ: [string, string][] = [
  ["What are the best places to visit in North East India?", "For a first visit, most travellers pick Darjeeling and Gangtok for hills and monasteries, Shillong and Cherrapunji for waterfalls and root bridges, and Kaziranga for wildlife. Tawang, Ziro and Dzükou Valley suit a longer, more remote trip."],
  ["Which state is best for a first trip?", "Sikkim, Darjeeling and Meghalaya are the easiest, with good roads and a wide choice of stays. Arunachal Pradesh, Nagaland and Manipur need more planning and often permits."],
  ["When is the best time to visit North East India?", "October to May suits most of the region. The table below lists the best months for each state."],
  ["How many places can I cover in one trip?", "Plan one place for every two or three days in the hills. A ten-day trip usually covers three or four places."],
  ["Do I need permits for North East India?", "Indian visitors need an Inner Line Permit for Arunachal Pradesh, Mizoram and Nagaland, and some areas in Sikkim need special permits. Foreign visitors need an Indian visa and extra permits for some areas. We prepare the paperwork, and you should confirm current rules with official sources."],
  ["Can you plan a trip across several places?", "Yes. Message us on WhatsApp with your dates and the places you like, and we send a written itinerary and quote."],
]

export default function Places() {
  const byState = STATES.map(s => ({ state: s, items: THINGS.filter(d => d.state === s) })).filter(g => g.items.length)
  const byInterest = INTERESTS.map(i => ({ interest: i, items: THINGS.filter(d => d.interests.includes(i)) }))
  const byMonth = MONTHS.map(m => ({ m, items: THINGS.filter(d => monthsOf(d.best).includes(m)) }))
  const url = `${origin}/places-to-visit-in-north-east-india`
  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>

    <section className="pagehead" data-reveal>
      <div className="label">Places to visit</div>
      <h1>Places to visit in <em>North East India</em></h1>
      <p>{THINGS.length} places across nine states and regions, with things to do, best months and how to reach each one. Pick by state, interest or month, then ask us to plan the route.</p>
      <p><a className="pill" href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Plan with us on WhatsApp</a></p>
      <nav className="gjump" aria-label="Jump to">{byState.map(g => <a key={g.state} href={`#${g.state.replace(/\s+/g, "-").toLowerCase()}`}>{g.state}</a>)}</nav>
    </section>

    <div className="gindex">
      {byState.map(g => <section key={g.state} id={g.state.replace(/\s+/g, "-").toLowerCase()} data-reveal>
        <h2>Places to visit in {g.state}</h2>
        <ul className="glinks wide">{g.items.map(d => <li key={d.slug}><a href={`/things-to-do/${d.slug}`}>{d.name}<small>{d.tag} · best {d.best}</small></a></li>)}</ul>
      </section>)}

      <section data-reveal>
        <h2>Places to visit by interest</h2>
        {byInterest.map(g => <div key={g.interest}><h3>{g.interest}</h3>
          <p className="gtopics">{g.items.map(d => <a key={d.slug} href={`/things-to-do/${d.slug}`}>{d.name}</a>)}</p></div>)}
      </section>

      <section data-reveal>
        <h2>Best places by month</h2>
        <div className="gtable" role="table" aria-label="Places that suit each month">
          <div role="row" className="gh"><span role="columnheader">Month</span><span role="columnheader">Places</span><span role="columnheader">Count</span></div>
          {byMonth.map(({ m, items }) => <div role="row" key={m}><span role="cell"><b>{m}</b></span><span role="cell">{items.slice(0, 6).map(d => d.name).join(", ")}{items.length > 6 ? " and more" : ""}</span><span role="cell">{items.length}</span></div>)}
        </div>
      </section>

      <section data-reveal>
        <h2>Best time and gateway airport by region</h2>
        <div className="gtable" role="table" aria-label="Best time and gateway by region">
          <div role="row" className="gh"><span role="columnheader">Region</span><span role="columnheader">Best time</span><span role="columnheader">Gateway</span></div>
          {REGIONS.map(r => <div role="row" key={r.state}><a role="cell" href={`/destinations?state=${encodeURIComponent(r.state)}`}>{r.name}</a><span role="cell">{r.season}</span><span role="cell">{r.codes}</span></div>)}
        </div>
      </section>

      <section data-reveal>
        <h2>Frequently asked questions</h2>
        <div>{FAQ.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section data-reveal>
        <h2>Keep planning</h2>
        <ul className="glinks">
          <li><a href="/destinations">All destination guides<small>64 places across the region</small></a></li>
          <li><a href="/northeast-india-tour-packages">Northeast India tour packages<small>Themes, seasons and FAQs</small></a></li>
          <li><a href="/holidays">Holidays from your city<small>Sample routes by departure city</small></a></li>
        </ul>
      </section>
    </div>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/things-to-do/imphal">A day in Imphal</a></li>
    </ul></section>
  </main>
}
