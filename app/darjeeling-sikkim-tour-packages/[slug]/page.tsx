import { notFound } from "next/navigation"
import { CalendarDays,Users,MapPin,MountainSnow,Check,X,MessageCircle,ArrowUpRight } from "lucide-react"
import { metadata } from "@/lib/metadata"
import { SITE_URL } from "@/lib/site"
import { HILL_HUB, HILL_INDIA_HUB, HILL_ENTRY, HILL_PERMITS, HILL_ROADS, HILL_GUIDANCE,allHillProducts,hillBySlug,hillPath,hillShareKey,hillGallery,hillCategory,relatedHill,quoteLines,notIncluded,hillFaqs } from "@/lib/hill-holidays"
import { wa } from "@/lib/whatsapp"
import HillCard from "../hill-card"
import HillQuote from "../hill-quote"
import "../../packages/packages.css"

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export const generateStaticParams=()=>allHillProducts.map(p=>({slug:p.slug}))
export async function generateMetadata({params}:Props){
 const p=hillBySlug((await params).slug)
 return p?metadata(hillPath(p),hillShareKey(p),p.seoTitle,p.description,[p.name,"Darjeeling and Sikkim holiday packages",hillCategory(p),p.region,p.audience,...(p.origin?[`Darjeeling and Sikkim tour package from ${p.origin.city==="New Delhi"?"Delhi":p.origin.city}`,`Darjeeling and Sikkim travel cost from ${p.origin.city}`]:[])],p.name+" | Darjeeling Tours"):{}
}
export default async function HillProductPage({params}:Props){
 const p=hillBySlug((await params).slug);if(!p)notFound()
 const path=hillPath(p),url=SITE_URL+path,photos=hillGallery(p),faqs=hillFaqs(p)
 const schema=[{"@context":"https://schema.org","@type":"TouristTrip",name:p.name,url,description:p.description,image:photos.map(x=>x.src),provider:{"@id":SITE_URL+"/#operator"},touristType:p.audience,tripOrigin:{"@type":"Place",name:p.gateway+", India"},itinerary:{"@type":"ItemList",itemListElement:p.stops.map((s,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Place",name:s.name}}))}},
 {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Darjeeling & Sikkim tour packages",HILL_HUB],...(p.origin?[["Darjeeling & Sikkim from India",HILL_INDIA_HUB]]:[]),[p.name,path]].map(([name,route],i)=>({"@type":"ListItem",position:i+1,name,item:SITE_URL+route}))},
 {"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}]
 const fallback=wa(`Hello Darjeeling Tours, please quote ${p.name} (${p.id}, ${p.days} days). My departure city is ${p.origin?.city||"to confirm"}; nationality, dates and group size:`)
 const highlights=p.itinerary.filter(d=>d.day>1&&d.day<p.days&&!/Arrival|Arrive|Return (to|with)|Buffer|Permit|briefing|Transfer to the capital/i.test(d.text)).slice(0,4)
 return <main id="content" className="package-product">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <div className="pcat-wrap pcat-product-head">
   <nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href={HILL_HUB}>Darjeeling & Sikkim tour packages</a><span>›</span>{p.origin&&<><a href={HILL_INDIA_HUB}>Darjeeling & Sikkim from India</a><span>›</span></>}<span>{hillCategory(p)}</span></nav>
   <span className="pcat-eyebrow pcat-dark">Darjeeling & Sikkim · {p.id} · {hillCategory(p)}</span><h1>{p.name}</h1><p className="pcat-lead">{p.intro}</p>
   <div className="pcat-product-meta"><span><CalendarDays size={17}/>{p.nights} nights · {p.days} days</span><span><Users size={17}/>{p.audience}</span><span><MapPin size={17}/>{p.origin?`From ${p.origin.city} · via ${p.gateway}`:p.gateway}</span><span><MountainSnow size={17}/>{p.pace} pace</span></div>
   <div className="pcat-gallery">{photos.map((img,i)=><figure key={img.source}><img src={img.src} srcSet={img.srcSet} sizes={i===0?"(max-width:760px) 92vw, 60vw":"(max-width:760px) 46vw, 30vw"} alt={img.alt} width={1600} height={1000} loading={i===0?"eager":"lazy"} fetchPriority={i===0?"high":"auto"}/></figure>)}<span className="pcat-gallery-note">Regional Himalayan scenery · illustrative</span></div>
   <div className="pcat-jump"><a href="#overview">Overview</a><a href="#itinerary">Day-by-day plan</a><a href="#inclusions">Inclusions</a><a href="#travel">Travel essentials</a><a href="#faqs">FAQs</a></div>
  </div>
  <div className="pcat-wrap pcat-detail-layout">
   <div className="pcat-detail-main">
    <section className="pcat-section" id="overview"><span className="label">The experience</span><h2>{p.region}: your journey, your pace.</h2><p>{p.intro} The proposed {p.days}-day land programme begins at {p.gateway}; origin transport and any extra transit nights are priced separately. We tailor the route, transport and accommodation after checking your group, dates and suitability.</p>
     <div className="pcat-highlight-grid">{highlights.map(d=><div key={d.day}><MountainSnow size={22} aria-hidden/><b>Day {d.day} · {d.overnight}</b><span>{d.text}.</span></div>)}</div>
     {p.origin&&<div className="pcat-info-grid"><div><h3>Tailor-made for {p.origin.city}</h3><p>{p.bespoke}.</p></div><div><h3>Travel from {p.origin.city}</h3><p>{p.origin.connection} {p.origin.preferences}</p></div></div>}
     <h3>Overnight route</h3><div className="pcat-stops">{p.stops.map((s,i)=><div key={i}><b>{s.nights}N</b><span>{s.name}</span></div>)}</div>
    </section>
    <section className="pcat-section" id="itinerary"><span className="label">Your programme</span><h2>Day-by-day itinerary</h2><p>Sample sequence only. Travel dates, travel times, trail conditions and locally arranged experiences must be confirmed; we may add a rest or transit day rather than rush a route.</p>
      <ol className="pcat-timeline">{p.itinerary.map((d,i)=><li key={d.day}><div className="pcat-day">Day {d.day}</div><div><h3>{d.overnight?(i===0?"Welcome to the hills":d.overnight):("Depart via Bagdogra / NJP")}</h3><p>{d.text}.</p>{d.overnight&&<small>Overnight: {d.overnight}</small>}</div></li>)}</ol>
    </section>
    <section className="pcat-section" id="inclusions"><span className="label">Transparent travel</span><h2>What's included in your quote?</h2><p>These are proposed trip components. Your written quotation specifies inclusions, hotel or lodge names, actual rates, exclusions and cancellation conditions.</p>
      <div className="pcat-inclusions"><div><h3>Can be included</h3><ul>{quoteLines(p).map(x=><li key={x}><Check aria-hidden size={18}/>{x}</li>)}</ul></div><div><h3>Usually excluded</h3><ul>{notIncluded.map(x=><li key={x}><X aria-hidden size={18}/>{x}</li>)}</ul></div></div>
    </section>
    <section className="pcat-section" id="travel"><span className="label">Travel with confidence</span><h2>Know before you go.</h2>
      <div className="pcat-info-grid"><div><h3>Season</h3><p>{p.season}.</p></div><div><h3>Gateway</h3><p>{p.origin?p.origin.connection:p.gateway+". Travel from your home country is separately quoted."} Check mountain roads, Sikkim entry and permit requirements, flight schedules and weather; extra travel days may be needed.</p></div><div><h3>Fitness, permits & access</h3><p>{p.guidance}</p></div><div><h3>Accommodation</h3><p>{p.stay}. Room sizes, bathrooms, heating, dietary or special access requirements must be checked in advance.</p></div></div>
      <div className="pcat-info-grid"><div><h3>Sikkim entry rules</h3><p>{HILL_ENTRY}</p><a className="pcat-detail-link" href="https://www.sikkimtourism.gov.in/rap" target="_blank" rel="noopener noreferrer">Official visitor rules ↗</a></div><div><h3>Restricted areas & altitude</h3><p>{HILL_PERMITS}</p><a className="pcat-detail-link" href="https://www.sikkimtourism.gov.in/pap" target="_blank" rel="noopener noreferrer">Official protected-area rules ↗</a></div></div>
      {p.origin&&<div className="pcat-info-grid"><div><h3>What affects your INR quote?</h3><p>Flight or rail, private transfers, hotels, occupancy, dates, local guide, meals, permits and optional activities. {p.origin.preferences}</p></div><div><h3>India gateway and travel timing</h3><p>{HILL_ROADS}</p></div></div>}
      <p className="pcat-resource">Official guidance: {HILL_GUIDANCE.map(([label,link],i)=><span key={link}>{i?" · ":""}<a href={link} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p>
      <p className="pcat-resource">Curated regional photography via Unsplash contributors: {photos.map((img,i)=><span key={img.source}>{i?" · ":""}<a href={img.source} target="_blank" rel="noopener noreferrer">{img.alt} (Unsplash)</a></span>)}</p>
    </section>
    <section className="pcat-section" id="faqs"><span className="label">Good to know</span><h2>Frequently asked questions</h2>{faqs.map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
   </div>
   <aside className="pcat-booking" id="quote"><span className="pcat-eyebrow pcat-dark">Personalised quotation</span><h2>Price on request</h2><p>{p.nights} nights · {p.days} days. Tell us about your group, departure and preferences for a written estimate.</p><HillQuote name={p.name} id={p.id} days={p.days} departureCity={p.origin?.city}/><noscript><a className="pill" href={fallback}>Ask for a quote on WhatsApp ↗</a></noscript><div className="pcat-book-note"><Check size={16}/>Tailor-made and supplier-confirmed<br/><Check size={16}/>Written terms before payment</div></aside>
  </div>
  <section className="pcat-wrap pcat-section pcat-related"><span className="label">Keep exploring</span><h2>{p.origin?`More Darjeeling & Sikkim holidays from ${p.origin.city}`:"More hill trips you may like"}</h2><div className="pcat-grid">{relatedHill(p).map(other=><HillCard key={other.id} p={other}/>)}</div><a href={p.origin?HILL_INDIA_HUB:HILL_HUB} className="pcat-detail-link">{p.origin?"All 100 India departure holidays":"All Darjeeling & Sikkim holidays"} <ArrowUpRight size={16}/></a>{p.baseSlug&&<p><a href={HILL_HUB+"/"+p.baseSlug} className="pcat-detail-link">Compare the original global itinerary <ArrowUpRight size={16}/></a></p>}</section>
  <div className="mbar pcat-mobile"><div><small>{p.nights}N / {p.days}D · Tailor-made</small><b>Price on request</b></div><a className="pill" href="#quote"><MessageCircle size={18}/>Get quote</a></div>
 </main>
}
