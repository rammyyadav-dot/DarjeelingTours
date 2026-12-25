import { ArrowUpRight, MessageCircle } from "lucide-react"
import { SITE_URL as origin } from "@/lib/site"
import { wa } from "@/lib/whatsapp"
import { INTENT_PAGES, type IntentPage } from "@/lib/intent-pages"

const MORE: [string, string][] = [
  ["All Darjeeling trip ideas", "/darjeeling-trip-ideas"],
  ["Darjeeling honeymoon packages", "/guides/darjeeling-honeymoon-package"],
  ["Darjeeling trip cost guide", "/guides/darjeeling-trip-cost"],
  ["Best time to visit Darjeeling", "/guides/best-time-to-visit-darjeeling"],
  ["How to reach Darjeeling", "/guides/how-to-reach-darjeeling"],
  ["Darjeeling destination guide", "/destinations/darjeeling"],
  ["Holidays from your city", "/holidays"],
]

export default function IntentPageView({ page: p }: { page: IntentPage }) {
  const url = `${origin}/${p.slug}`
  const chat = wa(p.wa)
  const others = p.cluster
    ? INTENT_PAGES.filter(o => o.slug !== p.slug && o.cluster === p.cluster).slice(0, 6)
    : INTENT_PAGES.filter(o => o.slug !== p.slug && o.group === p.group && !o.cluster)
  const more = p.more ?? MORE
  const shortTripOrigin = p.slug === "darjeeling-tour-package-from-pune" ? "Pune"
    : p.slug === "darjeeling-tour-package-from-ahmedabad" ? "Ahmedabad" : null

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: p.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>

    <section className="pagehead" data-reveal>
      <div className="label">{p.label}</div>
      <h1>{p.h1}</h1>
      <p>{p.lede}</p>
      <p><a className="pill" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a quote on WhatsApp</a></p>
    </section>

    <div className="gindex">
      <section data-reveal>
        <h2>At a glance</h2>
        <div className="gtable" role="table" aria-label={p.h1}>
          <div role="row" className="gh">{p.glanceHead.map(h => <span key={h} role="columnheader">{h}</span>)}</div>
          {p.glance.map(row => <div role="row" key={row[0]}>{row.map((c, i) => <span key={i} role="cell"><b>{i === 0 ? c : undefined}</b>{i === 0 ? null : c}</span>)}</div>)}
        </div>
        <p className="gnote">Prices depend on season, hotels and group size, so we quote each trip in writing. Message us your dates for a quote.</p>
      </section>

      <section data-reveal>
        <h2>{p.daysTitle}</h2>
        <ul className="plan">{p.days.map(d => <li key={d}>{d}</li>)}</ul>
        {shortTripOrigin && <p className="gnote">Short on time? <a className="link" href={`/packages/darjeeling-heritage-toy-train?from=${encodeURIComponent(shortTripOrigin)}#quote`}>Request a quote for the 4-day Heritage Toy Train alternative</a> with {shortTripOrigin} preselected. Gateway travel is quoted separately.</p>}
      </section>

      <section data-reveal>
        <h2>{p.includesTitle}</h2>
        <ul className="plan">{p.includes.map(i => <li key={i}>{i}</li>)}</ul>
        <p className="gnote">Each quote lists exactly what is included. Timings, permits and road conditions change, so confirm before you travel.</p>
      </section>

      <section data-reveal>
        <h2>{p.tipsTitle}</h2>
        <ul className="plan">{p.tips.map(t => <li key={t}>{t}</li>)}</ul>
      </section>

      <section data-reveal>
        <h2>Frequently asked questions</h2>
        <div>{p.faqs.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section data-reveal>
        <h2>{p.group === "assam" ? "More Assam planning" : "More Darjeeling planning"}</h2>
        <ul className="glinks">
          {others.map(o => <li key={o.slug}><a href={`/${o.slug}`}>{o.h1}<small>{o.label}</small></a></li>)}
          {more.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
        <p className="seeall"><a className="link" href={p.group === "assam" ? "/assam-kaziranga-tours" : "/northeast-india-tour-packages"}>{p.group === "assam" ? "All Assam and Kaziranga trips →" : "Northeast India tour packages →"}</a></p>
      </section>
    </div>

    <div className="mbar">
      <div><small>{p.label}</small><b>{p.h1}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>
  </main>
}
