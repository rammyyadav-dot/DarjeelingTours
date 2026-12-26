import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react"
import { type BhutanProduct,bhutanPath,bhutanPhoto,bhutanCategory } from "@/lib/bhutan-holidays"

export default function BhutanCard({p}:{p:BhutanProduct}){
 const photo=bhutanPhoto(p.image,900)
 return <article className="pcat-card">
  <a className="pcat-image" href={bhutanPath(p)} aria-label={p.name}><img src={photo.src} srcSet={photo.srcSet} sizes="(max-width:640px) 92vw,(max-width:1024px) 45vw, 390px" alt={photo.alt} loading="lazy" decoding="async" width={900} height={563}/><span className="pcat-badge">{bhutanCategory(p)}</span></a>
  <div className="pcat-card-body">
    <div className="pcat-meta"><CalendarDays size={15}/>{p.nights} nights · {p.days} days <span>{p.pace} pace</span></div>
    <h3><a href={bhutanPath(p)}>{p.name}</a></h3>
    <p className="pcat-route"><MapPin size={14}/>{p.origin?`From ${p.origin.city} · ${p.gateway}`:`${p.region} · ${p.gateway}`}</p>
    <p>{p.intro}</p>
    <div className="pcat-card-foot"><div><small>Tailor-made · written quote</small><b>Price on request</b></div><a className="pcat-detail-link" href={bhutanPath(p)}>View itinerary <ArrowUpRight size={17}/></a></div>
  </div>
 </article>
}
