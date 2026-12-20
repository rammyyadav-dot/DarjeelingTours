import { cities, holidays } from "@/lib/holidays"
import { sectionMetadata } from "@/lib/metadata"

export const metadata = sectionMetadata("holidays")

export default function Holidays() {
  return <main id="content">
    <section className="pagehead">
      <div className="label">Tailor-made holidays</div>
      <h1>Where are you <em>leaving from?</em></h1>
      <p>Choose your city to compare trips across North Bengal and Northeast India. Days count from arrival at the regional airport or station.</p>
      <nav className="gjump" aria-label="Departure cities">{cities.map(c => <a key={c} href={"#" + c}>{c}</a>)}</nav>
    </section>
    <div className="gindex">{cities.map(c => <section id={c} key={c}>
      <h2>Holidays from {c}</h2>
      <ul className="glinks wide">{holidays.filter(h => h.city === c).map(h =>
        <li key={h.slug}><a href={h.path}>{h.name} · {h.days} days<small>{h.highlight}</small></a></li>)}</ul>
    </section>)}</div>
  </main>
}
