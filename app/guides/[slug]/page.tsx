import { SITE_URL as origin } from "@/lib/site"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import Card from "../../destinations/card"
import { pic } from "@/lib/destinations"
import { GUIDES, CLUSTERS, CTA, NOTE, PLAN, destsFor, guideBySlug, guidesIn } from "@/lib/guides"

export const dynamicParams = false
export const generateStaticParams = () => GUIDES.map(g => ({ slug: g.slug }))

const trim = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s)

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug)
  if (!g) return {}
  const title = `${g.title} | Darjeeling Tours`
  const description = trim(g.hook, 158)
  const lead = destsFor(g)[0]
  const img = lead ? pic(lead, 1200) : undefined
  return {
    title, description, alternates: { canonical: `/guides/${g.slug}` },
    keywords: [g.keyword, ...g.related],
    openGraph: { url: `/guides/${g.slug}`, title, description, type: "article", ...(img ? { images: [{ url: img.src, width: 1200, height: 800, alt: img.alt }] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(img ? { images: [img.src] } : {}) },
  }
}

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug)
  if (!g) notFound()
  const cluster = CLUSTERS.find(c => c.id === g.cluster)!
  const dests = destsFor(g)
  const lead = dests[0]
  const hero = pic(lead, 2000)
  const plan = PLAN[g.cluster]
  const note = NOTE[g.cluster]
  const permits = [...dests.reduce((m, d) => d.permit ? m.set(d.permit, [...(m.get(d.permit) || []), d.name]) : m, new Map<string, string[]>())]
  const more = guidesIn(g.cluster).filter(o => o.slug !== g.slug).slice(0, 6)
  const url = `${origin}/guides/${g.slug}`
  const enquire = `/contact?destination=${lead.slug}&topic=${encodeURIComponent(g.title)}`
  const cta = CTA[g.intent] || "Plan this trip"

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([{
      "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#page", url, name: g.title, description: g.hook,
      isPartOf: { "@type": "WebSite", url: origin + "/" }, about: dests.map(d => ({ "@type": "Place", name: `${d.name}, ${d.state}` })),
    }, {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [["Home", origin + "/"], ["Guides", origin + "/guides"], [g.title, url]]
        .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item }))
    }]).replace(/</g, "\\u003c") }}/>

    <div className="page-hero tall">
      <img src={hero.src} width={2000} height={1333} alt={hero.alt} fetchPriority="high"/>
      <div className="hero-shade"/>
      <div className="hero-copy">
        <nav aria-label="Breadcrumb" className="crumbs"><a href="/guides">Guides</a><span>/</span><a href={`/guides#${cluster.id}`}>{cluster.name}</a></nav>
        <div className="label light rise">{g.tagline}</div>
        <h1 className="rise">{g.title}</h1>
        <p className="rise" style={{"--d": ".2s"} as React.CSSProperties}>{g.hook}</p>
        <a className="pill rise" style={{"--d": ".35s"} as React.CSSProperties} href={enquire}>{cta} <ArrowUpRight size={17}/></a>
      </div>
    </div>

    <div className="dlayout">
      <div>
        <section data-reveal>
          <h2>{plan.h}</h2>
          <p className="lede">Here is how we would shape this trip, the places it connects and the practical basics for each.</p>
          <ul className="plan">{plan.items.map(i => <li key={i}>{i}</li>)}</ul>
          {note && <p className="permit">{note}</p>}
        </section>

        <section data-reveal>
          <h2>Places to build this trip around</h2>
          <div className="dgrid two">{dests.map(d => { const { src, alt } = pic(d, 700); return <Card key={d.slug} d={{ slug: d.slug, name: d.name, state: d.state, tag: d.tag, days: d.days, interests: d.interests, src, alt }}/> })}</div>
        </section>

        <section data-reveal>
          <h2>Planning basics</h2>
          <div className="gtable" role="table" aria-label="Best time and suggested length by place">
            <div role="row" className="gh"><span role="columnheader">Place</span><span role="columnheader">Best time</span><span role="columnheader">Suggested stay</span></div>
            {dests.map(d => <div role="row" key={d.slug}><a role="cell" href={`/destinations/${d.slug}`}>{d.name}</a><span role="cell">{d.best}</span><span role="cell">{d.days} {d.days === 1 ? "day" : "days"}</span></div>)}
          </div>
          <p className="gnote"><b>Getting there:</b> {lead.name}: {lead.air}. {lead.road}</p>
          {permits.map(([text, names]) => <p key={text} className="permit"><b>{names.join(", ")}:</b> {text}</p>)}
          <p className="gnote">Timings, permits and road conditions change, so confirm before you travel. Nothing is booked online.</p>
        </section>

        {more.length > 0 && <section data-reveal>
          <h2>More in {cluster.name}</h2>
          <ul className="glinks">{more.map(o => <li key={o.slug}><a href={`/guides/${o.slug}`}>{o.title}<small>{o.tagline}</small></a></li>)}</ul>
          <p className="seeall"><a className="link" href="/guides">All travel guides →</a></p>
        </section>}

        <section data-reveal>
          <h2>Related topics</h2>
          <p className="gtopics">{g.related.map(r => <span key={r}>{r}</span>)}</p>
        </section>
      </div>

      <aside className="enq" data-reveal>
        <h3>{lead.name} and beyond</h3>
        <p>Tell us your dates and group size. We reply with an itinerary and quote.</p>
        <a className="pill" href={enquire}>{cta} <ArrowUpRight size={17}/></a>
        <small>Nothing is booked online. Timings, permits and road conditions change, so confirm before you travel.</small>
      </aside>
    </div>

    <div className="mbar">
      <div><small>{cluster.name}</small><b>{g.title}</b></div>
      <a className="pill" href={enquire}>Enquire <ArrowUpRight size={16}/></a>
    </div>
  </main>
}
