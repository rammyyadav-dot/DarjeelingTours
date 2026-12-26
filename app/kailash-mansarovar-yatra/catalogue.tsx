"use client"
import { useMemo,useState } from "react"
import { KAILASH_CATEGORIES,kailashProducts,indiaKailashProducts,kailashIndiaOrigins } from "@/lib/kailash-holidays"
import KailashCard from "./kailash-card"

export default function KailashCatalogue({india=false}:{india?:boolean}){
 const products=india?indiaKailashProducts:kailashProducts
 const [city,setCity]=useState("all"),[category,setCategory]=useState("all"),[query,setQuery]=useState(""),[status,setStatus]=useState("all")
 const list=useMemo(()=>products.filter(p=>(city==="all"||p.origin?.city===city)&&(category==="all"||p.category===category)&&(status==="all"||p.status===status)&&(!query.trim()||[p.name,p.mode,p.region,p.focus,p.gateway,p.origin?.city].join(" ").toLowerCase().includes(query.trim().toLowerCase()))),[products,city,category,query,status])
 function reset(){setCity("all");setCategory("all");setQuery("");setStatus("all")}
 return <>
 <div id="browse" className={india?"pcat-filters pcat-india-filters":"pcat-filters"}>
  {india&&<div className="pcat-field"><label htmlFor="kailash-origin">Departure city</label><select id="kailash-origin" value={city} onChange={e=>setCity(e.target.value)}><option value="all">All 20 Indian cities</option>{kailashIndiaOrigins.map(o=><option key={o.city}>{o.city}</option>)}</select></div>}
  <div className="pcat-field"><label htmlFor="kailash-search">Find a pilgrimage plan</label><input id="kailash-search" type="search" placeholder={india?"Surat, helicopter, aerial…":"Hilsa, Lhasa, lake darshan…"} value={query} onChange={e=>setQuery(e.target.value)}/></div>
  <div className="pcat-field"><label htmlFor="kailash-status">Plan status</label><select id="kailash-status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option><option value="conditional">Conditional enquiries</option><option value="held">Route on hold</option><option value="official">MEA logistics only</option><option value="alternative">Separate alternatives</option></select></div>
  <button type="button" className="pcat-reset" onClick={reset}>Reset filters</button>
 </div>
 <div className="pcat-tabs" role="group" aria-label="Kailash pilgrimage routes"><button type="button" aria-pressed={category==="all"} onClick={()=>setCategory("all")}>All {products.length} plans</button>{KAILASH_CATEGORIES.map(([key,label])=><button type="button" key={key} aria-pressed={category===key} onClick={()=>setCategory(key)}>{label} ({products.filter(p=>p.category===key).length})</button>)}</div>
 <div className="pcat-results"><p role="status"><b>{list.length} {list.length===1?"plan":"plans"}</b></p><span>Planning only · No confirmed departures advertised</span></div>
 <div className="pcat-grid">{list.map(p=><KailashCard key={p.id} p={p}/>)}</div>
 {!list.length&&<div className="pcat-empty"><h3>No plans match.</h3><p>Try another city, route, status or keyword.</p><button type="button" className="pill" onClick={reset}>Reset search</button></div>}
 </>
}
