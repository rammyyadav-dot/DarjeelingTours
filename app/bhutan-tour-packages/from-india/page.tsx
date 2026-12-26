import { metadata as pageMetadata, sections } from "@/lib/metadata"
import { BHUTAN_HUB, BHUTAN_INDIA_HUB, BHUTAN_ENTRY, BHUTAN_SDF, BHUTAN_GUIDE, BHUTAN_GUIDANCE, bhutanPhoto, bhutanIndiaOrigins, indiaBhutanProducts, bhutanPath } from "@/lib/bhutan-holidays"
import { SITE_URL } from "@/lib/site"
import { Globe2, MountainSnow, ShieldCheck, ArrowUpRight, MapPin } from "lucide-react"
import BhutanCatalogue from "../catalogue"
import "../../packages/packages.css"

const meta=sections["bhutan-from-india"]
export const metadata=pageMetadata(BHUTAN_INDIA_HUB,"bhutan-from-india",meta.title,meta.description,meta.tags,meta.heading)
export default function Page(){
 const hero=bhutanPhoto("punakhavalley")
 const schema=[{"@context":"https://schema.org","@type":"CollectionPage",name:meta.heading,url:SITE_URL+BHUTAN_INDIA_HUB,description:meta.description,mainEntity:{"@type":"ItemList",numberOfItems:indiaBhutanProducts.length,itemListElement:indiaBhutanProducts.map((p,i)=>({"@type":"ListItem",position:i+1,url:SITE_URL+bhutanPath(p),name:p.name}))}},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Bhutan tour packages",BHUTAN_HUB],["Bhutan from India",BHUTAN_INDIA_HUB]].map(([name,path],i)=>({"@type":"ListItem",position:i+1,name,item:SITE_URL+path}))}]
 return <main id="content" className="package-collection">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <section className="pcat-hero">
   <img src={hero.src} srcSet={hero.srcSet} alt={hero.alt} sizes="100vw" width={1600} height={1000} fetchPriority="high"/>
   <div className="pcat-hero-copy"><span className="pcat-eyebrow">Darjeeling Tours · Bhutan departures from India</span><h1>Bhutan holidays from India.</h1><p>From your city to the Himalayas. Choose 100 tailor-made family, premium, pilgrimage, nature and adventure holidays from Surat, Mumbai, Ahmedabad, Bengaluru and 16 other Indian cities, including Siliguri.</p><a className="pill warm" href="#browse">Find your Bhutan holiday <ArrowUpRight size={18}/></a></div>
  </section>
  <div className="pcat-wrap">
   <nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href={BHUTAN_HUB}>Bhutan tour packages</a><span>›</span><span>From India</span></nav>
   <div className="pcat-facts"><div><MapPin size={27}/><b>20 departure cities</b><span>Five curated routes from each city</span></div><div><MountainSnow size={27}/><b>100 personalised holidays</b><span>Day-by-day programmes and destination images</span></div><div><ShieldCheck size={27}/><b>INR quote, your way</b><span>Land-only or separately itemised travel</span></div></div>
   <section className="pcat-intro"><span className="label">Choose your departure</span><h2>Popular Bhutan holiday styles, made personal.</h2><p>Browse our city-specific itineraries informed by published Bhutan travel offerings. Compare Paro, Thimphu and Punakha heritage tours, Tiger’s Nest and Buddhist pilgrimage, private honeymoon trips, Gangtey nature, family escapes and guided treks. Choose Paro air arrivals or selected overland border programmes. These are curated recommendations rather than audited booking ranks. Every programme starts in Bhutan; flights or other India transport, availability and rates are confirmed separately.</p></section>
   <div className="pcat-hub-links"><div>{bhutanIndiaOrigins.map(o=>{const p=indiaBhutanProducts.find(p=>p.origin?.city===o.city)!;return <a href={bhutanPath(p)} key={o.city}>From {o.city} <ArrowUpRight size={14}/></a>})}</div></div>
   <BhutanCatalogue india/>
   <section className="pcat-section"><span className="label">India–Bhutan travel essentials</span><h2>Plan your departure with confidence.</h2><div className="pcat-info-grid">
     <div><h3>What is included in the itinerary?</h3><p>Each trip lists the Bhutan land programme, overnight stops, optional experiences, fitness and season considerations, and proposed inclusions. Transport from your city is quoted separately unless listed in your final quote.</p></div>
     <div><h3>Visa and documents for Indians</h3><p>{BHUTAN_ENTRY}</p><a href="https://bhutan.travel/visa" className="pcat-detail-link" target="_blank" rel="noopener noreferrer">Bhutan Tourism: official entry rules ↗</a></div>
     <div><h3>Flight, road or rail connections</h3><p>Most programmes use Paro airport (PBH); selected overland tours use Phuentsholing. Compare through flights or connections by air to Bagdogra or rail to NJP, then a separately arranged border transfer. Do not assume a direct flight or include India transit days in the advertised land duration.</p></div>
     <div><h3>Bhutan SDF for Indian travellers</h3><p>{BHUTAN_SDF}</p></div><div><h3>How much does a Bhutan holiday cost?</h3><p>Request an itemised INR quotation based on your dates, group size, room preference, visas or permits if applicable, optional activities, guide, meals and transport. No package price or confirmed availability is advertised.</p></div>
     <div><h3>Best experience for your group</h3><p>Family and senior travellers may prefer the gentler Paro, Thimphu and Punakha circuits; pilgrimage and nature trips have site-specific access rules. {BHUTAN_GUIDE}</p></div>
     <div><h3>Tailor meals and language</h3><p>Ask for Jain, Gujarati, vegetarian or other meal requests, guides in your preferred language, separate rooms, accessible transport and agreed rest periods. All special arrangements need confirmation.</p></div>
   </div><p className="pcat-resource">Official planning resources: {BHUTAN_GUIDANCE.map(([label,url],i)=><span key={url}>{i?" · ":""}<a href={url} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p><p className="pcat-resource">Photo: <a href={hero.source} target="_blank" rel="noopener noreferrer">{hero.alt} on Unsplash</a>, regional illustrative scenery.</p><a className="pcat-detail-link" href={BHUTAN_HUB}><Globe2 size={18}/> Compare the 100 global Bhutan programmes <ArrowUpRight size={16}/></a></section>
  </div>
 </main>
}
