import {metadata as pageMetadata,sections} from "@/lib/metadata"
import {HILL_HUB,HILL_INDIA_HUB,HILL_ENTRY,HILL_PERMITS,HILL_ROADS,HILL_GUIDANCE,hillPhoto,hillIndiaOrigins,indiaHillProducts,hillPath} from "@/lib/hill-holidays"
import {SITE_URL} from "@/lib/site"
import {MapPin,MountainSnow,ShieldCheck,ArrowUpRight} from "lucide-react"
import HillCatalogue from "../catalogue"
import "../../packages/packages.css"
const meta=sections["hill-from-india"]
export const metadata=pageMetadata(HILL_INDIA_HUB,"hill-from-india",meta.title,meta.description,meta.tags,meta.heading)
export default function Page(){
 const hero=hillPhoto("ridge")
 const schema=[{"@context":"https://schema.org","@type":"CollectionPage",name:meta.heading,url:SITE_URL+HILL_INDIA_HUB,description:meta.description,mainEntity:{"@type":"ItemList",numberOfItems:indiaHillProducts.length,itemListElement:indiaHillProducts.map((p,i)=>({"@type":"ListItem",position:i+1,url:SITE_URL+hillPath(p),name:p.name}))}},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home","/"],["Darjeeling & Sikkim",HILL_HUB],["From India",HILL_INDIA_HUB]].map(([name,path],i)=>({"@type":"ListItem",position:i+1,name,item:SITE_URL+path}))}]
 return <main id="content" className="package-collection">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
 <section className="pcat-hero"><img src={hero.src} srcSet={hero.srcSet} alt={hero.alt} sizes="100vw" width={1600} height={1000} fetchPriority="high"/><div className="pcat-hero-copy"><span className="pcat-eyebrow">Darjeeling Tours · Made for India</span><h1>Darjeeling &amp; Sikkim holidays from India.</h1><p>100 city-specific itineraries from Surat, Mumbai, Ahmedabad, Pune and 16 more Indian cities. Tea estates, mountain heritage, family retreats, scenic Sikkim and private tailor-made quotes.</p><a className="pill warm" href="#browse">Find your holiday <ArrowUpRight size={18}/></a></div></section>
 <div className="pcat-wrap"><nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href={HILL_HUB}>Darjeeling &amp; Sikkim</a><span>›</span><span>From India</span></nav>
 <div className="pcat-facts"><div><MapPin size={27}/><b>20 departure cities</b><span>Five tailored programmes per city</span></div><div><MountainSnow size={27}/><b>100 unique itineraries</b><span>Extra local experience in each city edition</span></div><div><ShieldCheck size={27}/><b>INR written quotes</b><span>Land-only or separately priced air/rail</span></div></div>
 <section className="pcat-intro"><span className="label">Choose your departure</span><h2>From your city to the hills.</h2><p>Filter the collection by city, trip type, pace and duration. Each programme has an extra full day of local sightseeing beyond its global counterpart, plus origin-specific travel and meal guidance. Departure cities are commercial market priorities, not an audited wealth or sales ranking.</p></section>
 <div className="pcat-hub-links"><div>{hillIndiaOrigins.map(o=>{const p=indiaHillProducts.find(p=>p.origin?.city===o.city)!;return <a href={hillPath(p)} key={o.city}>From {o.city} <ArrowUpRight size={14}/></a>})}</div></div>
 <HillCatalogue india/>
 <section className="pcat-section"><span className="label">Travel essentials</span><h2>Plan an enjoyable hill holiday.</h2><div className="pcat-info-grid"><div><h3>Bagdogra or NJP</h3><p>{HILL_ROADS} Origin transport is not part of the stated land duration.</p></div><div><h3>Entry rules</h3><p>{HILL_ENTRY}</p></div><div><h3>Mountain altitude and permits</h3><p>{HILL_PERMITS}</p></div><div><h3>INR quote, meals and language</h3><p>Share hotel category, group size, dates, language, meal needs and mobility preferences. Compare land-only with separately itemised flights or train travel, without promising live prices.</p></div></div><p className="pcat-resource">Official guidance: {HILL_GUIDANCE.map(([label,url],i)=><span key={url}>{i?" · ":""}<a href={url} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p><a className="pcat-detail-link" href={HILL_HUB}>Compare the 100 global programmes <ArrowUpRight size={16}/></a></section>
 </div></main>
}
