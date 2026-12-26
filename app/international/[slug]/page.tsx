import { intlMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import Card from "../../destinations/card"
import { bySlug, pic } from "@/lib/destinations"
import type { Dest } from "@/lib/types"
import { wa } from "@/lib/whatsapp"
import { INTL, INTL_CLUSTERS, intlBySlug, type IntlPage } from "@/lib/international-data"

export const dynamicParams = false
export const generateStaticParams = () => INTL.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = intlBySlug((await params).slug)
  return p ? intlMetadata(p) : {}
}

const places = (p: IntlPage) => p.places.map(s => bySlug(s)).filter((d): d is Dest => !!d)

const STYLE: Record<string, string> = {
  short: "A short break that keeps travel time low and the days unhurried.",
  combo: "Two hill towns on one route: tea country and mountain views in Darjeeling, monasteries and lakes around Gangtok.",
  pelling: "A longer hill route with three bases, spending more nights in each so you are not changing hotels every day.",
  north: "Includes high Himalayan valleys in North Sikkim. Access depends on weather and permits, so we plan a back-up for each day.",
  value: "A simpler trip with straightforward stays and clear inclusions, suited to flexible dates.",
  day: "A guided trip that fits into a single day or a few days, either on its own or alongside a longer stay.",
  offbeat: "Quiet villages, forest stays and ridge walks away from the main viewpoints.",
  mega: "Waterfalls, caves and living root bridges in Meghalaya, with wildlife and tea country in Assam.",
  ne: "Remote valleys and festivals across Arunachal Pradesh and the Seven Sisters, where permits and road conditions matter most.",
  special: "Planned around one interest, with guides and pacing chosen to match it.",
  grand: "A long, multi-stop route that needs more planning for entry rules, permits and connections.",
}
const CROSS: Record<string, string> = {
  Kathmandu: "Nepal", Thimphu: "Bhutan", Paro: "Bhutan", Dhaka: "Bangladesh",
}

export default async function IntlPageView({ params }: { params: Promise<{ slug: string }> }) {
  const p = intlBySlug((await params).slug)
  if (!p) notFound()
  const dests = places(p)
  const lead = dests[0]
  const url = `${origin}/international/${p.slug}`
  const east = ["West Bengal", "Sikkim"].includes(lead.state)
  const gateway = p.cluster === "grand" ? "Bagdogra (IXB) or Guwahati (GAU)" : east ? "Bagdogra (IXB) for Darjeeling and Sikkim, or Pakyong (PYG) for Gangtok" : "Guwahati (GAU), the main gateway for the Northeast"
  const chat = wa(`Hello Darjeeling Tours, I’m travelling from ${p.origin} and would like a quote for: ${p.name}. Dates: ... Travellers: ...`)
  const permits = [...dests.reduce((m, d) => d.permit ? m.set(d.permit, [...(m.get(d.permit) || []), d.name]) : m, new Map<string, string[]>())]
  const sameCluster = INTL.filter(o => o.cluster === p.cluster && o.slug !== p.slug).slice(0, 6)
  const sameOrigin = INTL.filter(o => o.origin === p.origin && o.slug !== p.slug).slice(0, 6)
  const cross = CROSS[p.origin]
  const third = /Bhutan|Nepal/.test(p.name)
  const faqs: [string, string][] = [
    ["Do I need a visa for India?", "Most nationalities need an Indian visa, and an e-Visa is available for many of them. Rules differ by passport and change over time, so check the official Indian government visa site before you book flights."],
    ["Do I need extra permits?", permits.length ? `Some areas on this route need permits. ${permits[0][1].join(", ")}: ${permits[0][0]} We prepare the paperwork and tell you which documents to send.` : "Most of this route needs no special permit, but some excursions do. We tell you what is needed and arrange it before you travel."],
    ["When is the best time to go?", `${lead.name} is best in ${lead.best}. Hill weather changes quickly, so we keep a back-up plan for roads and viewpoints.`],
    [p.local ? "Where does the trip start?" : `Which airport do I fly into from ${p.origin}?`, p.local ? `It starts in ${p.origin}, so no flight is needed for this part.` : `Most travellers fly into ${gateway}. International itineraries usually connect through an Indian hub such as Delhi or Kolkata, so check current schedules with your airline.`],
    ["How do I get a quote?", "Message us on WhatsApp with your dates, number of travellers and home city. We reply with a written itinerary and quote, and nothing is booked online."],
  ]

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>

    <section className="pagehead" data-reveal>
      <div className="label">{p.local ? `${p.duration} · starts in ${p.origin}` : `${p.duration} · from ${p.origin}`}</div>
      <h1>{p.name}</h1>
      <p>{p.local ? `A guided ${p.duration.toLowerCase()} trip starting in ${p.origin}, with a private vehicle and a local guide.` : `A sample ${p.duration} trip for travellers coming from ${p.origin}. We arrange permits, private transfers, stays and local guides on the India side, and send a written quote.`}</p>
      <p><a className="pill" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a quote on WhatsApp</a></p>
    </section>

    <div className="gindex">
      <section data-reveal>
        <h2>About this trip</h2>
        <p>{STYLE[p.cluster]}</p>
        <ul className="plan">
          <li><b>Route:</b> {dests.map(d => d.name).join(", ")}</li>
          <li><b>Length:</b> {p.duration}</li>
          <li><b>Type:</b> {INTL_CLUSTERS.find(c => c.id === p.cluster)!.name}</li>
          <li><b>Gateway:</b> {gateway}</li>
        </ul>
        <p className="gnote">This is a sample route. We adjust the order, pace and stays to your dates, and quote each trip in writing.</p>
      </section>

      {!p.local && <section data-reveal>
        <h2>Getting to India from {p.origin}</h2>
        <p>Most travellers fly into {gateway}, usually connecting through an Indian hub, and we meet you on arrival for the transfer. Check current flight schedules with your airline.</p>
        {third && <p className="permit">The {p.name.includes("Bhutan") ? "Bhutan" : "Nepal"} leg needs its own visa, fees and border or flight arrangements, set by that country. We plan the India legs, and you should confirm {p.name.includes("Bhutan") ? "Bhutan" : "Nepal"}’s entry rules with official sources.</p>}
        {cross && <p className="permit">Entry options from {cross} differ by passport and by border crossing, and rules change. Confirm current visa and border rules with official sources before you plan an overland route.</p>}
      </section>}

      <section data-reveal>
        <h2>Visas and permits for foreign visitors</h2>
        <ul className="plan">
          <li>Check whether your passport needs an Indian visa, and apply through the official site.</li>
          <li>Some areas in Sikkim, Arunachal Pradesh and other border states need additional permits. We prepare them with you before you travel.</li>
          <li>Carry your passport and several photocopies, as checkpoints are common in the hills.</li>
        </ul>
        {permits.map(([text, names]) => <p key={text} className="permit"><b>{names.join(", ")}:</b> {text}</p>)}
        <p className="gnote">Entry rules change. Confirm visa and permit requirements with official sources before you book.</p>
      </section>

      <section data-reveal>
        <h2>Places on this trip</h2>
        <div className="dgrid two">{dests.map(d => { const { src, alt } = pic(d, 700); return <Card key={d.slug} d={{ slug: d.slug, name: d.name, state: d.state, tag: d.tag, days: d.days, interests: d.interests, src, alt }}/> })}</div>
        <div className="gtable" role="table" aria-label="Best time and suggested stay by place">
          <div role="row" className="gh"><span role="columnheader">Place</span><span role="columnheader">Best time</span><span role="columnheader">Suggested stay</span></div>
          {dests.map(d => <div role="row" key={d.slug}><a role="cell" href={`/destinations/${d.slug}`}>{d.name}</a><span role="cell">{d.best}</span><span role="cell">{d.days} {d.days === 1 ? "day" : "days"}</span></div>)}
        </div>
        <p className="gnote">Timings, permits and road conditions change, so confirm before you travel.</p>
      </section>

      <section data-reveal>
        <h2>Frequently asked questions</h2>
        <div>{faqs.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section data-reveal>
        <h2>More trips for international travellers</h2>
        <ul className="glinks">
          {sameCluster.map(o => <li key={o.slug}><a href={`/international/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}
        </ul>
        {sameOrigin.length > 0 && <>
          <h3>More from {p.origin}</h3>
          <ul className="glinks">{sameOrigin.map(o => <li key={o.slug}><a href={`/international/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}</ul></>}
        <p className="seeall"><a className="link" href="/international">All trips for international travellers →</a></p>
      </section>
    </div>

    <div className="mbar">
      <div><small>{p.local ? p.origin : `From ${p.origin}`}</small><b>{p.name}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>
  {p.slug === "wonders-of-sikkim-darjeeling-from-oslo" && <section className="route-note"><h2>Oslo to the Sikkim hills</h2><p>Compare through tickets from Oslo Gardermoen (OSL) to Delhi with a separate onward flight to Bagdogra. Allow about 4–6 hours by road to Gangtok if starting there. Check Sikkim entry formalities for your passport and price a buffer night during monsoon.</p></section>}
  </main>
}
