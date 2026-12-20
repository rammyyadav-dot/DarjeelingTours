import { akMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import Card from "../../destinations/card"
import { bySlug, pic } from "@/lib/destinations"
import type { Dest } from "@/lib/types"
import { wa } from "@/lib/whatsapp"
import { AK, AK_CLUSTERS, akBySlug } from "@/lib/assam-data"

export const dynamicParams = false
export const generateStaticParams = () => AK.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = akBySlug((await params).slug)
  return p ? akMetadata(p) : {}
}

const STYLE: Record<string, string> = {
  ak: "A wildlife break built around Kaziranga’s grasslands and wetlands, home to the greater one-horned rhino. Safari timings, zones and vehicles are set by the park, so we plan the days around them.",
  ah: "Assam beyond the park: river islands, tea country, Ahom heritage and the Brahmaputra, at an unhurried pace.",
  ac: "Assam combined with another state on one route. It needs a longer trip so neither half is rushed, and we plan the order around road times and permits.",
  an: "Planned around one interest or group, with the pace, guides and stays chosen to match it. We confirm what is possible before quoting.",
  bk: "A wildlife break for travellers coming from abroad, built around Kaziranga’s grasslands and wetlands. We arrange transfers, stays and local guides on the India side.",
  bh: "Assam beyond the park: river islands, tea country, Ahom heritage and the Brahmaputra, with transfers, stays and local guides arranged on the India side.",
  bc: "Assam combined with another region on one long route. It needs careful planning for visas, permits and connections.",
  bn: "Planned around one interest or route, with the pace, guides and stays chosen to match it. We confirm what is possible before quoting.",
}

// A short, honest note for trips built around one interest, activity or group.
function note(theme: string): string | null {
  const t = theme.toLowerCase()
  if (/honeymoon/.test(t)) return "For couples we choose quiet lodges with good surroundings and keep the days unhurried."
  if (/senior|citizens|easy|relaxed/.test(t)) return "For seniors we keep days shorter and choose stays close to the safari gates. Tell us about any mobility needs."
  if (/pure-veg/.test(t)) return "We ask each stay to arrange vegetarian meals. Choices in remote areas can be limited, so we confirm before you travel."
  if (/photo/.test(t)) return "We time the days around the safari windows and early light. Wildlife sightings are never guaranteed, so we keep the plan flexible."
  if (/birding|birds/.test(t)) return "Kaziranga, Manas and Dibru-Saikhowa are good for birds. A specialist guide helps, and we confirm availability before quoting."
  if (/women/.test(t)) return "We plan this for women travelling together, with vetted stays and drivers. We confirm the group and dates before quoting."
  if (/offsite|incentive|convention|mice|group stay/.test(t)) return "For groups we plan stays, transport and activities to suit the size of the team. Tell us the group size and dates and we quote in writing."
  if (/student|study/.test(t)) return "For student groups we keep the plan educational and low-cost, with a guide who explains the park’s conservation work."
  if (/solo|backpacker/.test(t)) return "For solo travellers we plan simple, safe stays and shared safari vehicles where the park allows it."
  if (/family/.test(t)) return "For families we keep days shorter and choose stays with space for children. Tell us the ages and we plan around them."
  if (/budget/.test(t)) return "A simpler trip with straightforward stays and clear inclusions, suited to flexible dates."
  if (/cruise|sailing/.test(t)) return "River cruises run on set dates with specialist operators, and cabins are limited. We confirm availability and the route before quoting, and we do not book anything until you approve the written quote."
  if (/bihu/.test(t)) return "Bihu is celebrated in mid-April, in the dry season. Dates and events vary by village, so we plan around the current year."
  if (/rafting|angling/.test(t)) return "River activities depend on water levels and local permits. We confirm what is open at the time you travel."
  if (/4x4/.test(t)) return "Safari vehicles inside the park are arranged through the park’s approved system. We tell you what is available for your dates."
  if (/tea|bungalow|planter|estate/.test(t)) return "Heritage tea bungalows are limited and book early in the cold-weather season. We confirm availability before quoting."
  if (/hornbill/.test(t)) return "The Hornbill Festival in Nagaland is held in early December, and stays near Kohima fill early. Book well ahead."
  return null
}

export default async function AkPageView({ params }: { params: Promise<{ slug: string }> }) {
  const p = akBySlug((await params).slug)
  if (!p) notFound()
  const dests = p.places.map(s => bySlug(s)).filter((d): d is Dest => !!d)
  const url = `${origin}/assam-kaziranga-tours/${p.slug}`
  const startsHere = !p.abroad && p.origin === "Guwahati"
  const chat = wa(`Hello Darjeeling Tours, I’m travelling from ${p.origin} and would like a quote for: ${p.name}. Dates: ... Travellers: ...`)
  const extra = note(p.theme)
  const sameCluster = AK.filter(o => o.cluster === p.cluster && o.slug !== p.slug).slice(0, 6)
  const sameOrigin = AK.filter(o => o.origin === p.origin && o.slug !== p.slug).slice(0, 6)

  const permit = [
    p.park && (p.abroad
      ? "Kaziranga and Manas safaris are booked with the park, and foreign visitors need their passport and pay their own entry fees. Assam itself needs no separate permit beyond your Indian visa."
      : "Assam needs no Inner Line Permit. Carry a photo ID for the park gate, as safaris are booked with the park and entry fees apply."),
    !p.park && (p.abroad ? "Assam needs no separate permit beyond your Indian visa." : "Assam needs no Inner Line Permit."),
    p.arunachal && (p.abroad
      ? "Arunachal Pradesh (Tawang, Dirang, Ziro) needs a Protected Area Permit and an Indian visa for foreign nationals. Rules differ by nationality, so confirm with official sources."
      : "Arunachal Pradesh (Tawang, Dirang, Ziro) needs an Inner Line Permit for Indian citizens. We help you apply."),
    p.nagaland && (p.abroad
      ? "Nagaland has its own permit and registration rules for foreign nationals. Confirm current rules with official sources before you book."
      : "Nagaland needs an Inner Line Permit for Indian citizens, available online. We help you apply."),
    p.meghalaya && "Meghalaya (Shillong, Cherrapunji, Laitlum) does not usually need a separate permit for tourists.",
    p.bhutan && "The Bhutan leg needs its own visa, fees and border arrangements, set by Bhutan. We plan the India legs, and you should confirm Bhutan’s entry rules with official sources.",
  ].filter(Boolean) as string[]

  const airport = p.east
    ? "Jorhat (JRH) or Dibrugarh (DIB) suit Majuli, Sivasagar and the tea bungalows of Upper Assam, with Guwahati (GAU) as the main gateway for the rest of Assam."
    : "Guwahati (GAU) is the gateway for Kaziranga’s central and western ranges, Manas, Shillong and Meghalaya combinations."
  const faqs: [string, string][] = [
    ["Do I need a permit?", permit.join(" ") + " Rules can change, so check official sources before you book."],
    ...(p.abroad ? [["Do I need a visa for India?", "Most nationalities need an Indian visa, and an e-Visa is available for many of them. Rules differ by passport and change over time, so check the official Indian government visa site before you book flights."] as [string, string]] : []),
    ["When is the best time to go?", p.park
      ? "Kaziranga’s safari season typically runs from November to April, and the park is closed in the monsoon. Dates are set each year by the park, so we confirm them before you book."
      : "October to April is the most comfortable season in Assam, with clear weather and pleasant days. The monsoon brings heavy rain and flooding in places."],
    [startsHere ? "Where does the trip start?" : `How do I get there from ${p.origin}?`, startsHere
      ? "The trip starts in Guwahati, so no flight or train is needed for that part. " + airport
      : `Most travellers ${p.abroad ? "fly into an Indian hub such as Delhi or Kolkata and connect on" : "fly or take a train"} to Assam. ${airport}`],
    ["How do I get a quote?", "Message us on WhatsApp with your dates, number of travellers and home city. We reply with a written itinerary and quote, and nothing is booked online."],
  ]

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>

    <section className="pagehead" data-reveal>
      <div className="label">{startsHere ? `${p.duration} · starts in Guwahati` : `${p.duration} · from ${p.origin}`}</div>
      <h1>{p.name}</h1>
      <p>A sample {p.duration} trip {startsHere ? "starting in Guwahati" : `for travellers from ${p.origin}`}. We arrange permits, private transfers, stays and local guides, and send a written quote.</p>
      {p.park && <p className="permit"><b>Safari season: typically November to April.</b> The park is closed in the monsoon. If you travel between May and October, ask us about Majuli, Upper Assam tea bungalows, Shillong or Darjeeling instead.</p>}
      {permit.slice(0, 2).map(t => <p key={t} className="permit">{t}</p>)}
      <p><a className="pill" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a quote on WhatsApp</a></p>
    </section>

    <div className="gindex">
      <section data-reveal>
        <h2>About this trip</h2>
        <p>{STYLE[p.cluster]}</p>
        {extra && <p>{extra}</p>}
        <ul className="plan">
          <li><b>Route:</b> {dests.map(d => d.name).join(", ")}</li>
          <li><b>Length:</b> {p.duration}</li>
          <li><b>Type:</b> {AK_CLUSTERS.find(c => c.id === p.cluster)!.name}</li>
          <li><b>Airport:</b> {p.east ? "Guwahati (GAU), with Jorhat (JRH) or Dibrugarh (DIB) for Upper Assam" : "Guwahati (GAU)"}</li>
        </ul>
        <p className="gnote">This is a sample route. We adjust the order, pace and stays to your dates, and quote each trip in writing.</p>
      </section>

      {p.park && <section data-reveal>
        <h2>Kaziranga and Manas safaris</h2>
        <p>Kaziranga has several ranges, including Kohora (central), Bagori (western), Agoratoli (eastern) and Burapahar. Which ones we use depends on your dates, how long you stay and which airport you use. Safaris run at set morning and afternoon slots, and sightings are never guaranteed. Manas, near the Bhutan border, is a quieter park with its own season and entry rules, which we confirm before you travel.</p>
      </section>}

      <section data-reveal>
        <h2>Getting there</h2>
        <p>{startsHere ? "The trip starts in Guwahati. " : p.abroad ? `Travellers from ${p.origin} usually connect through Delhi or Kolkata. Check current flight schedules with your airline. ` : `Most travellers from ${p.origin} fly or take a train to Assam. `}{airport}</p>
      </section>

      <section data-reveal>
        <h2>Permits{p.abroad ? " and visas" : ""} for this route</h2>
        <ul className="plan">
          {permit.map(t => <li key={t}>{t}</li>)}
          {p.abroad && <li>Check whether your passport needs an Indian visa, and apply through the official site.</li>}
          <li>Carry your ID{p.abroad ? " and passport, with several photocopies," : ""} as checkpoints are common.</li>
        </ul>
        <p className="gnote">Entry rules change. Confirm permit requirements with official sources before you book.</p>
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
        <h2>More Assam and Kaziranga trips</h2>
        <ul className="glinks">
          {sameCluster.map(o => <li key={o.slug}><a href={`/assam-kaziranga-tours/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}
        </ul>
        {sameOrigin.length > 0 && <>
          <h3>More from {p.origin}</h3>
          <ul className="glinks">{sameOrigin.map(o => <li key={o.slug}><a href={`/assam-kaziranga-tours/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}</ul></>}
        <p className="seeall"><a className="link" href="/assam-kaziranga-tours">All Assam and Kaziranga trips →</a></p>
      </section>
    </div>

    <div className="mbar">
      <div><small>{startsHere ? "Guwahati" : `From ${p.origin}`}</small><b>{p.name}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>
  </main>
}
