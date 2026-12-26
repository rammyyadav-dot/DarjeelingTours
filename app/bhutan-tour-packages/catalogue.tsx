"use client"
import { useMemo,useState } from "react"
import { BHUTAN_CATEGORIES,bhutanProducts,indiaBhutanProducts,bhutanIndiaOrigins } from "@/lib/bhutan-holidays"
import BhutanCard from "./bhutan-card"

export default function BhutanCatalogue({india=false}:{india?:boolean}){
 const products=india?indiaBhutanProducts:bhutanProducts
 const [city,setCity]=useState("all")
 const [category,setCategory]=useState("all"),[query,setQuery]=useState(""),[duration,setDuration]=useState("all"),[pace,setPace]=useState("all")
 const list=useMemo(()=>products.filter(p=>
  (city==="all"||p.origin?.city===city) &&
  (category==="all"||p.category===category) &&
  (pace==="all"||p.pace===pace) &&
  (duration==="all"||(duration==="short"?p.days<=5:duration==="mid"?p.days>=6&&p.days<=10:p.days>=11)) &&
  (!query.trim()||[p.name,p.intro,p.region,p.audience,...p.stops.map(s=>s.name)].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
 ),[products,city,category,query,duration,pace])
 function reset(){setCity("all");setCategory("all");setQuery("");setDuration("all");setPace("all")}
 return <>
 <div id="browse" className={india?"pcat-filters pcat-india-filters":"pcat-filters"}>
  {india&&<div className="pcat-field"><label htmlFor="bhutan-origin">Departure city</label><select id="bhutan-origin" value={city} onChange={e=>setCity(e.target.value)}><option value="all">All 20 Indian cities</option>{bhutanIndiaOrigins.map(o=><option key={o.city}>{o.city}</option>)}</select></div>}
  <div className="pcat-field"><label htmlFor="bhutan-search">Find a holiday</label><input id="bhutan-search" type="search" placeholder={india?"Surat, Tiger’s Nest, family…":"Paro, Punakha, Phobjikha…"} value={query} onChange={e=>setQuery(e.target.value)}/></div>
  <div className="pcat-field"><label htmlFor="bhutan-duration">Trip length</label><select id="bhutan-duration" value={duration} onChange={e=>setDuration(e.target.value)}><option value="all">All durations</option><option value="short">Up to 5 days</option><option value="mid">6–10 days</option><option value="long">11+ days</option></select></div>
  <div className="pcat-field"><label htmlFor="bhutan-pace">Travel pace</label><select id="bhutan-pace" value={pace} onChange={e=>setPace(e.target.value)}><option value="all">All paces</option><option>Easy</option><option>Moderate</option><option>Challenging</option></select></div>
  <button type="button" className="pcat-reset" onClick={reset}>Reset filters</button>
 </div>
 <div className="pcat-tabs" role="group" aria-label="Types of Bhutan holidays"><button type="button" aria-pressed={category==="all"} onClick={()=>setCategory("all")}>All {products.length} holidays</button>{BHUTAN_CATEGORIES.map(([key,label])=><button type="button" key={key} aria-pressed={category===key} onClick={()=>setCategory(key)}>{label} ({products.filter(p=>p.category===key).length})</button>)}</div>
 <div className="pcat-results"><p role="status"><b>{list.length} {list.length===1?"itinerary":"itineraries"}</b></p><span>{india?"India departure planning · INR quote · Bhutan land itinerary":"Paro or Phuentsholing · global enquiries welcome"}</span></div>
 <div className="pcat-grid">{list.map(p=><BhutanCard key={p.id} p={p}/>)}</div>
 {!list.length&&<div className="pcat-empty"><h3>No itineraries match.</h3><p>Try a different city, keyword, duration or travel pace.</p><button type="button" className="pill" onClick={reset}>Reset search</button></div>}
 </>
}
