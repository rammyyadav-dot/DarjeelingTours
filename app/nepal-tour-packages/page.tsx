import { sectionMetadata } from "@/lib/metadata"
import { NEPAL_GUIDANCE, NEPAL_INDIA_HUB, nepalPhoto } from "@/lib/nepal-holidays"
import { Globe2, MountainSnow, ShieldCheck, ArrowUpRight } from "lucide-react"
import NepalCatalogue from "./catalogue"
import "../packages/packages.css"

export const metadata=sectionMetadata("nepal-tour-packages")
export default function Page(){
 const hero=nepalPhoto("everest")
 return <main id="content" className="package-collection">
  <section className="pcat-hero">
   <img src={hero.src} srcSet={hero.srcSet} alt={hero.alt} sizes="100vw" width={1600} height={1000} fetchPriority="high"/>
   <div className="pcat-hero-copy"><span className="pcat-eyebrow">Darjeeling Tours · Himalayan journeys</span><h1>Nepal tour packages.</h1><p>Beyond the ordinary: 200 tailor-made Nepal holidays, including 100 departure editions for Indian travellers. From Kathmandu's living heritage and Pokhara's lakes to Himalayan trekking, wildlife sanctuaries and the sacred gardens of Lumbini.</p><a className="pill warm" href="#browse">Discover Nepal holidays <ArrowUpRight size={18}/></a></div>
  </section>
  <div className="pcat-wrap">
   <div className="pcat-facts"><div><MountainSnow size={27}/><b>200 holiday products</b><span>From short escapes to extended expeditions</span></div><div><Globe2 size={27}/><b>Global travellers welcome</b><span>Arrive via Kathmandu, transport quoted separately</span></div><div><ShieldCheck size={27}/><b>Tailor-made written quotes</b><span>Guides, permits and availability reconfirmed</span></div></div>
   <section className="pcat-intro"><span className="label">Explore by experience</span><h2>Find your Nepal holiday</h2><p>Choose from classic cultural circuits, premium private journeys, family tours, trekking routes, lowland wildlife and pilgrimage experiences. Our recommended selection reflects widely offered tourism experiences, not an audited global booking ranking. All plans are illustrative and customisable.</p></section>
   <section className="pcat-section nepal-india-promo"><span className="label">Departing from India?</span><h2>Find a Nepal trip from your city.</h2><p>100 tailored Nepal holidays from 20 Indian markets, including Surat, Ahmedabad, Mumbai, Pune, New Delhi, Bengaluru and Chennai. Compare flights, INR quotations and India-specific travel guidance.</p><a className="pill" href={NEPAL_INDIA_HUB}>Explore Nepal from India <ArrowUpRight size={18}/></a></section>
   <p><a className="pcat-detail-link" href="/pokhara-tour-packages">Pokhara tour packages and travel guides <ArrowUpRight size={16}/></a></p>
   <NepalCatalogue/>
   <section className="pcat-section"><span className="label">Travel essentials</span><h2>Plan your Himalayan journey</h2><div className="pcat-info-grid">
     <div><h3>Arrival & transport</h3><p>Most itineraries begin and end in Kathmandu (KTM). Domestic flights, mountain roads and border connections depend on schedules and conditions. Tell us your origin and citizenship for route-specific help.</p></div>
     <div><h3>Best time to travel</h3><p>Spring and autumn are generally popular for trekking. City and lowland trips can suit other months; altitude, snow, monsoon and flight disruption affect route availability.</p></div>
     <div><h3>Guides & permits</h3><p>Confirm Nepal entry rules, licensed guides, applicable TIMS, park entry and restricted-area permits for your particular route and nationality.</p></div>
     <div><h3>Request a personalised quote</h3><p>Choose hotels or appropriate mountain lodges, group size, language, activity options and preferred quotation currency. Every itinerary depends on actual supplier availability.</p></div>
   </div><p className="pcat-resource">Official planning resources: {NEPAL_GUIDANCE.map(([label,url],i)=><span key={url}>{i?" · ":""}<a href={url} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p><p className="pcat-resource">Photo: <a href={hero.source} target="_blank" rel="noopener noreferrer">{hero.alt} on Unsplash</a>, regional illustrative scenery.</p><a className="pcat-detail-link" href="/international">Explore more Himalayan journeys <ArrowUpRight size={16}/></a></section>
  </div>
 </main>
}
