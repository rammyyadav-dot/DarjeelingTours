import { notFound } from "next/navigation"
import { CalendarDays, Check, CircleHelp, MapPin, MessageCircle, ArrowUpRight, Users, MountainSnow, X, Bus } from "lucide-react"
import { allHolidayProducts,packageBySlug,packagePath,packageShareKey,packagePhotos,relatedPackages,officialGuidance } from "@/lib/packages-catalogue"
import { bySlug } from "@/lib/destinations"
import { metadata } from "@/lib/metadata"
import { srcSet } from "@/lib/images"
import { SITE_URL } from "@/lib/site"
import { wa } from "@/lib/whatsapp"
import PackageCard from "../package-card"
import PackageQuote from "../quote"
import "../packages.css"

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export const generateStaticParams=()=>allHolidayProducts.map(({slug})=>({slug}))
export async function generateMetadata({params}:Props){
 const p=packageBySlug((await params).slug)
 return p?metadata(packagePath(p),packageShareKey(p),p.seoTitle,p.description,[p.keyword,p.region+" holiday package",p.audience,p.name+" itinerary",...(p.origin?[p.region+" packages from "+p.origin.city,...p.origin.aliases.map(a=>p.region+" holiday from "+a)]:[])],p.name+" · Darjeeling Tours"):{}
}
export default async function ProductPage({params}:Props){
 const p=packageBySlug((await params).slug)
 if(!p)notFound()
 const path=packagePath(p),url=SITE_URL+path,photos=packagePhotos(p)
 const chat=wa("Hello Darjeeling Tours, I would like a written quote for "+p.name+" ("+p.nights+" nights / "+p.days+" days). Departure: "+(p.origin?.city??"To confirm")+". My dates and traveller count are:")
 const dests=[...new Set(p.stops.map(s=>s.destination))].map(bySlug).filter(d=>d!==undefined)
 const includes=["Proposed hotel stays for "+p.nights+" nights, according to your chosen category and availability","Regional transfers and sightseeing vehicle, as itemised in the final quote","Selected experiences, local guides and tickets where confirmed in writing","Route planning and guidance on applicable travel permits"]
 const excludes=["Flights, trains and transfers from your home city unless expressly quoted","Meals, entry tickets and activities not itemised in the written quote","Travel insurance, personal expenses and optional upgrades","Permit, road, wildlife and weather-related changes or extra nights unless agreed"]
 const permitText=p.cluster==="tawang"||p.stops.some(s=>["Tawang","Dirang","Bomdila"].includes(s.name))?"Indian visitors to Arunachal Pradesh generally need an ILP. Bum La and Madhuri Lake need extra approvals; high-altitude visits require appropriate acclimatization and health suitability.":p.cluster==="darjeeling"&&p.stops.some(s=>["Gangtok","Lachung","Zuluk region"].includes(s.name))?"Some Sikkim areas require restricted-area permits, and access depends on nationality, route and conditions. Confirm with a registered local operator before booking.":"Check applicable entry and activity rules, local opening hours, weather and transport before confirming."
 const faqs=[
  ["What is special about the "+p.name+" itinerary?",p.angle+" Highlights: "+p.highlights.join("; ")+"."],
  ["How many days should I allow?",p.nights+" nights and "+p.days+" days are planned for the regional land itinerary. Allow extra time for origin travel and any gateway buffer. The suggested overnight route is "+p.stops.map(s=>s.name+" ("+s.nights+"N)").join(", ")+"."],
  ["How do I reach the starting point from "+(p.origin?.city??"my city")+"?",p.originAdvice??("The usual regional gateway is "+p.gateway+". Share your departure city so we can check suitable air or rail connections. Direct services and through fares cannot be guaranteed.")],
  ["When is the best time for this trip?",p.season+". "+p.caveat+"."],
  ["Can meals, accommodation and pace be customised?","Yes. Tell us your preferred comfort level, group size, any dietary requirements including Jain or vegetarian meals, and mobility needs. We confirm specific facilities and meal arrangements with providers before quoting."],
  ["Are permits and activities guaranteed?",permitText+" Availability is reconfirmed before any booking."],
  ["What does the holiday package cost?","The final price depends on travel dates, occupancy, vehicle, hotel category and activities. Request an itemised quote before paying. No live rate or availability is advertised on this page."],
  ["How do I book or change this package?","Request a written quotation by WhatsApp. Review rates, the final itinerary, inclusions, supplier availability and cancellation terms before accepting."]
 ]
 const schema=[{"@context":"https://schema.org","@type":"TouristTrip",name:p.name,url,description:p.description,image:photos.map(x=>x.src),provider:{"@id":SITE_URL+"/#operator"},touristType:p.audience,...(p.origin?{tripOrigin:{"@type":"Place",name:p.origin.city}}:{}),itinerary:{"@type":"ItemList",itemListElement:p.stops.map((s,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Place",name:s.name}}))}},
 {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Holiday Packages","/packages"],...(p.origin?[["South India Holidays","/packages/south-india"]]:[]),[p.name,path]].map(([name,route],i)=>({"@type":"ListItem",position:i+1,name,item:SITE_URL+route}))},
 {"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}]
 return <main id="content" className="package-product">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <div className="pcat-wrap pcat-product-head">
   <nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/packages">Holiday Packages</a><span>›</span>{p.origin?<a href="/packages/south-india">South India Holidays</a>:<a href={"/packages?region="+p.cluster}>{p.region}</a>}</nav>
   <span className="pcat-eyebrow pcat-dark">{p.region} · {p.id} · {p.origin?"From "+p.origin.city:"Tailor-made"}</span>
   <h1>{p.name}</h1><p className="pcat-lead">{p.angle}</p>
   <div className="pcat-product-meta"><span><CalendarDays size={17}/>{p.nights} nights · {p.days} days</span><span><Users size={17}/>{p.audience}</span><span><MapPin size={17}/>{p.origin?p.origin.city+" → ":""}{p.gateway}</span></div>
   <div className="pcat-gallery">
    {photos.map((img,i)=><figure key={img.src+i}><img src={img.src} srcSet={srcSet(img.src)} sizes={i===0?"(max-width:760px) 92vw, 60vw":"(max-width:760px) 46vw, 30vw"} alt={img.alt} width={1600} height={960} loading={i===0?"eager":"lazy"} fetchPriority={i===0?"high":"auto"}/></figure>)}
    <span className="pcat-gallery-note">Regional scenery · illustrative</span>
   </div>
   <div className="pcat-jump"><a href="#overview">Overview</a><a href="#itinerary">Itinerary</a><a href="#inclusions">Inclusions</a><a href="#travel">Travel essentials</a><a href="#faqs">FAQs</a></div>
  </div>
  <div className="pcat-wrap pcat-detail-layout">
   <div className="pcat-detail-main">
    <section className="pcat-section" id="overview"><span className="label">The experience</span><h2>{p.hook}</h2><p>{p.angle} This {p.days}-day journey is designed for {p.audience.toLowerCase()} and covers {p.stops.map(s=>s.name).join(" → ")}. Choose the right accommodation, vehicle and pace in a written quote.</p>
    <div className="pcat-highlight-grid">{p.highlights.map((h,i)=><div key={h}><MountainSnow aria-hidden size={22}/><b>Experience {i+1}</b><span>{h}</span></div>)}</div>
    {p.origin&&<div className="pcat-origin-info"><h3>Getting there from {p.origin.city}</h3><p>{p.originAdvice} Air and rail options, dates, terminal transfers and actual ticket costs are confirmed separately. Plan additional transit time outside the {p.nights}-night land holiday.</p><p>Airport departure planning: {p.origin.airport}. South Indian-style meals, regional-language assistance and room preferences can be requested and confirmed before booking.</p>{p.parentSlug&&<a className="pcat-detail-link" href={"/packages/"+p.parentSlug}>Compare the regional land itinerary <ArrowUpRight size={15}/></a>}</div>}
    <h3>Overnight route</h3><div className="pcat-stops">{p.stops.map((s,i)=><div key={i}><b>{s.nights}N</b><span>{s.name}</span></div>)}</div>
    </section>
    <section className="pcat-section" id="itinerary"><span className="label">Day-by-day</span><h2>Your suggested itinerary</h2><p>Arrival and return dates are illustrative. Drives, rail, ferry and activity schedules may shift based on confirmed bookings.</p>
      <ol className="pcat-timeline">{p.itinerary.map(d=><li key={d.day}><div className="pcat-day">Day {d.day}</div><div><h3>{d.title}</h3><p>{d.text}</p>{d.overnight&&<small>Overnight: {d.overnight}</small>}</div></li>)}</ol>
    </section>
    <section className="pcat-section" id="inclusions"><span className="label">No surprises</span><h2>What's included in the quote?</h2><p>These are proposed package components, not a promise of prebooked services. Your final written quotation defines exactly what is included.</p><div className="pcat-inclusions"><div><h3>Can be included</h3><ul>{includes.map(x=><li key={x}><Check aria-hidden size={18}/>{x}</li>)}</ul></div><div><h3>Usually excluded</h3><ul>{excludes.map(x=><li key={x}><X aria-hidden size={18}/>{x}</li>)}</ul></div></div></section>
    <section className="pcat-section" id="travel"><span className="label">Before you travel</span><h2>Plan with confidence.</h2><div className="pcat-info-grid"><div><CalendarDays size={22}/><h3>Best season</h3><p>{p.season}. {p.caveat}.</p></div><div><Bus size={22}/><h3>How to reach</h3><p>Travel starts at {p.gateway}; separate travel from your home city can be quoted. Plan daylight mountain drives and safe transfer buffers.</p></div><div><CircleHelp size={22}/><h3>Permits &amp; access</h3><p>{permitText}</p></div><div><Users size={22}/><h3>Who it's for</h3><p>{p.audience}. Share age, walking comfort, food preferences and room requirements before confirming.</p></div></div>
    <p className="pcat-resource">Current travel guidance: {officialGuidance[p.cluster].map(([label,link],i)=><span key={link}>{i>0?" · ":""}<a href={link} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p>
    {dests.length>0&&<><h3>Explore the places on your route</h3><div className="pcat-destlinks">{dests.map(d=><a key={d.slug} href={"/destinations/"+d.slug}>{d.name} travel guide <ArrowUpRight size={15}/></a>)}</div></>}
    </section>
    <section className="pcat-section" id="faqs"><span className="label">Good to know</span><h2>Frequently asked questions</h2>{faqs.map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
   </div>
   <aside className="pcat-booking" id="quote"><span className="pcat-eyebrow pcat-dark">Personalised estimate</span><h2>Price on request</h2><p>{p.nights} nights · {p.days} days. Tell us your dates and preferences for an itemised quotation.</p><PackageQuote topic={p.name+" ("+p.id+", "+p.days+" days)"} departure={p.origin?.city}/><noscript><a className="pill" href={chat}>Ask for a quote on WhatsApp ↗</a></noscript><div className="pcat-book-note"><Check size={16}/>Custom routes &amp; stay options<br/><Check size={16}/>Written quote before payment</div></aside>
  </div>
  <section className="pcat-wrap pcat-section pcat-related"><span className="label">Keep exploring</span><h2>More trips you may like</h2><div className="pcat-grid">{relatedPackages(p).map(other=><PackageCard p={other} key={other.id}/>)}</div><a className="pcat-detail-link" href={p.origin?"/packages/south-india":"/packages"}>{p.origin?"All 100 South India holidays":"All 100 holiday packages"} <ArrowUpRight size={16}/></a></section>
  <div className="mbar pcat-mobile"><div><small>{p.nights}N / {p.days}D · Tailor-made</small><b>Price on request</b></div><a className="pill" href="#quote"><MessageCircle size={18}/>Get quote</a></div>
 {p.slug === "meghalaya-food-and-photography" && <section className="route-note"><h2>Planning a market shoot</h2><p>Ask your guide to arrange permission before photographing stallholders. Keep a written list of ingredients to avoid and check whether tastings are included. A covered market makes a useful backup when rain obscures the plateau.</p></section>}
    {p.slug === "dirang-sangti-valley-slow-escape" && <section className="route-note"><h2>A slower day in Sangti</h2><p>Leave a morning free for the valley from Dirang. Ask your host about local paths and river conditions before setting out. Confirm whether the car stays for the walk or returns at a set time.</p></section>}
  </main>
}
