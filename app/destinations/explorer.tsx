"use client"
import {useState} from "react"
import {places} from "@/lib/places"
import {ArrowUpRight, Search} from "lucide-react"

export function Cards({items}:{items:typeof places}){
 return <div className="cards">{items.map(p=><a key={p.slug} href={"/destinations/"+p.slug}>
 <div className={"scene "+p.theme}><span>{p.duration}</span></div>
 <div className="caption"><small>{p.state} · {p.theme}</small><h3>{p.name} <ArrowUpRight/></h3>{p.first}</div>
 </a>)}</div>
}

export default function Explorer(){
 const [query,setQuery]=useState("")
 const [state,setState]=useState("")
 const [theme,setTheme]=useState("")
 const [stay,setStay]=useState("")
 const results=places.filter(p=>(!state||state===p.state)&&(!theme||theme===p.theme)&&(!stay||stay===String(p.nights))&&
 [p.name,p.alias,p.state,p.first,p.second,p.theme].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
 return <>
 <div className="filters">
 <label><Search size={16} className="inline"/> Where to?<input type="search" placeholder="Try Shillong or tea gardens" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <label>State<select value={state} onChange={e=>setState(e.target.value)}><option value="">All states</option>{Array.from(new Set(places.map(p=>p.state))).sort().map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Interest<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="">All interests</option>{Array.from(new Set(places.map(p=>p.theme))).sort().map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Suggested stay<select value={stay} onChange={e=>setStay(e.target.value)}><option value="">Any length</option><option value="0">Day trip</option>{[1,2,3].map(n=><option key={n} value={n}>{n} night{n>1?"s":""}</option>)}</select></label>
 </div>
 <div className="flex justify-between items-center mb-5"><b aria-live="polite">{results.length || "No matching"} destination{results.length===1?"":"s"}</b><button className="link cursor-pointer" onClick={()=>{setQuery("");setTheme("");setState("");setStay("")}}>Clear filters</button></div>
 <Cards items={results}/>
 </>
}
