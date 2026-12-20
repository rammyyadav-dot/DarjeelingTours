import { holidayMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import Card from "../../destinations/card"
import { pic } from "@/lib/destinations"
import { destsFor } from "@/lib/guides"
import type { Guide } from "@/lib/guides"
import { HOLIDAYS, AIRPORTS, holidayBySlug, type Holiday } from "@/lib/holidays-data"

export const dynamicParams = false
export const generateStaticParams = () => HOLIDAYS.map(h => ({ slug: h.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const h = holidayBySlug((await params).slug)
  return h ? holidayMetadata(h) : {}
}

const places = (h: Holiday) => destsFor({ keyword: `${h.title} ${h.route}`, title: h.title, cluster: "ne" } as Guide)

export default async function HolidayPage({ params }: { params: Promise<{ slug: string }> }) {
  const h = holidayBySlug((await params).slug)
  if (!h) notFound()
  const dests = places(h)
  const lead = dests[0]
  const hero = pic(lead, 2000)
  const url = `${origin}/holidays/${h.slug}`
  const enquire = `/contact?destination=${lead.slug}&topic=${encodeURIComponent(h.title)}`
  const gateway = h.codes[1] && h.codes[1] !== h.codes[0] ? h.codes[1] : h.codes[0]
  const permits = [...dests.reduce((m, d) => d.permit ? m.set(d.permit, [...(m.get(d.permit) || []), d.name]) : m, new Map<string, string[]>())]
  const sameCity = HOLIDAYS.filter(o => o.city === h.city && o.slug !== h.slug).slice(0, 6)
  const seen = new Set<string>()
  const sameTrip = HOLIDAYS.filter(o => o.city !== h.city && places(o)[0].slug === lead.slug && !seen.has(o.city) && seen.add(o.city)).slice(0, 6)
  const medical = /recovery|checkup|health|executive/i.test(h.title + " " + h.segment)
  const intl = /Paro|Bhutan/.test(h.route + h.title)
  const legend = h.codes.filter(c => AIRPORTS[c])

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([{
      "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#page", url, name: h.title, description: h.hook,
      isPartOf: { "@type": "WebSite", url: origin + "/" }, about: dests.map(d => ({ "@type": "Place", name: `${d.name}, ${d.state}` })),
    }, {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [["Home", origin + "/"], ["Holidays from your city", origin + "/holidays"], [h.title, url]]
        .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item }))
    }]).replace(/</g, "\\u003c") }}/>

    <div className="page-hero tall">
      <img src={hero.src} width={2000} height={1333} alt={hero.alt} fetchPriority="high"/>
      <div className="hero-shade"/>
      <div className="hero-copy">
        <nav aria-label="Breadcrumb" className="crumbs"><a href="/holidays">Holidays</a><span>/</span><a href={`/holidays#${h.citySlug}`}>From {h.city}</a></nav>
        <div className="label light rise">{h.duration} · {h.segment}</div>
        <h1 className="rise">{h.title}</h1>
        <p className="rise" style={{"--d": ".2s"} as React.CSSProperties}>{h.hook}. A sample route from {h.city}, tailored to your dates and group.</p>
        <a className="pill rise" style={{"--d": ".35s"} as React.CSSProperties} href={enquire}>Get a tailored itinerary <ArrowUpRight size={17}/></a>
      </div>
    </div>

    <div className="dlayout">
      <div>
        <section data-reveal>
          <h2>Sample route from {h.city}</h2>
          <p className="lede">An idea to start from. We adjust the pace, stays and order of stops to your dates, budget and who is travelling.</p>
          <ul className="plan">
            <li><b>Route:</b> {h.route}</li>
            <li><b>Length:</b> {h.nights} nights / {h.days} days</li>
            <li><b>Best for:</b> {h.segment}</li>
            <li><b>Highlights:</b> {h.hook}</li>
          </ul>
          {legend.length > 0 && <p className="gnote"><b>Codes:</b> {legend.map(c => `${c} ${AIRPORTS[c]}`).join("; ")}.</p>}
        </section>

        <section data-reveal>
          <h2>How we plan trips from {h.city}</h2>
          <ul className="plan">
            <li>Flight and train timings from {h.city} checked against the first transfer, so day one is not wasted.</li>
            <li>Private transfers from {gateway}, with sensible driving days in the hills.</li>
            <li>Permits and entry documents explained before you travel, where they apply.</li>
            <li>A written itinerary and quote you can compare before you commit.</li>
          </ul>
          {medical && <p className="permit">Darjeeling Tours is a travel planner, not a medical provider. We do not recommend treatment or hospitals. Choose your doctors and facility directly and follow their advice.</p>}
          {intl && <p className="permit">Bhutan has its own entry rules and fees. Check visa, permit and fee requirements with official sources before you book.</p>}
        </section>

        <section data-reveal>
          <h2>Places on this trip</h2>
          <div className="dgrid two">{dests.map(d => { const { src, alt } = pic(d, 700); return <Card key={d.slug} d={{ slug: d.slug, name: d.name, state: d.state, tag: d.tag, days: d.days, interests: d.interests, src, alt }}/> })}</div>
        </section>

        <section data-reveal>
          <h2>Planning basics</h2>
          <div className="gtable" role="table" aria-label="Best time and suggested length by place">
            <div role="row" className="gh"><span role="columnheader">Place</span><span role="columnheader">Best time</span><span role="columnheader">Suggested stay</span></div>
            {dests.map(d => <div role="row" key={d.slug}><a role="cell" href={`/destinations/${d.slug}`}>{d.name}</a><span role="cell">{d.best}</span><span role="cell">{d.days} {d.days === 1 ? "day" : "days"}</span></div>)}
          </div>
          <p className="gnote"><b>Getting there:</b> {lead.name}: {lead.air}. {lead.road}</p>
          {permits.map(([text, names]) => <p key={text} className="permit"><b>{names.join(", ")}:</b> {text}</p>)}
          <p className="gnote">Timings, permits and road conditions change, so confirm before you travel. Nothing is booked online.</p>
        </section>

        {sameCity.length > 0 && <section data-reveal>
          <h2>More trips from {h.city}</h2>
          <ul className="glinks">{sameCity.map(o => <li key={o.slug}><a href={`/holidays/${o.slug}`}>{o.title}<small>{o.duration} · {o.segment}</small></a></li>)}</ul>
        </section>}

        {sameTrip.length > 0 && <section data-reveal>
          <h2>{lead.name} from other cities</h2>
          <ul className="glinks">{sameTrip.map(o => <li key={o.slug}><a href={`/holidays/${o.slug}`}>{o.title}<small>{o.duration} · {o.segment}</small></a></li>)}</ul>
          <p className="seeall"><a className="link" href="/holidays">All holidays from your city →</a></p>
        </section>}

        <section data-reveal>
          <h2>Related searches</h2>
          <p className="gtopics">{h.keywords.map(r => <span key={r}>{r}</span>)}</p>
        </section>
      </div>

      <aside className="enq" data-reveal>
        <h3>{lead.name} and beyond</h3>
        <p>Tell us your dates and group size. We reply with an itinerary and quote.</p>
        <a className="pill" href={enquire}>Get a tailored itinerary <ArrowUpRight size={17}/></a>
        <small>Nothing is booked online. Timings, permits and road conditions change, so confirm before you travel.</small>
      </aside>
    </div>

    <div className="mbar">
      <div><small>From {h.city}</small><b>{h.title}</b></div>
      <a className="pill" href={enquire}>Enquire <ArrowUpRight size={16}/></a>
    </div>
  </main>
}
