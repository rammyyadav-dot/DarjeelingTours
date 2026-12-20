import { sectionMetadata } from "@/lib/metadata"
import { MessageCircle } from "lucide-react"
import { AK, AK_CLUSTERS } from "@/lib/assam-data"
import { wa, WA_GENERAL } from "@/lib/whatsapp"

export const metadata = sectionMetadata("assam-kaziranga-tours")

export default function AssamKaziranga() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Kaziranga · Majuli · Manas · Assam tea</div>
      <h1>Assam and Kaziranga tours</h1>
      <p>One hundred sample trips to Kaziranga National Park, Majuli, Manas, Guwahati and Upper Assam, for travellers from Indian cities and from abroad. Quotes are given in writing on WhatsApp.</p>
      <p className="permit"><b>Safari season: typically November to April.</b> Kaziranga is closed in the monsoon, so for May to October we suggest Majuli, tea bungalows, Shillong or Darjeeling. Assam needs no Inner Line Permit, but Arunachal Pradesh and Nagaland do. We help with the paperwork, and you should confirm current rules with official sources.</p>
      <p><a className="pill" href={wa("Hello Darjeeling Tours, I’d like a quote for an Assam and Kaziranga trip. Starting city: ... Dates: ... Travellers: ...")} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a quote on WhatsApp</a></p>
    </section>
    <div className="gindex">
      {(["India", "Abroad"] as const).map(a => <div key={a}>
        <h2>{a === "India" ? "From Indian cities" : "For international travellers"}</h2>
        {AK_CLUSTERS.filter(c => c.audience === a).map(c => <section key={c.id} data-reveal>
          <h3>{c.name}</h3>
          <ul className="glinks">{AK.filter(p => p.cluster === c.id).map(p => <li key={p.slug}><a href={`/assam-kaziranga-tours/${p.slug}`}>{p.name}<small>{p.duration}</small></a></li>)}</ul>
        </section>)}
      </div>)}
      <section data-reveal>
        <h2>Keep planning</h2>
        <ul className="glinks">
          <li><a href="/destinations/kaziranga">Kaziranga travel guide</a></li>
          <li><a href="/destinations/majuli">Majuli travel guide</a></li>
          <li><a href="/destinations/manas">Manas travel guide</a></li>
          <li><a href="/tawang-meghalaya-tours">Tawang and Meghalaya tours</a></li>
          <li><a href="/places-to-visit-in-north-east-india">Places to visit in North East India</a></li>
          <li><a href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a></li>
        </ul>
      </section>
    </div>
  </main>
}
