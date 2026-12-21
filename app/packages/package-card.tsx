import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react"
import { packagePath, packagePhotos, type HolidayProduct } from "@/lib/packages-catalogue"
import { srcSet } from "@/lib/images"

export default function PackageCard({ p, city }: {p: HolidayProduct,city?: string}) {
  const image=packagePhotos(p,800)[0]
  const path=packagePath(p)
  const departure=p.origin?.city
  return <article className="pcat-card">
    <a href={city ? path+"?from="+encodeURIComponent(city) : path} className="pcat-image" aria-label={p.name}>
      {image && <img src={image.src} srcSet={srcSet(image.src)} sizes="(max-width:640px) 92vw,(max-width:1024px) 46vw, 380px" alt={image.alt} width={800} height={500} loading="lazy"/>}
      <span className="pcat-badge">{p.featured?"Signature trip":p.position.split(" / ")[0]}</span>
    </a>
    <div className="pcat-card-body">
      <div className="pcat-meta"><CalendarDays size={15}/>{p.nights} nights · {p.days} days <span>{p.region}</span></div>
      <h3><a href={city ? path+"?from="+encodeURIComponent(city) : path}>{p.name}</a></h3>
      {departure&&<p className="pcat-origin-tag">From {departure}</p>}
      <p className="pcat-route"><MapPin size={15} aria-hidden/>{[...new Set(p.stops.map(s=>s.name))].join(" · ")}</p>
      <p>{p.hook}</p>
      <div className="pcat-card-foot"><div><small>Tailor-made quote</small><b>Price on request</b></div><a className="pcat-detail-link" href={city ? path+"?from="+encodeURIComponent(city) : path}>Itinerary <ArrowUpRight size={16}/></a></div>
    </div>
  </article>
}
