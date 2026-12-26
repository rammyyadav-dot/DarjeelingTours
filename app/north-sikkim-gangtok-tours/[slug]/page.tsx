import { skMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import Card from "../../destinations/card"
import { bySlug, pic } from "@/lib/destinations"
import type { Dest } from "@/lib/types"
import { wa } from "@/lib/whatsapp"
import { SK, SK_CLUSTERS, skBySlug } from "@/lib/sikkim-data"

export const dynamicParams = false
export const generateStaticParams = () => SK.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = skBySlug((await params).slug)
  return p ? skMetadata(p) : {}
}

const STYLE: Record<string, string> = {
  sn: "A trip built around North Sikkim’s high valleys and lakes, with Gangtok as the base. North Sikkim needs permits and a slow pace for altitude, so we plan the days around both.",
  sr: "Gangtok and the quieter corners around it: monasteries, lakes, the old Silk Route and nearby hill towns, at an unhurried pace.",
  sc: "Sikkim combined with other hill stations on one route. It needs a longer trip so no stop is rushed, and we plan the order around road times and permits.",
  sx: "Planned around one interest or group, with the pace, guides and stays chosen to match it. We confirm what is possible before quoting.",
  gn: "A trip for travellers coming from abroad, built around Gangtok and the parts of North Sikkim open to foreign visitors. We arrange permits, private transfers, stays and local guides.",
  gc: "Gangtok beyond the viewpoints: monasteries, villages, food and the quieter routes around town, with transfers, stays and local guides arranged for you.",
  gb: "Sikkim combined with other regions on one long route. It needs careful planning for visas, permits and connections.",
  gx: "Planned around one interest or route, with the pace, guides and stays chosen to match it. We confirm what is possible before quoting.",
}

// A short, honest note for trips built around one interest, activity or group.
function note(theme: string): string | null {
  const t = theme.toLowerCase()
  if (/honeymoon/.test(t)) return "For couples we choose quiet stays with good views and keep the days unhurried."
  if (/senior|easy pace|relaxed/.test(t)) return "For seniors we keep days shorter and avoid the highest points. Gangtok sits at about 1,650 m, and North Sikkim goes much higher, so we advise a doctor’s check."
  if (/pure-veg/.test(t)) return "We ask each stay to arrange vegetarian meals. Choices in remote areas can be limited, so we confirm before you travel."
  if (/photo|astro/.test(t)) return "We time the days around early light and clear skies. Weather decides the shots, so we keep the plan flexible."
  if (/birding/.test(t)) return "Sikkim is rich in birds. A specialist guide helps, and we confirm availability before quoting."
  if (/women/.test(t)) return "We plan this for women travelling together, with vetted stays and drivers. We confirm the group and dates before quoting."
  if (/offsite|incentive/.test(t)) return "For groups we plan stays, transport and activities to suit the size of the team. Tell us the group size and dates and we quote in writing."
  if (/student|geo-study/.test(t)) return "For student groups we keep the plan educational and low-cost, with a guide who explains the mountains, rivers and local culture."
  if (/solo|shared/.test(t)) return "For solo travellers we plan simple, safe stays and shared vehicles where permits and operators allow it."
  if (/family/.test(t)) return "For families we keep days shorter and choose stays with space for children. Tell us the ages and we plan around them."
  if (/budget|value/.test(t)) return "A simpler trip with straightforward stays and clear inclusions, suited to flexible dates."
  if (/motorcycle|moto/.test(t)) return "Self-ride and guided riding rules in Sikkim differ by permit and nationality. We confirm what is allowed, and arrange a support vehicle on request."
  if (/wellness|spa/.test(t)) return "A slower trip built around rest, hot springs or spa stays where available. We choose quiet properties and leave time free each day."
  if (/rhododendron|bloom|spring/.test(t)) return "Rhododendrons and spring flowers peak roughly from March to May at higher altitudes. Timing shifts with the year, so we plan around current conditions."
  if (/winter|snow/.test(t)) return "Snow can close roads in North Sikkim between December and February. We watch conditions and keep a plan for a shorter or delayed route."
  if (/culinary|momo|food/.test(t)) return "We include time for local food, from momos to Sikkimese home cooking. Tell us any dietary needs."
  if (/organic|eco|homestay|farmstay/.test(t)) return "Homestays and farm stays are simple and welcoming, and choice is limited. We confirm availability before quoting."
  if (/dzongu/.test(t)) return "Dzongu is a Lepcha reserve with its own permit and homestays. We confirm the permit and who may enter before quoting."
  if (/casino/.test(t)) return "Casinos in Sikkim are for adults and are regulated. We can point you to licensed venues if you ask."
  return null
}

export default async function SkPageView({ params }: { params: Promise<{ slug: string }> }) {
  const p = skBySlug((await params).slug)
  if (!p) notFound()
  const dests = p.places.map(s => bySlug(s)).filter((d): d is Dest => !!d)
  const url = `${origin}/north-sikkim-gangtok-tours/${p.slug}`
  const startsHere = !p.abroad && p.origin === "Siliguri"
  const chat = wa(`Hello Darjeeling Tours, I’m travelling from ${p.origin} and would like a quote for: ${p.name}. Dates: ... Travellers: ...`)
  const extra = note(p.theme)
  const sameCluster = SK.filter(o => o.cluster === p.cluster && o.slug !== p.slug).slice(0, 6)
  const sameOrigin = SK.filter(o => o.origin === p.origin && o.slug !== p.slug).slice(0, 6)

  const permit = p.abroad ? [
    "Foreign nationals need an Indian visa and a Sikkim permit for Gangtok. Tsomgo Lake and Lachung / Yumthang Valley need a group of two or more arranged through a registered tour operator.",
    "Foreign nationals are not permitted at Gurudongmar Lake or Nathula Pass, so this trip does not include them.",
    ...(p.bhutan ? ["The Bhutan leg needs its own visa, fees and border arrangements, set by Bhutan. We plan the India legs, and you should confirm Bhutan’s entry rules with official sources."] : []),
    ...(p.nepal ? ["The Nepal leg needs its own entry arrangements. We plan the India legs, and you should confirm Nepal’s rules and the border crossing with official sources."] : []),
    ...(p.places.includes("shillong") ? ["Meghalaya does not usually need a separate permit beyond your Indian visa."] : []),
  ] : [
    ...(p.north || p.tsomgo || p.nathula ? [
      "Indian citizens do not need an Inner Line Permit for Sikkim, but Tsomgo Lake, Nathula, Lachen, Gurudongmar, Lachung and Yumthang need protected-area permits. We arrange them through registered operators.",
      "Carry original photo ID and passport-size photos. Some checkposts do not accept every ID, and we tell you which to bring.",
    ] : ["Gangtok and most of Sikkim need no special permit for Indian citizens. Carry a photo ID. Some excursions, such as Tsomgo or Nathula, need permits that we arrange."]),
    ...(p.nathula ? ["Nathula is open to Indian citizens only, on set days, and closes in bad weather."] : []),
  ]

  const gateway = "Bagdogra (IXB) or Pakyong (PYG) by air, or New Jalpaiguri (NJP) by rail, then a road journey of about 4 to 5 hours to Gangtok. Pakyong has limited flights, so most travellers use Bagdogra."
  const faqs: [string, string][] = [
    ["Do I need a permit?", permit.join(" ") + " Rules can change, so check official sources before you book."],
    ...(p.abroad ? [["Do I need a visa for India?", "Most nationalities need an Indian visa, and an e-Visa is available for many of them. Rules differ by passport and change over time, so check the official Indian government visa site before you book flights."] as [string, string]] : []),
    ["When is the best time to go?", p.north
      ? "March to June and September to November suit most travellers. Snow can close roads in North Sikkim from December to February, and the monsoon brings landslides. Spring flowers bloom roughly from March to May."
      : `Gangtok is best in ${bySlug("gangtok")!.best}. Mountain views are clearest in autumn and spring, and the monsoon brings heavy rain and landslides.`],
    [startsHere ? "Where does the trip start?" : `How do I get there from ${p.origin}?`, startsHere
      ? "The trip starts near Siliguri, so no flight or train is needed for that part. " + gateway
      : `Most travellers ${p.abroad ? "fly into an Indian hub such as Delhi or Kolkata and connect to" : "fly or take a train to"} the plains of North Bengal. ${gateway}`],
    ["How do I get a quote?", "Message us on WhatsApp with your dates, number of travellers and home city. We reply with a written itinerary and quote, and nothing is booked online."],
  ]

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>

    <section className="pagehead" data-reveal>
      <div className="label">{startsHere ? `${p.duration} · starts near Siliguri` : `${p.duration} · from ${p.origin}`}</div>
      <h1>{p.name}</h1>
      <p>A sample {p.duration} trip {startsHere ? "starting near Siliguri" : `for travellers from ${p.origin}`}. We arrange permits, private transfers, stays and local guides, and send a written quote.</p>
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
          <li><b>Type:</b> {SK_CLUSTERS.find(c => c.id === p.cluster)!.name}</li>
          <li><b>Gateway:</b> Bagdogra (IXB) or New Jalpaiguri (NJP), with Pakyong (PYG) for limited flights</li>
        </ul>
        <p className="gnote">This is a sample route. We adjust the order, pace and stays to your dates, and quote each trip in writing.</p>
      </section>

      {(p.tsomgo || p.nathula) && <section data-reveal>
        <h2>Tsomgo Lake{p.nathula && !p.abroad ? " and Nathula" : ""}</h2>
        <p>Tsomgo (Changu) Lake is a high-altitude lake a day trip from Gangtok. {p.nathula && !p.abroad ? "Nathula Pass, on the border with Tibet, is open to Indian citizens on set days and closes in bad weather. " : ""}Both need permits arranged in advance and can close at short notice for weather or road conditions.</p>
      </section>}

      {p.north && <section data-reveal>
        <h2>North Sikkim: altitude and access</h2>
        <p>North Sikkim includes {p.abroad ? "Lachung and Yumthang Valley" : "Lachen, Gurudongmar Lake, Lachung and Yumthang Valley"}, with overnight stops on the way. The roads are narrow and weather-dependent, and altitude sickness is a real risk, so we plan slow ascents. Landslides can delay or reroute the trip.</p>
      </section>}

      <section data-reveal>
        <h2>Getting there</h2>
        <p>{startsHere ? "The trip starts near Siliguri. " : p.abroad ? `Travellers from ${p.origin} usually connect through Delhi or Kolkata. Check current flight schedules with your airline. ` : `Most travellers from ${p.origin} fly or take a train to North Bengal. `}{gateway}</p>
      </section>

      <section data-reveal>
        <h2>Permits{p.abroad ? " and visas" : ""} for this route</h2>
        <ul className="plan">
          {permit.map(t => <li key={t}>{t}</li>)}
          {p.abroad && <li>Check whether your passport needs an Indian visa, and apply through the official site.</li>}
          <li>Carry your ID{p.abroad ? " and passport, with several photocopies," : ""} as checkposts are common in the hills.</li>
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
        <h2>More North Sikkim and Gangtok trips</h2>
        <ul className="glinks">
          {sameCluster.map(o => <li key={o.slug}><a href={`/north-sikkim-gangtok-tours/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}
        </ul>
        {sameOrigin.length > 0 && <>
          <h3>More from {p.origin}</h3>
          <ul className="glinks">{sameOrigin.map(o => <li key={o.slug}><a href={`/north-sikkim-gangtok-tours/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}</ul></>}
        <p className="seeall"><a className="link" href="/north-sikkim-gangtok-tours">All North Sikkim and Gangtok trips →</a></p>
      </section>
    </div>

    <div className="mbar">
      <div><small>{startsHere ? "Siliguri" : `From ${p.origin}`}</small><b>{p.name}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>
  {p.slug === "pure-veg-north-sikkim-tour-from-ahmedabad" && <section className="route-note"><h2>Ahmedabad to North Sikkim</h2><p>Look for Ahmedabad (AMD) connections via Kolkata to Bagdogra. Budget 4–6 hours to Gangtok before the permit check. Ask your Lachung host about separate cookware and packed vegetarian breakfasts. Confirm a substitute stay if snow closes the road.</p></section>}
    {p.slug === "gangtok-lachung-hot-springs-from-kolkata" && <section className="route-note"><h2>Kolkata to Lachung</h2><p>Compare a Sealdah to NJP overnight train with a Kolkata (CCU) to Bagdogra flight. Allow 4–6 hours by road to Gangtok and plan Lachung on a later day. Ask whether hot spring access is included and what replaces it after landslides.</p></section>}
  </main>
}
