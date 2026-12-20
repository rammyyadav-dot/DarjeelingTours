"use client"
import {useState} from "react"
import {AK, AK_CLUSTERS} from "@/lib/assam-data"
import {ArrowUpRight} from "lucide-react"

const origins = [...new Set(AK.map(p=>p.origin))].sort()
export default function Finder(){
  const [from,setFrom] = useState("")
  const [style,setStyle] = useState("")
  const [length,setLength] = useState("")
  const matches = AK.filter(p=>{
    const days = Number(p.duration.match(/(\d+)D/)?.[1])
    return (!from || p.origin === from) && p.cluster.endsWith(style) &&
      (!length || length === (days<=4?"short":days<=7?"week":"long"))
  })
  return <section id="trips" className="ak-finder">
    <h2>Find your Assam trip</h2>
    <div className="ak-controls">
      <label>Travelling from<select value={from} onChange={e=>setFrom(e.target.value)}>
        <option value="">All departures</option>{origins.map(o=><option key={o}>{o}</option>)}
      </select></label>
      <label>Travel style<select value={style} onChange={e=>setStyle(e.target.value)}>
        <option value="">All experiences</option><option value="k">Kaziranga safaris</option><option value="h">Heritage, tea and rivers</option><option value="c">Multi-region tours</option><option value="n">Special interests and groups</option>
      </select></label>
      <label>Duration<select value={length} onChange={e=>setLength(e.target.value)}>
        <option value="">Any length</option><option value="short">Up to 4 days</option><option value="week">5–7 days</option><option value="long">8+ days</option>
      </select></label>
    </div>
    <div className="ak-count"><span role="status">{matches.length || "No"} matching {matches.length===1?"trip":"trips"}</span>
    {(from||style||length)&&<button onClick={()=>{setFrom("");setStyle("");setLength("")}}>Clear filters</button>}</div>
    {AK_CLUSTERS.map(c=>{
      const items=matches.filter(p=>p.cluster===c.id)
      return items.length>0 && <div key={c.id}><h3>{c.name}</h3>
        <div className="ak-grid">{items.map(p=><a key={p.slug} href={"/assam-kaziranga-tours/"+p.slug}>
          <small>{p.duration} · {p.origin}<ArrowUpRight aria-hidden size={19}/></small>{p.theme}
        </a>)}</div>
      </div>
    })}
  </section>
}
