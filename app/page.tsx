import {Cards} from "./destinations/explorer"
import {places} from "@/lib/places"
import { ArrowDown, ArrowUpRight, TrainFront, Leaf, Sunrise, Plus } from "lucide-react"

const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`

const trips = [
  {icon: TrainFront, title: "Toy Train", place: "Darjeeling to Ghum", photo: "1671711847762-b8308b444a42", alt: "A steam locomotive of the heritage railway puffing smoke beside green tea terraces", info: "Take a heritage joy ride via Batasia Loop. Check the timetable and choose a steam or diesel service before booking."},
  {icon: Leaf, title: "Tea gardens", place: "Happy Valley", photo: "1765419102897-0f2328de11e2", alt: "A road winding over bright green tea-covered hills", info: "Walk down from town to the estate for hillside views. Confirm visitor hours and factory operations before setting out."},
  {icon: Sunrise, title: "Himalayan sunrise", place: "Tiger Hill", photo: "1716741054532-6e047f4018a6", alt: "Kanchenjunga glowing amber in the first light of dawn", info: "Arrange a pre-dawn ride and pack warm layers. On clear mornings the first light catches the summit of Kanchenjunga."}
]

const facts = [
  {n: 2042, unit: "m", label: "Darjeeling above sea level"},
  {n: 8586, unit: "m", label: "Kanchenjunga, third highest peak on Earth"},
  {n: 88, unit: "km", label: "of heritage railway, a UNESCO World Heritage Site"}
]

export default function Home() {
  return <main id="content">
    <section className="hero">
      <img className="hero-img" src={img("1615462067592-d7ae31015538", 2000)} width={2000} height={1333}
        alt="Snow-covered ridges of Kanchenjunga under a clear blue sky" fetchPriority="high"/>
      <div className="hero-shade"/><div className="mist"/><div className="mist m2"/>
      <div className="hero-copy">
        <div className="label rise" style={{"--d": "0.1s"} as React.CSSProperties}>West Bengal · India</div>
        <h1 className="rise" style={{"--d": "0.25s"} as React.CSSProperties}>Discover<br/><em>Darjeeling</em></h1>
        <p className="rise" style={{"--d": "0.45s"} as React.CSSProperties}>Ride the mountain railway, wander through tea gardens and wake up above the clouds.</p>
        <a className="pill rise" style={{"--d": "0.6s"} as React.CSSProperties} href="#experiences">Explore experiences <ArrowDown size={18}/></a>
      </div>
      <a className="scroll-cue" href="#facts" aria-label="Scroll to the next section"><span/></a>
    </section>

    <section id="facts" className="facts" data-reveal>
      {facts.map(f => <div key={f.label} className="fact">
        <b><span data-count={f.n}>{f.n.toLocaleString("en-US")}</span><small>{f.unit}</small></b>
        <span>{f.label}</span>
      </div>)}
    </section>

    <section id="experiences">
      <div className="label" data-reveal>Explore the hills</div>
      <h2 data-reveal>Signature experiences</h2>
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

    <section className="directory"><div className="label">Beyond Darjeeling</div><h2>Explore Northeast India</h2><Cards items={places.filter(p=>["Gangtok","Shillong","Kaziranga"].includes(p.name))}/><a className="pill mt-8" href="/destinations">Browse all destinations →</a></section>
    <section className="cta-band" data-reveal>
      <h2>Your own quiet corner of the Himalaya</h2>
      <p>Tell us when you travel and what moves you. We will shape the route.</p>
      <a className="pill" href="/contact">Plan a trip <ArrowUpRight size={17}/></a>
    </section>
  </main>
}
