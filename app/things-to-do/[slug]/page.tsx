import { thingsMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import { related } from "@/lib/destinations"
import { wa } from "@/lib/whatsapp"
import { THINGS, hasThings, plan, thingsBySlug } from "@/lib/things"

export const dynamicParams = false
export const generateStaticParams = () => THINGS.map(d => ({ slug: d.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = thingsBySlug((await params).slug)
  return d ? thingsMetadata(d) : {}
}

export default async function Things({ params }: { params: Promise<{ slug: string }> }) {
  const d = thingsBySlug((await params).slug)
  if (!d) notFound()
  const url = `${origin}/things-to-do/${d.slug}`
  const chat = wa(`Hello Darjeeling Tours, I’d like help planning things to do in ${d.name}, ${d.state}. Dates: ... Travellers: ...`)
  const near = related(d, 4)
  const stay = d.days === 1 ? "a day" : `${d.days} days`
  const faqs: [string, string][] = [
    [`How many days do I need in ${d.name}?`, `Plan about ${stay}. ${d.days === 1 ? "It also fits into a longer route as a day trip or an overnight stop." : "A shorter visit covers the main sights, and an extra day gives you time to slow down."}`],
    [`When is the best time to visit ${d.name}?`, `${d.best}. ${d.season}`],
    [`How do I get to ${d.name}?`, `By air: ${d.air}. By rail: ${d.rail}. By road: ${d.road}.`],
    [d.permit ? `Do I need a permit for ${d.name}?` : `Is anything needed to visit ${d.name}?`, d.permit ? `${d.permit} We can prepare the paperwork before you travel, and you should confirm current rules with official sources.` : "No special permit is usually needed for the town itself. Some nearby excursions may need one, and we tell you before you travel."],
  ]

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>

    <section className="pagehead" data-reveal>
      <div className="label">{d.state} · {d.tag}</div>
      <h1>Things to do in {d.name}</h1>
      <p>{d.blurb}</p>
      <p><a className="pill" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Plan {d.name} on WhatsApp</a></p>
    </section>

    <div className="gindex">
      <section data-reveal>
        <h2>Top things to do</h2>
        <ol className="attr">{d.attractions.map(([name, why], i) => <li key={name}><span className="num">{String(i + 1).padStart(2, "0")}</span><div><h3>{name}</h3><p>{why}</p></div></li>)}</ol>
        <p className="gnote">Good for: {d.interests.join(", ")}.</p>
      </section>

      <section data-reveal>
        <h2>A suggested {d.days === 1 ? "day" : `${d.days}-day plan`}</h2>
        <ul className="plan">{plan(d).map(l => <li key={l}>{l}</li>)}</ul>
        <p className="gnote">Timings and road conditions change, so we adjust the order on the day.</p>
      </section>

      <section data-reveal>
        <h2>Best time to visit</h2>
        <p><b>{d.best}.</b> {d.season}</p>
      </section>

      <section data-reveal>
        <h2>How to reach {d.name}</h2>
        <ul className="plan">
          <li><b>Air:</b> {d.air}</li><li><b>Rail:</b> {d.rail}</li><li><b>Road:</b> {d.road}</li>
        </ul>
        {d.permit && <p className="permit">{d.permit}</p>}
      </section>

      <section data-reveal>
        <h2>Where to stay</h2>
        <ul className="plan">{d.stays.map(s => <li key={s}>{s}</li>)}</ul>
        <p className="gnote">Read the full <a className="link" href={`/destinations/${d.slug}`}>{d.name} travel guide</a>.</p>
      </section>

      <section data-reveal>
        <h2>Nearby places to add</h2>
        <ul className="glinks">{near.map(o => <li key={o.slug}><a href={hasThings(o.slug) ? `/things-to-do/${o.slug}` : `/destinations/${o.slug}`}>Things to do in {o.name}<small>{o.state} · {o.tag}</small></a></li>)}</ul>
        <p className="seeall"><a className="link" href="/places-to-visit-in-north-east-india">All places to visit in North East India →</a></p>
      </section>

      <section data-reveal>
        <h2>Frequently asked questions</h2>
        <div>{faqs.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
    </div>

    <div className="mbar">
      <div><small>{d.state}</small><b>{d.name}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>
  {d.slug === "imphal" && <section className="route-note"><h2>A day in Imphal</h2><p>Check local travel advisories before setting out. Pair Kangla Fort with Ima Keithel on a city day. Confirm opening days first and reserve a separate morning for Loktak Lake so the return drive stays in daylight.</p></section>}
  </main>
}
