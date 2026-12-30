import { ArrowUpRight } from "lucide-react"
import { sectionMetadata } from "@/lib/metadata"
import { nepalPhoto } from "@/lib/nepal-holidays"
import { POKHARA_KINDS, pokharaPages, pokharaPath } from "@/lib/pokhara"
import "../packages/packages.css"

export const metadata = sectionMetadata("pokhara-tour-packages")

export default function Page() {
  const hero = nepalPhoto("pokhara")
  return <main id="content" className="package-collection">
    <section className="pcat-hero">
      <img src={hero.src} srcSet={hero.srcSet} alt={hero.alt} sizes="100vw" width={1600} height={1000} fetchPriority="high"/>
      <div className="pcat-hero-copy"><span className="pcat-eyebrow">Darjeeling Tours · Nepal</span><h1>Pokhara tour packages.</h1><p>Lake holidays, Himalayan views and Mustang road trips, with route and travel guides. Every trip is quoted to your dates.</p><a className="pill warm" href="#browse">Browse Pokhara <ArrowUpRight size={18}/></a></div>
    </section>
    <div className="pcat-wrap" id="browse">
      {POKHARA_KINDS.map(([kind, label]) => <section className="pcat-section" key={kind}><h2>{label}</h2>
        <div className="pcat-info-grid">{pokharaPages.filter(p => p.kind === kind).map(p => <div key={p.slug}><h3><a href={pokharaPath(p)}>{p.title}</a></h3><p>{p.tagline}</p></div>)}</div>
      </section>)}
      <p className="pcat-resource">Photo: <a href={hero.source} target="_blank" rel="noopener noreferrer">{hero.alt} on Unsplash</a>. See also <a href="/nepal-tour-packages">all Nepal tour packages</a>.</p>
    </div>
  </main>
}
