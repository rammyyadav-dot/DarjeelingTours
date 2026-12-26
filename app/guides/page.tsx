import { sectionMetadata } from "@/lib/metadata"
import { CLUSTERS, GUIDES, guidesIn } from "@/lib/guides"

export const metadata = sectionMetadata("guides")

export default function Guides() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Travel guides</div>
      <h1>Plan it <em>before you go</em></h1>
      <p>{GUIDES.length} guides to Darjeeling, Sikkim and the Seven Sisters: when to go, how to reach, which permits you need and how we would plan the trip.</p>
      <a className="link" href="/holidays">Compare holidays from your city →</a>
      <nav className="gjump" aria-label="Guide topics">{CLUSTERS.map(c => <a key={c.id} href={`#${c.id}`}>{c.name}</a>)}</nav>
    </section>
    <div className="gindex">
      {CLUSTERS.map(c => <section key={c.id} id={c.id} data-reveal>
        <h2>{c.name}</h2>
        <p>{c.blurb}</p>
        <ul className="glinks wide">{guidesIn(c.id).map(g => <li key={g.slug}><a href={`/guides/${g.slug}`}>{g.title}<small>{g.tagline}</small></a></li>)}</ul>
      </section>)}
    </div>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/darjeeling-ropeway-ticket">Before buying a ropeway ticket</a></li>
      <li><a href="/destinations">Choose a base by travel time</a></li>
      <li><a href="/darjeeling-trip-ideas">Pick one fixed activity</a></li>
      <li><a href="/darjeeling-travel-guide">Choose accommodation by access</a></li>
      <li><a href="/darjeeling-tours-and-travels">Verify a travel operator</a></li>
    </ul></section>
  </main>
}
