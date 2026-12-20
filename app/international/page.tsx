import { sectionMetadata } from "@/lib/metadata"
import { INTL, INTL_CLUSTERS, intlIn } from "@/lib/international-data"

export const metadata = sectionMetadata("international")

export default function International() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">For international travellers</div>
      <h1>Plan from <em>anywhere in the world</em></h1>
      <p>{INTL.length} sample trips to Darjeeling, Sikkim and Northeast India for travellers coming from abroad. We arrange permits, private transfers, stays and guides on the India side, and send a written quote.</p>
      <nav className="gjump" aria-label="Trip types">{INTL_CLUSTERS.map(c => <a key={c.id} href={`#${c.id}`}>{c.name}</a>)}</nav>
    </section>
    <div className="gindex">
      {INTL_CLUSTERS.map(c => <section key={c.id} id={c.id} data-reveal>
        <h2>{c.name}</h2>
        <ul className="glinks wide">{intlIn(c.id).map(p => <li key={p.slug}><a href={`/international/${p.slug}`}>{p.name}<small>{p.duration}</small></a></li>)}</ul>
      </section>)}
    </div>
  </main>
}
