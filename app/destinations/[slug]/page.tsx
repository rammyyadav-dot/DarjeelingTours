import { srcSet, SIZES } from "@/lib/images"
import { guideMetadata } from "@/lib/metadata"
import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight, BedDouble, CalendarDays, Car, Clock, MapPin, Plane, ShieldCheck, TrainFront } from "lucide-react"
import { wa } from "@/lib/whatsapp"
import { hasThings } from "@/lib/things"
import Card from "../card"
import { DESTINATIONS, bySlug, pic, related } from "@/lib/destinations"

export const dynamicParams = false
export const generateStaticParams = () => DESTINATIONS.map(d => ({ slug: d.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = bySlug((await params).slug)
  if (!d) return {}
  return guideMetadata(d)
}

export default async function Destination({ params }: { params: Promise<{ slug: string }> }) {
  const d = bySlug((await params).slug)
  if (!d) notFound()
  const chat = wa(`Hello Darjeeling Tours, I’d like help planning a trip to ${d.name}, ${d.state}. Could you share an itinerary and quote?`)
  const hero = pic(d, 2000)
  const more = related(d, 4)
  const url = origin + "/destinations/" + d.slug
  const ld = {
    "@id": url + "#place", url,
    "@context": "https://schema.org", "@type": "TouristDestination",
    name: d.name, description: d.blurb, image: pic(d, 1200).src,
    touristType: d.interests,
    containedInPlace: { "@type": "AdministrativeArea", name: d.state, containedInPlace: { "@type": "Country", name: "India" } },
    includesAttraction: d.attractions.map(([name, about]) => ({ "@type": "TouristAttraction", name, description: about })),
  }

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [["Home", origin + "/"], ["Destinations", origin + "/destinations"], [d.name, url]]
        .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item }))
    }]).replace(/</g, "\\u003c") }}/>
    <div className="page-hero tall">
      <img src={hero.src} srcSet={srcSet(hero.src)} sizes={SIZES.hero} width={2000} height={1333} alt={hero.alt} fetchPriority="high"/>
      <div className="hero-shade"/>
      <div className="hero-copy">
        <nav aria-label="Breadcrumb" className="crumbs"><a href="/destinations">Destinations</a><span>/</span><a href={`/destinations?state=${encodeURIComponent(d.state)}`}>{d.state}</a></nav>
        <h1 className="rise">{d.name}</h1>
        <p className="rise" style={{"--d": ".2s"} as React.CSSProperties}>{d.tag}</p>
        <a className="pill rise" style={{"--d": ".35s"} as React.CSSProperties} href={chat} target="_blank" rel="noopener noreferrer">Plan this trip on WhatsApp <ArrowUpRight size={17}/></a>
      </div>
    </div>

    <section className="quick" data-reveal>
      <div><CalendarDays size={20}/><span>Best time</span><b>{d.best}</b></div>
      <div><Clock size={20}/><span>Suggested stay</span><b>{d.days} {d.days === 1 ? "day" : "days"}</b></div>
      <div><MapPin size={20}/><span>State</span><b>{d.state}</b></div>
      <div className="qtags"><span>Good for</span><div className="tags">{d.interests.map(i => <span key={i}>{i}</span>)}</div></div>
    </section>

    <div className="dlayout">
      <div>
        <section data-reveal>
          <h2>About {d.name}</h2>
          <p className="lead">{d.blurb}</p>
        </section>

        <section data-reveal>
          <h2>What can you see in {d.name}?</h2>
          <p>Allow {d.days === 1 ? "one day" : d.days + " days"} for {d.name}, {d.state}. Start with {d.attractions.slice(0, 2).map(([name]) => name).join(" and ")} when planning your route.</p>
          <ol className="attr">
            {d.attractions.map(([n, why], i) => <li key={n}><span className="num">{String(i + 1).padStart(2, "0")}</span><div><h3>{n}</h3><p>{why}</p></div></li>)}
          </ol>
        </section>

        <section data-reveal>
          <h2>When should you visit {d.name}?</h2>
          <div className="season"><b>Best months: {d.best}</b><p>{d.season}</p></div>
        </section>

        <section data-reveal>
          <h2>Suggested stays</h2>
          <ul className="stays">{d.stays.map(s => <li key={s}><BedDouble size={18}/>{s}</li>)}</ul>
        </section>

        <section data-reveal>
          <h2>How do you get to {d.name}?</h2>
          <div className="access">
            <div><Plane size={20}/><h3>By air</h3><p>{d.air}</p></div>
            <div><TrainFront size={20}/><h3>By rail</h3><p>{d.rail}</p></div>
            <div><Car size={20}/><h3>By road</h3><p>{d.road}</p></div>
          </div>
          {d.permit && <p className="permit"><ShieldCheck size={18}/>{d.permit}</p>}
        </section>
      </div>

      <aside className="enq" data-reveal>
        <h3>Plan {d.name}</h3>
        <p>Message us your dates and group size on WhatsApp and we reply with an itinerary and quote.</p>
        <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={17}/></a>
        {hasThings(d.slug) && <p><a className="link" href={`/things-to-do/${d.slug}`}>Things to do in {d.name} →</a></p>}
        <small>Nothing is booked online. Timings, permits and road conditions change, so confirm before you travel.</small>
      </aside>
    </div>

    <div className="mbar">
      <div><small>{d.state}</small><b>{d.name}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>

    <section className="more">
      <div className="label" data-reveal>Keep exploring</div>
      <h2 data-reveal>Related destinations</h2>
      <div className="dgrid four">{more.map(o => { const { src, alt } = pic(o, 700); return <Card key={o.slug} d={{ slug: o.slug, name: o.name, state: o.state, tag: o.tag, days: o.days, interests: o.interests, src, alt }}/> })}</div>
    </section>
  </main>
}
