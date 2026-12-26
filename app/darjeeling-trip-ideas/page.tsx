import { sectionMetadata } from "@/lib/metadata"
import { SEO_PAGES } from "@/lib/seo-pages-data"
import { wa } from "@/lib/whatsapp"
import { ArrowUpRight } from "lucide-react"

export const metadata = sectionMetadata("darjeeling-trip-ideas")

const GROUPS: [string, string, string][] = [
  ["Core", "Packages, prices and operators", "How quotes work and who plans the trip."],
  ["Duration", "By trip length", "From a one-day loop to six nights."],
  ["Traveller", "By traveller", "Groups, friends, seniors, solo, women and families with kids."],
  ["Combination", "Combine with other places", "Kalimpong, Gangtok, Pelling, Mirik, Dooars and further."],
  ["From city", "From your city", "Journey notes for each departure point."],
  ["Experience", "Things to see and do", "Sunrise, railway, tea, monasteries and stays."],
  ["Planning", "Plan it properly", "Weather, snow, cabs, hotels, budgets and trip length."],
  ["Seasonal", "By season", "Winter holidays, summer, monsoon, Puja and snow."],
  ["Modifier", "How you want to book", "Customised, private cab, with flights, with hotel, on WhatsApp."],
]

export default function Page() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Darjeeling</div>
      <h1>Darjeeling <em>trip ideas</em></h1>
      <p>{SEO_PAGES.length} short guides to planning Darjeeling: pick by length, traveller, route, departure city or season. Each ends in a written quote on WhatsApp.</p>
      <p><a className="pill" href={wa("Hello Darjeeling Tours, I’d like help planning a Darjeeling trip.")} target="_blank" rel="noopener noreferrer">Plan with us <ArrowUpRight size={17}/></a></p>
    </section>
    <div className="gindex">
      {GROUPS.map(([key, head, text]) => <section key={key}>
        <h2>{head}</h2>
        <p>{text}</p>
        <ul className="glinks">{SEO_PAGES.filter(p => p.cluster === key).map(p => <li key={p.slug}><a href={`/${p.slug}`}>{p.h1}<small>{p.label}</small></a></li>)}</ul>
      </section>)}
      <section>
        <h2>Related</h2>
        <ul className="glinks">
          <li><a href="/darjeeling-sikkim-tour-packages">Darjeeling &amp; Sikkim tour packages<small>11 sample routes</small></a></li>
          <li><a href="/holidays">Holidays from your city<small>Pick your departure point</small></a></li>
          <li><a href="/packages">Compare holiday packages<small>Tailor-made itineraries across Northeast India</small></a></li>
          <li><a href="/packages/south-india">South India departures<small>100 itineraries from 20 cities</small></a></li>
          <li><a href="/guides">Travel guides<small>Seasons, permits and planning</small></a></li>
        </ul>
      </section>
    </div>
  <section className="route-note"><h2>Pick one fixed activity</h2><p>Start with the hardest booking to move, such as a toy train departure. Group nearby sights around it and leave the morning after arrival free if you expect a late hill transfer.</p></section>
  </main>
}
