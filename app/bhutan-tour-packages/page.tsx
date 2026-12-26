import { sectionMetadata } from "@/lib/metadata"
import { BHUTAN_GUIDANCE, BHUTAN_ENTRY, BHUTAN_GUIDE, BHUTAN_SDF, BHUTAN_INDIA_HUB, bhutanPhoto } from "@/lib/bhutan-holidays"
import { Globe2, MountainSnow, ShieldCheck, ArrowUpRight } from "lucide-react"
import BhutanCatalogue from "./catalogue"
import "../packages/packages.css"

export const metadata=sectionMetadata("bhutan-tour-packages")
export default function Page(){
 const hero=bhutanPhoto("tiger")
 return <main id="content" className="package-collection">
  <section className="pcat-hero">
   <img src={hero.src} srcSet={hero.srcSet} alt={hero.alt} sizes="100vw" width={1600} height={1000} fetchPriority="high"/>
   <div className="pcat-hero-copy"><span className="pcat-eyebrow">Darjeeling Tours · Himalayan journeys</span><h1>Bhutan tour packages.</h1><p>Discover the Land of the Thunder Dragon: 200 tailor-made Bhutan holidays, including 100 India departures. From Paro’s Tiger’s Nest and Thimphu to Punakha, the Phobjikha wetlands and central Bhutan’s sacred valleys.</p><a className="pill warm" href="#browse">Discover Bhutan holidays <ArrowUpRight size={18}/></a></div>
  </section>
  <div className="pcat-wrap">
   <div className="pcat-facts"><div><MountainSnow size={27}/><b>200 holiday products</b><span>From short escapes to extended expeditions</span></div><div><Globe2 size={27}/><b>Global travellers welcome</b><span>Paro flights or Bhutan land-border arrivals</span></div><div><ShieldCheck size={27}/><b>Tailor-made written quotes</b><span>Guides, permits and availability reconfirmed</span></div></div>
   <section className="pcat-intro"><span className="label">Explore by experience</span><h2>Find your Bhutan holiday</h2><p>Choose from classic cultural circuits, premium private journeys, family tours, guided trekking routes, cranes, rural nature, Buddhist heritage and festivals. Our recommended selection reflects widely offered tourism experiences, not an audited global booking ranking. All plans are illustrative and customisable.</p></section>
   <section className="pcat-section nepal-india-promo"><span className="label">Departing from India?</span><h2>Find a Bhutan trip from your city.</h2><p>100 tailored Bhutan holidays from 20 Indian markets, including Surat, Ahmedabad, Mumbai, Pune, New Delhi, Bengaluru and Chennai. Compare flights, INR quotations and India-specific travel guidance.</p><a className="pill" href={BHUTAN_INDIA_HUB}>Explore Bhutan from India <ArrowUpRight size={18}/></a></section>
   <BhutanCatalogue/>
   <section className="pcat-section"><span className="label">Travel essentials</span><h2>Plan your Himalayan journey</h2><div className="pcat-info-grid">
     <div><h3>Arrival & transport</h3><p>Most itineraries begin and end at Paro (PBH); selected road tours start and end at Phuentsholing. Airport and India-side connections are separately quoted and schedules and accessibility require confirmation.</p></div>
     <div><h3>Best time to travel</h3><p>Spring and autumn are generally popular for trekking. City and lowland trips can suit other months; altitude, snow, monsoon and flight disruption affect route availability.</p></div>
     <div><h3>Guides & permits</h3><p>{BHUTAN_GUIDE}</p></div>
     <div><h3>Entry and sustainable development fee</h3><p>{BHUTAN_ENTRY}</p><p>{BHUTAN_SDF}</p></div><div><h3>Request a personalised quote</h3><p>Choose hotels or appropriate mountain lodges, group size, language, activity options and preferred quotation currency. Every itinerary depends on actual supplier availability.</p></div>
   </div><p className="pcat-resource">Official planning resources: {BHUTAN_GUIDANCE.map(([label,url],i)=><span key={url}>{i?" · ":""}<a href={url} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p><p className="pcat-resource">Photo: <a href={hero.source} target="_blank" rel="noopener noreferrer">{hero.alt} on Unsplash</a>, regional illustrative scenery.</p><a className="pcat-detail-link" href="/international">Explore more Himalayan journeys <ArrowUpRight size={16}/></a></section>
  </div>
 </main>
}
