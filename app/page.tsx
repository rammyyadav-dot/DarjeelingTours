import { ArrowDown, TrainFront, Leaf, Sunrise, Plus } from "lucide-react"

const trips = [
  {icon: TrainFront, title: "Toy Train", place: "Darjeeling to Ghum", info: "Take a heritage joy ride via Batasia Loop. Check the timetable and choose a steam or diesel service before booking."},
  {icon: Leaf, title: "Tea gardens", place: "Happy Valley", info: "Walk down from town to the estate for hillside views. Confirm visitor hours and factory operations before setting out."},
  {icon: Sunrise, title: "Himalayan sunrise", place: "Tiger Hill", info: "Arrange a pre-dawn ride and pack warm layers. On clear mornings the first light catches the summit of Kanchenjunga."}
]

export default function Home() {
  return <main id="content">
    <section className="hero">
      <div className="label">West Bengal · India</div>
      <h1>Discover<br/><em>Darjeeling</em></h1>
      <p>Ride the mountain railway, wander through tea gardens and wake up above the clouds.</p>
      <a className="pill" href="#experiences">Explore experiences <ArrowDown size={18}/></a>
    </section>
    <section id="experiences">
      <div className="label">Explore the hills</div>
      <h2>Signature experiences</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {trips.map(({icon: Icon, title, place, info}) =>
          <details key={title}><summary>
            <Icon size={32}/><Plus className="float-right"/>
            <h3>{title}</h3>{place}
          </summary><p>{info}</p><a className="link" href={`/contact?experience=${encodeURIComponent(title)}`}>Plan this visit →</a></details>)}
      </div>
    </section>
  </main>
}
