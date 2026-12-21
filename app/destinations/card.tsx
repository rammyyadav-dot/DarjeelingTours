import { srcSet, SIZES } from "@/lib/images"
import { ArrowUpRight, Clock, MapPin } from "lucide-react"

export type CardData = {
  slug: string; name: string; state: string; tag: string; days: number
  interests: string[]; src: string; alt: string
}

export default function Card({ d, eager }: { d: CardData; eager?: boolean }) {
  return <a className="dcard" href={`/destinations/${d.slug}`}>
    <div className="shot">
      <img src={d.src} srcSet={srcSet(d.src)} sizes={SIZES.card} alt={d.alt} width={800} height={600} loading={eager ? "eager" : "lazy"}/>
      <span className="chip"><Clock size={13}/>{d.days === 1 ? "1 day" : `${d.days} days`}</span>
    </div>
    <div className="dbody">
      <span className="dstate"><MapPin size={13}/>{d.state}</span>
      <h3>{d.name}</h3>
      <p>{d.tag}</p>
      <div className="tags">{d.interests.slice(0, 3).map(i => <span key={i}>{i}</span>)}</div>
      <span className="go" aria-hidden="true"><ArrowUpRight size={18}/></span>
    </div>
  </a>
}
