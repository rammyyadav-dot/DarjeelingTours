import { sectionMetadata } from "@/lib/metadata"
import { MessageCircle } from "lucide-react"
import { SK, SK_CLUSTERS } from "@/lib/sikkim-data"
import { wa } from "@/lib/whatsapp"

export const metadata = sectionMetadata("north-sikkim-gangtok-tours")

export default function NorthSikkim() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Gangtok · Lachung · Yumthang · Lachen</div>
      <h1>North Sikkim and Gangtok tours</h1>
      <p>One hundred sample trips to Gangtok and North Sikkim, for travellers from Indian cities and from abroad. Quotes are given in writing on WhatsApp.</p>
      <p className="permit">Indian citizens need protected-area permits for Tsomgo Lake, Nathula, Lachen, Gurudongmar and Lachung / Yumthang, which we arrange. Foreign nationals need an Indian visa and a Sikkim permit, travel to Tsomgo and Lachung / Yumthang in groups of two or more through a registered operator, and are not permitted at Gurudongmar Lake or Nathula Pass. Confirm current rules with official sources.</p>
      <p><a className="pill" href={wa("Hello Darjeeling Tours, I’d like a quote for a Gangtok and North Sikkim trip. Starting city: ... Dates: ... Travellers: ...")} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a quote on WhatsApp</a></p>
    </section>
    <div className="gindex">
      {(["India", "Abroad"] as const).map(a => <div key={a}>
        <h2>{a === "India" ? "From Indian cities" : "For international travellers"}</h2>
        {SK_CLUSTERS.filter(c => c.audience === a).map(c => <section key={c.id} data-reveal>
          <h3>{c.name}</h3>
          <ul className="glinks">{SK.filter(p => p.cluster === c.id).map(p => <li key={p.slug}><a href={`/north-sikkim-gangtok-tours/${p.slug}`}>{p.name}<small>{p.duration}</small></a></li>)}
          </ul>
        </section>)}
      </div>)}
      <section data-reveal>
        <h2>Keep planning</h2>
        <ul className="glinks">
          <li><a href="/destinations/gangtok">Gangtok travel guide</a></li>
          <li><a href="/destinations/lachung-yumthang">Lachung and Yumthang guide</a></li>
          <li><a href="/destinations/lachen-gurudongmar">Lachen and Gurudongmar guide</a></li>
          <li><a href="/assam-kaziranga-tours">Assam and Kaziranga tours</a></li>
          <li><a href="/tawang-meghalaya-tours">Tawang and Meghalaya tours</a></li>
          <li><a href="/international">For international travellers</a></li>
        </ul>
      </section>
    </div>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/north-sikkim-gangtok-tours/pure-veg-north-sikkim-tour-from-ahmedabad">Ahmedabad to North Sikkim</a></li>
      <li><a href="/north-sikkim-gangtok-tours/gangtok-lachung-hot-springs-from-kolkata">Kolkata to Lachung</a></li>
    </ul></section>
  </main>
}
