import { notFound } from "next/navigation"
import { Check, MessageCircle, ArrowUpRight } from "lucide-react"
import { metadata } from "@/lib/metadata"
import { SITE_URL } from "@/lib/site"
import { wa } from "@/lib/whatsapp"
import { nepalPhoto } from "@/lib/nepal-holidays"
import { POKHARA_HUB, pokharaPages, pokharaBySlug, pokharaPath, pokharaPrimary, pokharaShareKey, pokharaKind, pokharaDescription, pokharaFaqs, relatedPokhara, POKHARA_PILLAR } from "@/lib/pokhara"
import PokharaQuote from "../quote"
import "../../packages/packages.css"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => pokharaPages.map(p => ({ slug: p.slug }))
export async function generateMetadata({ params }: Props) {
  const p = pokharaBySlug((await params).slug)
  if (!p) return {}
  const base = metadata(pokharaPath(p), pokharaShareKey(p), p.title, pokharaDescription(p), [p.keyword, "Pokhara tour packages", pokharaKind(p), "Nepal travel"], p.title + " | Darjeeling Tours")
  return { ...base, alternates: { canonical: SITE_URL + pokharaPath(pokharaPrimary(p)) } }
}

export default async function PokharaProductPage({ params }: Props) {
  const p = pokharaBySlug((await params).slug); if (!p) notFound()
  const path = pokharaPath(p), photo = nepalPhoto(p.image), faqs = pokharaFaqs(p)
  const schema = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ["Pokhara tour packages", POKHARA_HUB], [p.title, path]].map(([name, route], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + route })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ]
  return <main id="content" className="package-product">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/>
    <div className="pcat-wrap pcat-product-head">
      <nav className="pcat-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href={POKHARA_HUB}>Pokhara tour packages</a><span>›</span><span>{pokharaKind(p)}</span></nav>
      <span className="pcat-eyebrow pcat-dark">Pokhara · {pokharaKind(p)}</span><h1>{p.title}</h1><p className="pcat-lead">{p.hook.split("**").map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}</p>
      <div className="pcat-gallery"><figure><img src={photo.src} srcSet={photo.srcSet} sizes="(max-width:760px) 92vw, 60vw" alt={photo.alt} width={1600} height={1000} fetchPriority="high"/></figure><span className="pcat-gallery-note">Nepal scenery · illustrative</span></div>
    </div>
    <div className="pcat-wrap pcat-detail-layout">
      <div className="pcat-detail-main">
        <section className="pcat-section" id="overview"><span className="label">Overview</span><h2>{p.plan.length ? "About this trip" : "What to know"}</h2><p>{p.intro}</p>
          <ul>{p.tips.map(t => <li key={t}><Check aria-hidden size={18}/> {t}.</li>)}</ul>
          {p.slug !== POKHARA_PILLAR && p.slug.startsWith("kathmandu-to-pokhara") && <p><a className="pcat-detail-link" href={pokharaPath(pokharaBySlug(POKHARA_PILLAR)!)}>Kathmandu to Pokhara tour package <ArrowUpRight size={16}/></a></p>}
          {p.slug === POKHARA_PILLAR && <><h3>Onward routes from Pokhara</h3><ul>{["muktinath-tour-package", "mustang-tour-package", "chitwan-tour-package", "ghandruk-tour-package", "lumbini-tour-package"].map(r => pokharaBySlug("pokhara-to-" + r)!).map(o => <li key={o.slug}><a href={pokharaPath(o)}>{o.title}</a></li>)}</ul></>}
        </section>
        {p.plan.length > 0 && <section className="pcat-section" id="itinerary"><span className="label">Sample programme</span><h2>Day-by-day outline</h2><p>Illustrative sequence only. Timings, roads and availability are confirmed with your quotation.</p>
          <ol className="pcat-timeline">{p.plan.map((text, i) => <li key={i}><div className="pcat-day">Day {i + 1}</div><div><p>{text}.</p></div></li>)}</ol>
        </section>}
        <section className="pcat-section" id="faqs"><span className="label">Good to know</span><h2>Frequently asked questions</h2>{faqs.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
        <p className="pcat-resource">Image: <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.alt} (Unsplash)</a></p>
      </div>
      <aside className="pcat-booking" id="quote"><span className="pcat-eyebrow pcat-dark">Personalised quotation</span><h2>Price on request</h2><p>Tell us your dates and group for a written estimate.</p><PokharaQuote name={p.title}/><noscript><a className="pill" href={wa(`Hello Darjeeling Tours, please quote: ${p.title}.`)}>Ask for a quote on WhatsApp ↗</a></noscript></aside>
    </div>
    <section className="pcat-wrap pcat-section pcat-related"><span className="label">Keep exploring</span><h2>Related Pokhara pages</h2>
      <ul>{relatedPokhara(p).map(o => <li key={o.slug}><a href={pokharaPath(o)}>{o.title}</a></li>)}</ul>
      <a href={POKHARA_HUB} className="pcat-detail-link">All Pokhara pages <ArrowUpRight size={16}/></a>
    </section>
    <div className="mbar pcat-mobile"><div><small>Tailor-made</small><b>Price on request</b></div><a className="pill" href="#quote"><MessageCircle size={18}/>Get quote</a></div>
  </main>
}
