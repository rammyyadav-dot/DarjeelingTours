import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react"
import { type KailashProduct,kailashPath,kailashPhoto,kailashCategory,statusLabel } from "@/lib/kailash-holidays"
export default function KailashCard({p}:{p:KailashProduct}){
 const photo=kailashPhoto(p.image,900)
 return <article className="pcat-card">
  <a className="pcat-image" href={kailashPath(p)} aria-label={p.name}><img src={photo.src} srcSet={photo.srcSet} sizes="(max-width:640px) 92vw,(max-width:1024px) 45vw, 390px" alt={photo.alt} loading="lazy" decoding="async" width={900} height={563}/><span className="pcat-badge">{kailashCategory(p)}</span></a>
  <div className="pcat-card-body">
   <div className="pcat-meta"><CalendarDays size={15}/>{statusLabel(p)}</div>
   <h3><a href={kailashPath(p)}>{p.name}</a></h3>
   <p className="pcat-route"><MapPin size={14}/>{p.origin?`From ${p.origin.city} · ${p.gateway}`:p.gateway}</p>
   <p>{p.mode}. {p.focus}.</p>
   <div className="pcat-card-foot"><div><small>{p.window}</small><b>{p.status==="held"?"Not bookable":p.status==="official"?"Logistics only":"Enquiry only"}</b></div><a className="pcat-detail-link" href={kailashPath(p)}>View plan <ArrowUpRight size={17}/></a></div>
  </div>
 </article>
}
