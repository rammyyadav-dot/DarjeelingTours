import { tmMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import Card from "../../destinations/card"
import { bySlug, pic } from "@/lib/destinations"
import type { Dest } from "@/lib/types"
import { wa } from "@/lib/whatsapp"
import { TM, TM_CLUSTERS, tmBySlug, type TmPage } from "@/lib/tawang-data"

export const dynamicParams = false
export const generateStaticParams = () => TM.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = tmBySlug((await params).slug)
  return p ? tmMetadata(p) : {}
}

const STYLE: Record<string, string> = {
  dt: "A road journey up through Bomdila and Dirang to Tawang, with time for the monastery, the high passes and the valley villages. Tawang is far from the plains, so the route is planned with enough nights on the way.",
  dm: "Short, scenic days on the Meghalaya plateau: the Laitlum Canyon ridge, Sohra waterfalls, caves and living root bridges, using Shillong or Sohra as a base.",
  dc: "Two very different regions on one route: monasteries and high passes in Arunachal Pradesh, then canyons and waterfalls on the Meghalaya plateau. It needs a longer trip so neither half is rushed.",
  dn: "Planned around one interest or group, with the pace, guides and stays chosen to match it. Options in remote areas are limited, so we confirm what is possible before quoting.",
  it: "A guided road journey to Tawang for travellers coming from abroad, with permits, private transfers and local guides arranged on the India side.",
  im: "Short, scenic days on the Meghalaya plateau: the Laitlum Canyon ridge, Sohra waterfalls, caves and living root bridges. Meghalaya is one of the easier places in the Northeast to plan.",
  ic: "A long route linking monasteries and passes in Arunachal Pradesh with the canyons and waterfalls of Meghalaya. It needs careful planning for visas, permits and connections.",
  in: "Planned around one interest or route, with the pace, guides and stays chosen to match it. We confirm what is possible in remote areas before quoting.",
}

// A short, honest note for trips built around one interest or group.
function note(theme: string): string | null {
  const t = theme.toLowerCase()
  if (/honeymoon/.test(t)) return "For couples we choose quieter stays with good views and keep the days unhurried. Stay options in Tawang are limited, so book early for peak months."
  if (/senior/.test(t)) return "For seniors we keep driving days shorter and add rest days. Tawang sits at about 3,000 m, so we advise a doctor’s check and a slow ascent."
  if (/pure-veg|jain/.test(t)) return "We ask each stay to arrange vegetarian meals. In remote places the choice can be limited, so we confirm meals before you travel."
  if (/motorcycle|moto/.test(t)) return "For riders we plan the route, stays and a support vehicle on request. Mountain roads, weather and landslides can change the plan on the day."
  if (/photo/.test(t)) return "We time the days around light, with early starts for viewpoints and flexible stops. Weather decides the shots, so we keep a back-up day where we can."
  if (/birding|eaglenest/.test(t)) return "Birding is best with a specialist guide and early mornings. We confirm guide and permit availability for forest areas before quoting."
  if (/women/.test(t)) return "We plan this for women travelling together, with vetted stays and drivers. We confirm the group and dates before quoting."
  if (/offsite|incentive|group weekend/.test(t)) return "For groups we plan stays, transport and an activity day to suit the size of the team. Tell us the group size and dates and we quote in writing."
  if (/wellness|retreat/.test(t)) return "A slow trip built around nature, waterfalls and rest. We choose quiet stays and leave time free each day."
  if (/camping|caving/.test(t)) return "Caving and camping need local guides and dry-season conditions. We confirm what is open and safe at the time you travel."
  if (/winter|snow/.test(t)) return "Snow can close Sela Pass and the road beyond between December and February. We watch conditions and keep a plan for a delayed or shorter route."
  if (/monsoon/.test(t)) return "The monsoon gives the fullest waterfalls and the most mist, with heavy rain, fog and road delays. We keep each day flexible."
  if (/family/.test(t)) return "For families we keep days shorter and choose stays with space for children. Tell us the ages and we plan around them."
  if (/rail|value/.test(t)) return "A simpler trip with straightforward stays and clear inclusions, using the train to the plains and a private vehicle in the hills."
  return null
}

export default async function TmPageView({ params }: { params: Promise<{ slug: string }> }) {
  const p = tmBySlug((await params).slug)
  if (!p) notFound()
  const dests = p.places.map(s => bySlug(s)).filter((d): d is Dest => !!d)
  const lead = dests.find(d => d.slug === "tawang") ?? dests[0]
  const url = `${origin}/tawang-meghalaya-tours/${p.slug}`
  const startsHere = !p.abroad && p.origin === "Guwahati"
  const chat = wa(`Hello Darjeeling Tours, I’m travelling from ${p.origin} and would like a quote for: ${p.name}. Dates: ... Travellers: ...`)
  const extra = note(p.theme)
  const sameCluster = TM.filter(o => o.cluster === p.cluster && o.slug !== p.slug).slice(0, 6)
  const sameOrigin = TM.filter(o => o.origin === p.origin && o.slug !== p.slug).slice(0, 6)

  const permit = [
    p.tawang && (p.abroad
      ? "Tawang and the rest of Arunachal Pradesh need a Protected Area Permit (PAP) and an Indian visa for foreign nationals. Rules differ by nationality, so confirm with official sources."
      : "Tawang and the rest of Arunachal Pradesh need an Inner Line Permit (ILP) for Indian citizens. We help you apply before you travel."),
    p.meghalaya && (p.abroad
      ? "Laitlum Canyon, Shillong and Cherrapunji (Sohra) do not usually need a separate permit beyond your Indian visa."
      : "Laitlum Canyon, Shillong and Cherrapunji (Sohra) do not usually need an Inner Line Permit."),
  ].filter(Boolean) as string[]

  const gateway = p.tawang
    ? "Guwahati (GAU) is the usual gateway, and Tezpur (TEZ) is closer to the Tawang road. Tawang is a long mountain drive from the plains, so allow two days each way."
    : "Guwahati (GAU) is the gateway, and Shillong is a short road journey from the airport. Laitlum Canyon is a short drive from Shillong."
  const faqs: [string, string][] = [
    ["Do I need a permit?", permit.join(" ") + " Rules can change, so check official sources before you book."],
    ...(p.abroad ? [["Do I need a visa for India?", "Most nationalities need an Indian visa, and an e-Visa is available for many of them. Rules differ by passport and change over time, so check the official Indian government visa site before you book flights."] as [string, string]] : []),
    ["When is the best time to go?", p.tawang && p.meghalaya
      ? "Tawang is best from March to October, with snow possible from December to February. Meghalaya is best from October to May for clear views and from June to September for the fullest waterfalls."
      : p.tawang ? `Tawang is best in ${bySlug("tawang")!.best}. Snow can close Sela Pass between December and February.`
      : "October to May gives clear views over the canyon and plains. June to September brings the fullest waterfalls, with heavy rain, fog and road delays."],
    [startsHere ? "Where does the trip start?" : `How do I get there from ${p.origin}?`, startsHere
      ? "The trip starts in Guwahati, so no flight or train is needed for that part. " + gateway
      : `Most travellers ${p.abroad ? "fly into an Indian hub such as Delhi or Kolkata and connect to" : "fly or take a train to"} Guwahati. ${gateway}`],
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
      {permit.map(t => <p key={t} className="permit">{t}</p>)}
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
          <li><b>Type:</b> {TM_CLUSTERS.find(c => c.id === p.cluster)!.name}</li>
          <li><b>Gateway:</b> Guwahati (GAU){p.tawang ? ", with Tezpur (TEZ) closer to Tawang" : ""}</li>
        </ul>
        <p className="gnote">This is a sample route. We adjust the order, pace and stays to your dates, and quote each trip in writing.</p>
      </section>

      {p.laitlum && <section data-reveal>
        <h2>Laitlum Canyon and Sohra</h2>
        <p>Laitlum Canyon is a ridge viewpoint a short drive from Shillong, with a steep drop into the valley below. It works well at sunrise or in clear weather and pairs naturally with Cherrapunji (Sohra), its waterfalls, caves and living root bridges. Mist can hide the view, so we keep the day flexible.</p>
      </section>}

      <section data-reveal>
        <h2>Getting there</h2>
        <p>{startsHere ? "The trip starts in Guwahati. " : p.abroad ? `Travellers from ${p.origin} usually connect through Delhi or Kolkata to Guwahati. Check current flight schedules with your airline. ` : `Most travellers from ${p.origin} fly or take a train to Guwahati. `}{gateway}</p>
      </section>

      <section data-reveal>
        <h2>Permits{p.abroad ? " and visas" : ""} for this route</h2>
        <ul className="plan">
          {permit.map(t => <li key={t}>{t}</li>)}
          {p.abroad && <li>Check whether your passport needs an Indian visa, and apply through the official site.</li>}
          <li>Carry your ID{p.abroad ? " and passport, with several photocopies," : ""} as checkpoints are common in the hills.</li>
          {p.tawang && <li>Bum La and some lakes near Tawang need separate permission and can be closed at short notice.</li>}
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
        <h2>More Tawang and Meghalaya trips</h2>
        <ul className="glinks">
          {sameCluster.map(o => <li key={o.slug}><a href={`/tawang-meghalaya-tours/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}
        </ul>
        {sameOrigin.length > 0 && <>
          <h3>More from {p.origin}</h3>
          <ul className="glinks">{sameOrigin.map(o => <li key={o.slug}><a href={`/tawang-meghalaya-tours/${o.slug}`}>{o.name}<small>{o.duration}</small></a></li>)}</ul></>}
        <p className="seeall"><a className="link" href="/tawang-meghalaya-tours">All Tawang and Meghalaya trips →</a></p>
      </section>
    </div>

    <div className="mbar">
      <div><small>{startsHere ? "Guwahati" : `From ${p.origin}`}</small><b>{p.name}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>
  {p.slug === "cherrapunji-krang-suri-trail-from-bhopal" && <section className="route-note"><h2>Bhopal to Krang Suri</h2><p>For a connection from Bhopal (BHO) via Delhi to Guwahati, check whether baggage travels through. Budget 3–4 hours to Shillong by car and a separate day for Krang Suri via Jowai. Ask about entry and life jacket fees. High water can rule out swimming.</p></section>}
    {p.slug === "tawang-monastery-sela-pass-from-london" && <section className="route-note"><h2>London to the Tawang road</h2><p>A Heathrow (LHR) connection via Delhi to Guwahati needs time for immigration and baggage. Allow a night in Guwahati before the roughly 5–6 hour drive to Bhalukpong. Foreign nationals should confirm Protected Area Permit eligibility and fees before booking. Snow may change the Sela crossing.</p></section>}
    {p.slug === "cherrapunji-sohra-laitlum-from-delhi" && <section className="route-note"><h2>Delhi to the Laitlum rim</h2><p>Aim for a morning Delhi (DEL) to Guwahati (GAU) arrival. Allow 3–4 hours to Shillong and another hour or so to Laitlum. Keep the rim walk flexible in fog. Confirm whether a second attempt requires another car hire. Sohra and Cherrapunji are the same town.</p></section>}
  </main>
}
