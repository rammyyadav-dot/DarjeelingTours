import Catalogue from "../catalogue"
import { sectionMetadata } from "@/lib/metadata"
import { packagePhotos } from "@/lib/packages-catalogue"
import { southProducts, southOrigins } from "@/lib/south-holidays"
import { srcSet } from "@/lib/images"
import { ArrowDown, ArrowUpRight, Compass, MapPin, CalendarDays } from "lucide-react"
import "../packages.css"

export const metadata=sectionMetadata("south-holiday-collection")
export default function SouthIndiaHolidays(){
 const hero=packagePhotos(southProducts[0],2000)[0]
 return <main id="content" className="package-collection">
  <section className="pcat-hero">
   {hero&&<img src={hero.src} srcSet={srcSet(hero.src)} sizes="100vw" alt={hero.alt} fetchPriority="high" width={2000} height={850}/>}
   <div className="pcat-hero-copy"><span className="pcat-eyebrow">South India · tailor-made holidays</span><h1>Northeast escapes from your city.</h1><p>Discover 100 Darjeeling, Assam, Meghalaya, Tripura and Northeast journeys from Chennai, Bengaluru, Hyderabad and 17 more South Indian cities.</p><a className="pill" href="#browse">Find your departure city <ArrowDown size={17}/></a></div>
  </section>
  <section className="pcat-wrap">
   <nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/packages">Holiday packages</a><span>›</span><span>South India</span></nav>
   <div className="pcat-facts"><div><Compass size={22}/><b>100 tailor-made trips</b><span>Five destination collections</span></div><div><MapPin size={22}/><b>20 departure cities</b><span>Five southern states</span></div><div><CalendarDays size={22}/><b>Flexible quotation</b><span>Origin travel and land arrangements</span></div></div>
   <div className="pcat-intro"><span className="label">Explore from home</span><h2>From the South to the Northeast.</h2><p>Compare private family holidays, honeymoon escapes, tea-estate stays, wildlife expeditions, heritage circuits and premium multi-state tours. Every product includes its departure city in the title, a region-specific itinerary and practical gateway guidance. Flights and trains are not automatically included; tell us your dates and receive a written itemised estimate.</p></div>
   <div className="pcat-city-shortcuts" aria-label="Priority departure cities">{southOrigins.filter(o=>o.priority).map(o=><a key={o.city} href={"/packages/south-india?from="+encodeURIComponent(o.city)+"#browse"}>{o.city} holidays <ArrowUpRight size={14}/></a>)}</div>
   <Catalogue south/>
   <section className="pcat-section pcat-hub-links"><h2>Explore more regional holidays</h2><p>Prefer to start directly in the region? Explore the original tailor-made holiday catalogue and local guides.</p><div><a href="/packages">All original holiday packages <ArrowUpRight size={16}/></a><a href="/holidays">Holidays by departure city <ArrowUpRight size={16}/></a><a href="/destinations?state=Tripura">Tripura destinations <ArrowUpRight size={16}/></a><a href="/assam-kaziranga-tours">Assam &amp; Kaziranga <ArrowUpRight size={16}/></a></div></section>
  </section>
 </main>
}
