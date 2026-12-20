import { CLUSTERS, GUIDES, guidesIn } from "@/lib/guides"

export const metadata = {
  alternates: { canonical: "/guides" },
  title: "Travel guides: Darjeeling, Sikkim & Northeast India | Darjeeling Tours",
  description: "Practical guides to Darjeeling, Sikkim and the Seven Sisters: packages, seasons, permits, wellness, adventure, eco travel and group events.",
  openGraph: { title: "Travel guides | Darjeeling Tours", description: "Guides to Darjeeling, Sikkim and Northeast India." },
}

export default function Guides() {
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Travel guides</div>
      <h1>Plan it <em>before you go</em></h1>
      <p>{GUIDES.length} guides to Darjeeling, Sikkim and the Seven Sisters: when to go, how to reach, which permits you need and how we would plan the trip.</p>
      <nav className="gjump" aria-label="Guide topics">{CLUSTERS.map(c => <a key={c.id} href={`#${c.id}`}>{c.name}</a>)}</nav>
    </section>
    <div className="gindex">
      {CLUSTERS.map(c => <section key={c.id} id={c.id} data-reveal>
        <h2>{c.name}</h2>
        <p>{c.blurb}</p>
        <ul className="glinks wide">{guidesIn(c.id).map(g => <li key={g.slug}><a href={`/guides/${g.slug}`}>{g.title}<small>{g.tagline}</small></a></li>)}</ul>
      </section>)}
    </div>
  </main>
}
