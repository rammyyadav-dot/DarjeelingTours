import { srcSet, SIZES } from "@/lib/images"
import Quote from "../quote"
import { wa } from "@/lib/whatsapp"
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
  const enquiry = wa("Please quote the "+topic+". Trip highlight – "+h.highlight+".")
  const questions = [
    ["How much time should I allow from "+h.city+"?", "Allow "+h.days+" days and "+(h.days-1)+" nights on the ground, plus travel from "+h.city+" and back. The regional itinerary begins at "+h.arrival+"."],
    ["Which stops are on this route?", "The main "+(stops.length===1 ? "base is " : "stops in order are ")+stops.map(s=>s.name).join(", ")+". The return transfer ends in "+h.gateway+"."],
    ["When is a good time to visit?", stops.map(s=>s.name+" — "+s.best+".").join(" ")+" Confirm local road access before paying for non-refundable tickets."],
    ["What does the package cost?", "Rates depend on your dates, group size and rooms. Request a written breakdown for "+(h.days-1)+" nights, transport and activities. Confirm whether travel from "+h.city+" is included."],
  ]
  const faq = { "@context":"https://schema.org", "@type":"FAQPage", mainEntity: questions.map(([name,text])=>({
    "@type":"Question", name, acceptedAnswer:{"@type":"Answer", text}
  })) }
  const crumbs = { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement:
    [["Home","/"],["Holidays","/holidays"],[h.keyword,h.path]].map(([name,path],i)=>({
      "@type":"ListItem",position:i+1,name,item:SITE_URL+path
    })) }
  const schema = { "@context":"https://schema.org", "@type":"TouristTrip", name:h.keyword, url,
    description:h.description, image:hero.src, provider:{"@id":SITE_URL+"/#operator"},
    itinerary:{"@type":"ItemList",itemListElement:stops.map((s,i)=>({"@type":"ListItem",position:i+1,
      item:{"@type":"Place",name:s.name,url:SITE_URL+"/destinations/"+s.slug}}))}}
  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([schema,crumbs,faq]).replace(/</g,"\\u003c")}}/>
    <div className="page-hero holiday">
      <img src={hero.src} srcSet={srcSet(hero.src)} sizes={SIZES.hero} alt={hero.alt} fetchPriority="high"/>
      <div className="hero-shade"/>
      <div className="hero-copy">
        <a className="crumbs" href={"/holidays?city="+encodeURIComponent(h.city)}>← Holidays from {h.city}</a>
        <h1>{h.keyword}</h1>
        <p>{h.days-1} nights · {h.days} days · Via {h.gateway}</p>
        <div className="tripactions"><a className="pill" href={enquiry}>Get a WhatsApp quote ↗</a>
          <a href="#itinerary">View itinerary ↓</a></div>
      </div>
    </div>
    <div className="dlayout">
      <div>
        <section><div className="label">Trip highlight</div><h2>{h.highlight}</h2>
          <p>Start at {h.arrival}. The {h.days} days cover the regional itinerary. Allow extra time for travel from {h.city} and back.</p>
          <h2>Leaving {h.city} ({h.airport})</h2><p>{h.departure}</p>
        </section>
        <section id="itinerary"><h2>Your suggested itinerary</h2>
          <ol className="tripdays">{h.itinerary.map((step,i)=><li key={i}><strong>Day {i+1}</strong><span>{step}</span></li>)}</ol>
        </section>
        <section><h2>When to go and where to stay</h2>
          {stops.map(s=><div key={s.slug} className="tripstop"><a className="link" href={"/destinations/"+s.slug}>{s.name} travel guide ↗</a>
            <p>{s.season}</p><p>Stay ideas include {s.stays.slice(0,2).join(" or ")}.</p>{s.permit && <p>{s.permit}</p>}</div>)}
        </section>
        <section><h2>Before you book</h2>{questions.map(([q,a])=>
          <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
        <section><h2>More trips from {h.city}</h2><ul className="glinks">{holidays.filter(t=>t.city===h.city && t!==h).slice(0,3).map(t=>
          <li key={t.slug}><a href={t.path}>{t.name} · {t.days} days<small>{t.highlight}</small></a></li>)}</ul></section>
      </div>
      <aside id="quote" className="enq"><h3>Price this trip</h3>
        <p>Get a personalised estimate for {h.days-1} nights in {h.name} from {h.city}.</p>
        <Quote topic={topic}/>
        <noscript><a href={enquiry}>Ask on WhatsApp ↗</a></noscript>
        <small>Sample route only. Flights, trains, accommodation and activities are subject to confirmation. Check cancellation terms before paying.</small>
      </aside>
    </div>
  {h.slug === "meghalaya-tour-package-from-delhi" && <section className="route-note"><h2>Delhi to the Khasi Hills</h2><p>Compare Delhi (DEL) to Guwahati (GAU) fares against the cost of an extra night. Allow roughly 3–4 hours by road to Shillong. If rain delays arrival, save the Umiam stop for the return. Ask whether the airport car waits for delayed flights.</p></section>}
  </main>
}
