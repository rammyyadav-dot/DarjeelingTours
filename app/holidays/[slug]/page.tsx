import { notFound } from "next/navigation"
import { holiday, holidays } from "@/lib/holidays"
import { bySlug, pic } from "@/lib/destinations"
import { metadata } from "@/lib/metadata"
import { SITE_URL } from "@/lib/site"

type Props = {params: Promise<{slug:string}>}
export const dynamicParams = false
export const generateStaticParams = () => holidays.map(({slug}) => ({slug}))

export async function generateMetadata({params}: Props) {
  const h = holiday((await params).slug)
  return h ? metadata(h.path, "trip-" + h.slug, h.title, h.description,
    [h.keyword, h.name + " itinerary", "holidays from " + h.city], h.keyword) : {}
}

export default async function Trip({params}: Props) {
  const h = holiday((await params).slug)
  if (!h) notFound()
  const stops = h.places.map(s => bySlug(s)!)
  const hero = pic(stops[0], 1800)
  const url = SITE_URL + h.path
  const topic = h.keyword + ", " + h.days + " days"
  const schema = { "@context":"https://schema.org", "@type":"TouristTrip", name:h.keyword, url,
    description:h.description, image:hero.src, provider:{"@id":SITE_URL+"/#operator"},
    itinerary:{"@type":"ItemList",itemListElement:stops.map((s,i)=>({"@type":"ListItem",position:i+1,
      item:{"@type":"Place",name:s.name,url:SITE_URL+"/destinations/"+s.slug}}))}}
  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <div className="page-hero holiday">
      <img src={hero.src} alt={hero.alt} fetchPriority="high"/>
      <div className="hero-shade"/>
      <div className="hero-copy">
        <a className="crumbs" href={"/holidays#"+h.city}>← Holidays from {h.city}</a>
        <h1>{h.keyword}</h1>
        <p>{h.days-1} nights · {h.days} days · Via {h.gateway}</p>
        <a className="pill" href="#quote">Request a quote ↗</a>
      </div>
    </div>
    <div className="dlayout">
      <div>
        <section><div className="label">Trip highlight</div><h2>{h.highlight}</h2>
          <p>Start at {h.arrival}. The {h.days} days cover the regional itinerary. Allow extra time for travel from {h.city} and back.</p>
          <h2>Leaving {h.city} ({h.airport})</h2><p>{h.departure}</p>
        </section>
        <section><h2>Your suggested itinerary</h2>
          <ol className="tripdays">{h.itinerary.map((step,i)=><li key={i}><strong>Day {i+1}</strong><span>{step}</span></li>)}</ol>
        </section>
        <section><h2>When to go and where to stay</h2>
          {stops.map(s=><div key={s.slug} className="tripstop"><a className="link" href={"/destinations/"+s.slug}>{s.name} travel guide ↗</a>
            <p>{s.season}</p><p>Stay ideas include {s.stays.slice(0,2).join(" or ")}.</p>{s.permit && <p>{s.permit}</p>}</div>)}
        </section>
        <section><h2>More trips from {h.city}</h2><ul className="glinks">{holidays.filter(t=>t.city===h.city && t!==h).slice(0,3).map(t=>
          <li key={t.slug}><a href={t.path}>{t.name} · {t.days} days<small>{t.highlight}</small></a></li>)}</ul></section>
      </div>
      <aside id="quote" className="enq"><h3>Price this trip</h3>
        <p>Share your dates, group size and preferred rooms for a {h.days-1}-night quote. Ask for separate costs for transport, hotels, meals, tickets and permits.</p>
        <a className="pill" href={"https://wa.me/919172712982?text="+encodeURIComponent("Please quote the "+topic+". Trip highlight – "+h.highlight+".")}>Ask on WhatsApp ↗</a>
        <a className="tripcopy" href={"/contact?topic="+encodeURIComponent(topic)}>Prepare a written enquiry →</a>
        <small>Sample route only. Flights, trains, accommodation and activities are subject to confirmation. Check cancellation terms before paying.</small>
      </aside>
    </div>
  </main>
}
