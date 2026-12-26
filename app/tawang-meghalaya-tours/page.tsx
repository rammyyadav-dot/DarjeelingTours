import { sectionMetadata } from "@/lib/metadata"
import { MessageCircle } from "lucide-react"
import { TM, TM_CLUSTERS } from "@/lib/tawang-data"
import { wa, WA_GENERAL } from "@/lib/whatsapp"

export const metadata = sectionMetadata("tawang-meghalaya-tours")

export default function TawangMeghalaya() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Tawang · Laitlum Canyon · Cherrapunji (Sohra)</div>
      <h1>Tawang and Meghalaya tours</h1>
      <p>One hundred sample trips to Tawang in Arunachal Pradesh and to the Meghalaya plateau, for travellers from Indian cities and from abroad. Quotes are given in writing on WhatsApp.</p>
      <p className="permit">Tawang needs an Inner Line Permit for Indian citizens, or a Protected Area Permit and an Indian visa for foreign nationals. Laitlum Canyon and Cherrapunji (Sohra) do not usually need an Inner Line Permit. We help with the paperwork, and you should confirm current rules with official sources.</p>
      <p><a className="pill" href={wa("Hello Darjeeling Tours, I’d like a quote for a Tawang and Meghalaya trip. Starting city: ... Dates: ... Travellers: ...")} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a quote on WhatsApp</a></p>
    </section>
    <div className="gindex">
      {(["India", "Abroad"] as const).map(a => <div key={a}>
        <h2>{a === "India" ? "From Indian cities" : "For international travellers"}</h2>
        {TM_CLUSTERS.filter(c => c.audience === a).map(c => <section key={c.id} data-reveal>
          <h3>{c.name}</h3>
          <ul className="glinks">{TM.filter(p => p.cluster === c.id).map(p => <li key={p.slug}><a href={`/tawang-meghalaya-tours/${p.slug}`}>{p.name}<small>{p.duration}</small></a></li>)}</ul>
        </section>)}
      </div>)}
      <section data-reveal>
        <h2>Keep planning</h2>
        <ul className="glinks">
          <li><a href="/destinations/tawang">Tawang travel guide</a></li>
          <li><a href="/destinations/cherrapunji">Cherrapunji travel guide</a></li>
          <li><a href="/places-to-visit-in-north-east-india">Places to visit in North East India</a></li>
          <li><a href="/northeast-india-tour-packages">Northeast India tour packages</a></li>
          <li><a href="/international">For international travellers</a></li>
          <li><a href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a></li>
        </ul>
      </section>
    </div>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/tawang-meghalaya-tours/cherrapunji-krang-suri-trail-from-bhopal">Bhopal to Krang Suri</a></li>
      <li><a href="/tawang-meghalaya-tours/tawang-monastery-sela-pass-from-london">London to the Tawang road</a></li>
      <li><a href="/tawang-meghalaya-tours/cherrapunji-sohra-laitlum-from-delhi">Delhi to the Laitlum rim</a></li>
    </ul></section>
  </main>
}
