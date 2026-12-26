import { metadata as pageMetadata, sections } from "@/lib/metadata"
import { NEPAL_HUB, NEPAL_INDIA_HUB, INDIA_ENTRY, NEPAL_GUIDANCE, nepalPhoto, nepalIndiaOrigins, indiaNepalProducts, nepalPath } from "@/lib/nepal-holidays"
import { SITE_URL } from "@/lib/site"
import { Globe2, MountainSnow, ShieldCheck, ArrowUpRight, MapPin } from "lucide-react"
import NepalCatalogue from "../catalogue"
import "../../packages/packages.css"

const meta=sections["nepal-from-india"]
export const metadata=pageMetadata(NEPAL_INDIA_HUB,"nepal-from-india",meta.title,meta.description,meta.tags,meta.heading)
export default function Page(){
 const hero=nepalPhoto("pokhara")
 const schema=[{"@context":"https://schema.org","@type":"CollectionPage",name:meta.heading,url:SITE_URL+NEPAL_INDIA_HUB,description:meta.description,mainEntity:{"@type":"ItemList",numberOfItems:indiaNepalProducts.length,itemListElement:indiaNepalProducts.map((p,i)=>({"@type":"ListItem",position:i+1,url:SITE_URL+nepalPath(p),name:p.name}))}},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Nepal tour packages",NEPAL_HUB],["Nepal from India",NEPAL_INDIA_HUB]].map(([name,path],i)=>({"@type":"ListItem",position:i+1,name,item:SITE_URL+path}))}]
 return <main id="content" className="package-collection">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <section className="pcat-hero">
   <img src={hero.src} srcSet={hero.srcSet} alt={hero.alt} sizes="100vw" width={1600} height={1000} fetchPriority="high"/>
   <div className="pcat-hero-copy"><span className="pcat-eyebrow">Darjeeling Tours · Nepal departures from India</span><h1>Nepal holidays from India.</h1><p>From your city to the Himalayas. Choose 100 tailor-made family, premium, pilgrimage, safari and adventure holidays from Surat, Mumbai, Ahmedabad, Bengaluru and 16 other Indian cities.</p><a className="pill warm" href="#browse">Find your Nepal holiday <ArrowUpRight size={18}/></a></div>
  </section>
  <div className="pcat-wrap">
   <nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href={NEPAL_HUB}>Nepal tour packages</a><span>›</span><span>From India</span></nav>
   <div className="pcat-facts"><div><MapPin size={27}/><b>20 departure cities</b><span>Five curated routes from each city</span></div><div><MountainSnow size={27}/><b>100 personalised holidays</b><span>Day-by-day programmes and destination images</span></div><div><ShieldCheck size={27}/><b>INR quote, your way</b><span>Land-only or separately itemised travel</span></div></div>
   <section className="pcat-intro"><span className="label">Choose your departure</span><h2>Popular Nepal holiday styles, made personal.</h2><p>Browse our city-specific itineraries informed by published Nepal travel offerings. Compare Kathmandu and Pokhara sightseeing, Muktinath and Pashupatinath pilgrimage, private honeymoon trips, Chitwan wildlife, family escapes and guided treks. These are curated recommendations rather than audited booking ranks. Every programme starts in Nepal; flights or other India transport, availability and rates are confirmed separately.</p></section>
   <div className="pcat-hub-links"><div>{nepalIndiaOrigins.map(o=>{const p=indiaNepalProducts.find(p=>p.origin?.city===o.city)!;return <a href={nepalPath(p)} key={o.city}>From {o.city} <ArrowUpRight size={14}/></a>})}</div></div>
   <NepalCatalogue india/>
   <section className="pcat-section"><span className="label">India–Nepal travel essentials</span><h2>Plan your departure with confidence.</h2><div className="pcat-info-grid">
     <div><h3>What is included in the itinerary?</h3><p>Each trip lists the Nepal land programme, overnight stops, optional experiences, fitness and season considerations, and proposed inclusions. Transport from your city is quoted separately unless listed in your final quote.</p></div>
     <div><h3>Visa and documents for Indians</h3><p>{INDIA_ENTRY}</p><a href="https://www.indembkathmandu.gov.in/valid-travel-documents" className="pcat-detail-link" target="_blank" rel="noopener noreferrer">Embassy of India travel advice ↗</a></div>
     <div><h3>Flight, road or rail connections</h3><p>Most programmes use Kathmandu airport (KTM). Depending on your city, compare through flights, a separately timed origin transfer or a bespoke permitted border itinerary. Do not assume a direct flight or include India transit days in the advertised land duration.</p></div>
     <div><h3>How much does a Nepal holiday cost?</h3><p>Request an itemised INR quotation based on your dates, group size, room preference, visas or permits if applicable, optional activities, guide, meals and transport. No package price or confirmed availability is advertised.</p></div>
     <div><h3>Best experience for your group</h3><p>Family and senior travellers may prefer Kathmandu and Pokhara; pilgrimage and wildlife trips have site-specific access requirements. Himalayan treks need licensed guides, appropriate permits, medical suitability and evacuation insurance.</p></div>
     <div><h3>Tailor meals and language</h3><p>Ask for Jain, Gujarati, vegetarian or other meal requests, guides in your preferred language, separate rooms, accessible transport and agreed rest periods. All special arrangements need confirmation.</p></div>
   </div><p className="pcat-resource">Official planning resources: {NEPAL_GUIDANCE.map(([label,url],i)=><span key={url}>{i?" · ":""}<a href={url} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p><p className="pcat-resource">Photo: <a href={hero.source} target="_blank" rel="noopener noreferrer">{hero.alt} on Unsplash</a>, regional illustrative scenery.</p><a className="pcat-detail-link" href={NEPAL_HUB}><Globe2 size={18}/> Compare the 100 global Nepal programmes <ArrowUpRight size={16}/></a></section>
  </div>
 </main>
}
