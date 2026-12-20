import { sectionMetadata } from "@/lib/metadata"
import { CITIES, HOLIDAYS } from "@/lib/holidays-data"

export const metadata = sectionMetadata("holidays")

export default function Holidays() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Holidays from your city</div>
      <h1>Start from <em>where you live</em></h1>
      <p>{HOLIDAYS.length} sample trips to Darjeeling, Sikkim and Northeast India, shaped around departure cities across India. Routes are ideas we tailor to your dates; ask for a written quote.</p>
      <nav className="gjump" aria-label="Departure cities">{CITIES.map(c => <a key={c.slug} href={`#${c.slug}`}>{c.city}</a>)}</nav>
    </section>
    <div className="gindex">
      {CITIES.map(c => <section key={c.slug} id={c.slug} data-reveal>
        <h2>From {c.city}</h2>
        <ul className="glinks wide">{c.items.map(h => <li key={h.slug}><a href={`/holidays/${h.slug}`}>{h.title}<small>{h.duration} · {h.segment}</small></a></li>)}</ul>
      </section>)}
    </div>
  </main>
}
