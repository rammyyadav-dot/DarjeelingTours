import { sectionMetadata } from "@/lib/metadata"
import { ArrowUpRight, Search, TrainFront, Leaf, Sunrise, Plus } from "lucide-react"
import Card from "./destinations/card"
import { DESTINATIONS, bySlug, inState, pic } from "@/lib/destinations"
import { INTERESTS, STATES, STATE_INFO } from "@/lib/types"
import { POOLS, photo } from "@/lib/images"

const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`

const trips = [
  {icon: TrainFront, title: "Toy Train", place: "Darjeeling to Ghum", photo: "1671711847762-b8308b444a42", alt: "A steam locomotive of the heritage railway puffing smoke beside green tea terraces", info: "Take a heritage joy ride via Batasia Loop. Check the timetable and choose a steam or diesel service before booking."},
  {icon: Leaf, title: "Tea gardens", place: "Happy Valley", photo: "1765419102897-0f2328de11e2", alt: "A road winding over bright green tea-covered hills", info: "Walk down from town to the estate for hillside views. Confirm visitor hours and factory operations before setting out."},
  {icon: Sunrise, title: "Himalayan sunrise", place: "Tiger Hill", photo: "1716741054532-6e047f4018a6", alt: "Kanchenjunga glowing amber in the first light of dawn", info: "Arrange a pre-dawn ride and pack warm layers. On clear mornings the first light catches the summit of Kanchenjunga."}
]

const facts = [
  {n: DESTINATIONS.length, unit: "", label: "destination guides with attractions, seasons, stays and routes"},
  {n: STATES.length, unit: "", label: "regions: eight Northeast states plus the hills of North Bengal"},
  {n: INTERESTS.length, unit: "", label: "ways to travel, from wildlife and mountains to heritage and adventure"}
]

const featured = ["darjeeling", "gangtok", "kaziranga", "cherrapunji", "tawang", "dzukou-valley", "loktak-lake", "unakoti"]

export const metadata = sectionMetadata("home")

export default function Home() {
  return <main id="content">
    <section className="hero">
      <img className="hero-img" src={img("1615462067592-d7ae31015538", 2000)} width={2000} height={1333}
        alt="Snow-covered ridges of Kanchenjunga under a clear blue sky" fetchPriority="high"/>
      <div className="hero-shade"/><div className="mist"/><div className="mist m2"/>
      <div className="hero-copy">
        <div className="label rise" style={{"--d": "0.1s"} as React.CSSProperties}>Darjeeling to Tripura</div>
        <h1 className="rise" style={{"--d": "0.25s"} as React.CSSProperties}>Discover<br/><em>Northeast India</em></h1>
        <p className="rise" style={{"--d": "0.45s"} as React.CSSProperties}>Northeast India, tailor-made for you since 1988: monasteries, rhino grasslands, living root bridges and high Himalayan lakes.</p>
        <form className="hsearch rise" style={{"--d": "0.6s"} as React.CSSProperties} action="/destinations" method="get" role="search">
          <label>Where<input name="q" placeholder="Try Kaziranga or Sikkim"/></label>
          <label>State<select name="state" defaultValue=""><option value="">All states</option>{STATES.map(st => <option key={st}>{st}</option>)}</select></label>
          <label>Interest<select name="interest" defaultValue=""><option value="">Any</option>{INTERESTS.map(i => <option key={i}>{i}</option>)}</select></label>
          <label>Trip length<select name="days" defaultValue=""><option value="">Any</option><option value="short">1–2 days</option><option value="mid">3 days</option><option value="long">4+ days</option></select></label>
          <button className="pill" type="submit"><Search size={17}/>Search</button>
        </form>
      </div>
      <a className="scroll-cue" href="#facts" aria-label="Scroll to the next section"><span/></a>
    </section>

    <section id="facts" className="facts" data-reveal>
      {facts.map(f => <div key={f.label} className="fact">
        <b><span data-count={f.n}>{f.n.toLocaleString("en-US")}</span>{f.unit && <small>{f.unit}</small>}</b>
        <span>{f.label}</span>
      </div>)}
    </section>

    <section className="states">
      <div className="label" data-reveal>Browse by state</div>
      <h2 data-reveal>Nine regions, one platform</h2>
      <div className="stategrid">
        {STATES.map((st, i) => <a key={st} className="scard" data-reveal style={{"--d": `${(i % 3) * 0.1}s`} as React.CSSProperties} href={`/destinations?state=${encodeURIComponent(st)}`}>
          <img src={photo(POOLS[st][0].id, 700)} width={700} height={500} alt={POOLS[st][0].alt} loading="lazy"/>
          <div className="sinfo"><h3>{st}</h3><p>{STATE_INFO[st].line}</p><span>{inState(st).length} destinations <ArrowUpRight size={15}/></span></div>
        </a>)}
      </div>
    </section>

    <section className="popular">
      <div className="label" data-reveal>Popular right now</div>
      <h2 data-reveal>Where travellers are heading</h2>
      <div className="dgrid four">
        {featured.map(slug => { const d = bySlug(slug)!; const { src, alt } = pic(d, 700)
          return <Card key={slug} d={{ slug: d.slug, name: d.name, state: d.state, tag: d.tag, days: d.days, interests: d.interests, src, alt }}/> })}
      </div>
      <p className="seeall"><a className="pill" href="/destinations">See all 64 destinations <ArrowUpRight size={17}/></a></p>
    </section>

    <section id="experiences">
      <div className="label" data-reveal>Start in the hills</div>
      <h2 data-reveal>Darjeeling signature experiences</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {trips.map(({icon: Icon, title, place, photo, alt, info}, i) =>
          <details key={title} data-reveal style={{"--d": `${i * 0.12}s`} as React.CSSProperties}><summary>
            <div className="shot"><img src={img(photo, 900)} width={900} height={1125} alt={alt} loading="lazy"/></div>
            <span className="plus"><Plus size={20}/></span>
            <Icon size={26} strokeWidth={1.5}/>
            <h3>{title}</h3><span className="place">{place}</span>
          </summary><p>{info}</p><a className="link" href={`/contact?experience=${encodeURIComponent(title)}`}>Plan this visit <ArrowUpRight size={16}/></a></details>)}
      </div>
    </section>

    <section className="cta-band" data-reveal>
      <h2>Your own quiet corner of the Himalaya</h2>
      <p>Tell us when you travel and what moves you. We will shape the route.</p>
      <a className="pill" href="/contact">Plan a trip <ArrowUpRight size={17}/></a>
    </section>
  </main>
}
