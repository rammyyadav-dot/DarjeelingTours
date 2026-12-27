import Catalogue from "./catalogue"
import { sectionMetadata } from "@/lib/metadata"
import { packagePhotos,packageCatalogue } from "@/lib/packages-catalogue"
import { srcSet } from "@/lib/images"
import { ArrowDown, ArrowUpRight, Compass, MapPin, CalendarDays } from "lucide-react"
import "./packages.css"

export const metadata=sectionMetadata("holiday-collection")
export default function PackagesPage(){
  const hero=packagePhotos(packageCatalogue[2],2000)[0]
  return <main id="content" className="package-collection">
    <section className="pcat-hero">
      {hero&&<img src={hero.src} srcSet={srcSet(hero.src)} sizes="100vw" alt={hero.alt} fetchPriority="high" width={2000} height={850}/>}
      <div className="pcat-hero-copy"><span className="pcat-eyebrow">Tailor-made holidays · India</span><h1>Go where the hills call.</h1><p>100 original journeys across Darjeeling, Sikkim, Assam, Meghalaya and Arunachal. Find the right itinerary, then make it yours.</p><a className="pill" href="#browse">Explore holiday packages <ArrowDown size={17}/></a></div>
    </section>
    <section className="pcat-wrap">
      <div className="pcat-facts"><div><Compass size={22}/><b>100 curated trips</b><span>Five destination collections</span></div><div><MapPin size={22}/><b>100 departure cities</b><span>Gujarat, Maharashtra & beyond</span></div><div><CalendarDays size={22}/><b>Flexible dates</b><span>Private, family and group quotes</span></div></div>
      <div className="pcat-intro"><span className="label">Find your holiday</span><h2>Pick the trip. We plan the details.</h2><p>Compare exact overnight routes, durations, travel styles, seasonal access and quote inclusions. Departing from Ahmedabad, Surat, Vadodara, Mumbai, Pune or elsewhere? Choose your home city to see suggested trips first. Each itinerary begins at its stated regional gateway and can be tailored.</p></div>
      <div className="pcat-origin-promo"><div><span className="pcat-eyebrow pcat-dark">New collection</span><h3>Travelling from South India?</h3><p>Explore 100 dedicated itineraries from Chennai, Bengaluru, Hyderabad and 17 more southern cities, including Tripura.</p></div><a className="pill" href="/packages/south-india">South India departures <ArrowUpRight size={16}/></a></div>
      <div className="pcat-origin-promo"><div><span className="pcat-eyebrow pcat-dark">Eastern Himalayan holidays</span><h3>Darjeeling &amp; Sikkim: 200 tailor-made journeys</h3><p>Explore 100 global programmes and 100 city-specific departure plans, including tea, railway, heritage, nature and family holidays.</p></div><a className="pill" href="/darjeeling-sikkim-tour-packages">Darjeeling &amp; Sikkim <ArrowUpRight size={16}/></a></div>
      <Catalogue/>
      <section className="pcat-section pcat-hub-links"><h2>Already know where you want to go?</h2><p>Browse our existing destination collections and departure-city itineraries for more travel ideas.</p><div><a href="/holidays">Holidays by city <ArrowUpRight size={16}/></a><a href="/north-sikkim-gangtok-tours">North Sikkim &amp; Gangtok <ArrowUpRight size={16}/></a><a href="/assam-kaziranga-tours">Assam &amp; Kaziranga <ArrowUpRight size={16}/></a><a href="/tawang-meghalaya-tours">Tawang &amp; Meghalaya <ArrowUpRight size={16}/></a></div></section>
    </section>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/packages/meghalaya-food-and-photography">Planning a market shoot</a></li>
      <li><a href="/packages/dirang-sangti-valley-slow-escape">A slower day in Sangti</a></li>
    </ul></section>
  </main>
}
