import { notFound } from "next/navigation"
import { Users,MapPin,MountainSnow,Check,X,MessageCircle,ArrowUpRight,ShieldAlert } from "lucide-react"
import { metadata } from "@/lib/metadata"
import { SITE_URL } from "@/lib/site"
import { KAILASH_HUB,KAILASH_INDIA_HUB,KAILASH_GUIDANCE,MEA_STATUS,LEGAL,ALTITUDE,ROAD_STATUS,AERIAL_STATUS,allKailashProducts,kailashBySlug,kailashPath,kailashShareKey,kailashGallery,kailashCategory,relatedKailash,kailashFaqs,kailashCaution,statusLabel,kailashQuoteParts,kailashIsInfo } from "@/lib/kailash-holidays"
import { wa } from "@/lib/whatsapp"
import KailashCard from "../kailash-card"
import KailashQuote from "../kailash-quote"
import "../../packages/packages.css"

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export const generateStaticParams=()=>allKailashProducts.map(p=>({slug:p.slug}))
export async function generateMetadata({params}:Props){
 const p=kailashBySlug((await params).slug)
 return p?metadata(kailashPath(p),kailashShareKey(p),p.seoTitle,p.description,[p.name,"Kailash Mansarovar Yatra",p.mode,p.status,p.origin?.city||p.gateway,"Kailash route permits"],p.name+" | Darjeeling Tours"):{}
}
export default async function KailashProductPage({params}:Props){
 const p=kailashBySlug((await params).slug);if(!p)notFound()
 const path=kailashPath(p),url=SITE_URL+path,photos=kailashGallery(p),faqs=kailashFaqs(p),info=kailashIsInfo(p)
 const primary=info?{"@context":"https://schema.org","@type":"WebPage",name:p.name,url,description:p.description,about:p.mode,image:photos.map(x=>x.src)}:{"@context":"https://schema.org","@type":"TouristTrip",name:p.name,url,description:p.description,image:photos.map(x=>x.src),provider:{"@id":SITE_URL+"/#operator"},touristType:p.audience,tripOrigin:{"@type":"Place",name:p.gateway},itinerary:{"@type":"ItemList",itemListElement:p.stages.map((s,i)=>({"@type":"ListItem",position:i+1,name:s.title,description:s.detail}))}}
 const schema=[primary,{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Kailash Mansarovar Yatra",KAILASH_HUB],...(p.origin?[["From India",KAILASH_INDIA_HUB]]:[]),[p.name,path]].map(([name,route],i)=>({"@type":"ListItem",position:i+1,name,item:SITE_URL+route}))},{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}]
 const fallback=wa(`Hello Darjeeling Tours, please advise on ${p.name} (${p.id}). Plan: ${p.mode}. Departure city: ${p.origin?.city||"to confirm"}. Please confirm eligibility and route availability; this is an enquiry only.`)
 return <main id="content" className="package-product kailash-product">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <div className="pcat-wrap pcat-product-head">
   <nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href={KAILASH_HUB}>Kailash Mansarovar Yatra</a><span>›</span>{p.origin&&<><a href={KAILASH_INDIA_HUB}>From India</a><span>›</span></>}<span>{kailashCategory(p)}</span></nav>
   <span className="pcat-eyebrow pcat-dark">Pilgrimage planning · {p.id} · {kailashCategory(p)}</span><h1>{p.name}</h1><p className="pcat-lead">{p.intro}</p>
   <div className="pcat-product-meta"><span><ShieldAlert size={17}/>{statusLabel(p)}</span><span><Users size={17}/>{p.audience}</span><span><MapPin size={17}/>{p.origin?`From ${p.origin.city} · via ${p.gateway}`:p.gateway}</span><span><MountainSnow size={17}/>{p.pace}</span></div>
   <div className="pcat-info-grid"><div><h3>{p.mode}</h3><p>{p.window}. No fixed dates or confirmed bookings advertised.</p></div><div><h3>Verify before travel</h3><p>{kailashCaution(p)}</p></div></div>
   <div className={"pcat-gallery"+(photos.length===2?" pcat-gallery-duo":"")}>{photos.map((img,i)=><figure key={img.source}><img src={img.src} srcSet={img.srcSet} sizes={i===0?"(max-width:760px) 92vw, 60vw":"(max-width:760px) 46vw, 30vw"} alt={img.alt} width={1600} height={1000} loading={i===0?"eager":"lazy"} fetchPriority={i===0?"high":"auto"}/></figure>)}<span className="pcat-gallery-note">Destination or regional illustrative scenery · not proof of access</span></div>
   <div className="pcat-jump"><a href="#overview">Overview</a><a href="#itinerary">Programme stages</a><a href="#inclusions">What to quote</a><a href="#travel">Safety & entry</a><a href="#faqs">FAQs</a></div>
  </div>
  <div className="pcat-wrap pcat-detail-layout">
   <div className="pcat-detail-main">
    <section className="pcat-section" id="overview"><span className="label">Your pilgrimage, responsibly planned</span><h2>{p.region}</h2><p>{p.intro}</p>
     <div className="pcat-info-grid"><div><h3>What makes this plan distinct?</h3><p>{p.focus}.</p></div><div><h3>Gateway and land programme</h3><p>{p.gateway}. {p.mode}. {p.window}. Separate travel to the gateway and any extra transit or rest are not included unless quoted.</p></div></div>
     {p.origin&&<div className="pcat-info-grid"><div><h3>Travel from {p.origin.city}</h3><p>{p.origin.connection} {p.origin.preferences}</p></div><div><h3>Your city-specific planning</h3><p>{p.bespoke}.</p></div></div>}
    </section>
    <section className="pcat-section" id="itinerary"><span className="label">Programme and route</span><h2>Day-by-day gateway plan & flexible pilgrimage stages</h2><p>Illustrative preparation sequence only. High-altitude stages are deliberately not assigned fixed calendar days, sleeping altitudes or guaranteed overnight locations. The authorized operator and a clinician must approve a conservative staged plan; add days, delay, descend or abandon unsafe routes. No itinerary is a confirmed departure.</p>
      <ol className="pcat-timeline">{p.stages.map((s,i)=><li key={i}><div className="pcat-day">{s.time}</div><div><h3>{s.title}</h3><p><b>{s.location}</b></p><p>{s.detail}</p></div></li>)}</ol>
    </section>
    <section className="pcat-section" id="inclusions"><span className="label">Transparent arrangements</span><h2>{info?"What can be discussed?":"What can be included in a written enquiry?"}</h2><p>Do not pay for unverified departures. Request a detailed written breakdown from authorized suppliers and reconfirm actual availability, route permits, cancellation/refund policies and obligations before acceptance.</p>
      <div className="pcat-inclusions"><div><h3>Proposed planning items</h3><ul>{kailashQuoteParts(p).map(x=><li key={x}><Check size={18} aria-hidden/>{x}</li>)}</ul></div><div><h3>Never assumed included</h3><ul>{["Flights or transit outside the confirmed route, visa and permit charges, official government fees, personal expenses and unlisted meals.","Emergency medical treatment, rescue, evacuation, insurance or delay costs unless specifically covered in writing.","Guaranteed official selection, religious ceremonies, mountain visibility, complete parikrama or confirmed dates."].map(x=><li key={x}><X size={18} aria-hidden/>{x}</li>)}</ul></div></div>
    </section>
    <section className="pcat-section" id="travel"><span className="label">Verification before payment</span><h2>Know before you go.</h2>
      <div className="pcat-info-grid"><div><h3>Current route status</h3><p>{kailashCaution(p)}</p></div><div><h3>Official Government of India routes</h3><p>{MEA_STATUS}</p><a className="pcat-detail-link" href="https://kmy.gov.in/" target="_blank" rel="noopener noreferrer">Official KMY portal ↗</a></div>
       {p.category==="aerial"?<div><h3>Viewing-only flight</h3><p>{AERIAL_STATUS}</p></div>:p.status==="alternative"&&!p.region.includes("Kumaon")?<div><h3>Separate lower-altitude pilgrimage</h3><p>No Tibet entry or high-altitude Kailash route is part of this alternative. Confirm individual mobility and access.</p></div>:<div><h3>High-altitude risks</h3><p>{ALTITUDE}</p></div>}
       {p.status==="held"?<div><h3>Overland crossing restriction</h3><p>{ROAD_STATUS}</p></div>:p.status==="official"||p.status==="alternative"||p.category==="aerial"?<div><h3>Documentation and transport</h3><p>Check citizenship-specific travel rules, applicable documents and accessible transport with official authorities and verified operators.</p></div>:<div><h3>Visa, Tibet permit & entry</h3><p>{LEGAL}</p></div>}
      </div>
      <p className="pcat-resource">Official guidance: {KAILASH_GUIDANCE.map(([label,link],i)=><span key={link}>{i?" · ":""}<a href={link} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p>
      <p className="pcat-resource">Regional images: {photos.map((img,i)=><span key={img.source}>{i?" · ":""}<a href={img.source} target="_blank" rel="noopener noreferrer">{img.alt} (Unsplash)</a></span>)}</p>
    </section>
    <section className="pcat-section" id="faqs"><span className="label">Answers before deciding</span><h2>Frequently asked questions</h2>{faqs.map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
   </div>
   <aside className="pcat-booking" id="quote"><span className="pcat-eyebrow pcat-dark">No confirmed availability</span><h2>{p.status==="held"?"Route on hold":p.status==="official"?"Official logistics only":"Request a plan"}</h2><p>{p.status==="held"?"We are not taking deposits or road-route reservations. Ask about viable alternatives.":p.status==="official"?"Government applications are made directly through the official portal. We can discuss separate domestic transfers and lodging only.":"Tell us your departure and citizenship. We will first check route eligibility, authorized providers, safety and permit requirements; no rates or departures are confirmed."}</p>{p.status==="official"&&<p><a className="pill" href="https://kmy.gov.in/" target="_blank" rel="noopener noreferrer">Government portal ↗</a></p>}<KailashQuote name={p.name} id={p.id} departureCity={p.origin?.city} mode={p.mode} status={p.status}/><noscript><a className="pill" href={fallback}>Request planning advice on WhatsApp ↗</a></noscript><div className="pcat-book-note"><Check size={16}/>No official seat guarantee<br/><Check size={16}/>Permissions before departure</div></aside>
  </div>
  <section className="pcat-wrap pcat-section pcat-related"><span className="label">Compare your options</span><h2>{p.origin?`More pilgrimage plans from ${p.origin.city}`:"More related pilgrimage plans"}</h2><div className="pcat-grid">{relatedKailash(p).map(other=><KailashCard key={other.id} p={other}/>)}</div><a href={p.origin?KAILASH_INDIA_HUB:KAILASH_HUB} className="pcat-detail-link">{p.origin?"All 100 India departure plans":"All Kailash planning options"} <ArrowUpRight size={16}/></a>{p.baseSlug&&<p><a href={KAILASH_HUB+"/"+p.baseSlug} className="pcat-detail-link">Compare the source route enquiry <ArrowUpRight size={16}/></a></p>}</section>
  <div className="mbar pcat-mobile"><div><small>{statusLabel(p)}</small><b>{p.status==="held"?"Not bookable":"Planning only"}</b></div><a className="pill" href="#quote"><MessageCircle size={18}/>Enquire</a></div>
 </main>
}
