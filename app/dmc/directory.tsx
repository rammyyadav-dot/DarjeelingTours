"use client"

import { useState } from "react"
import { ArrowUpRight, Search } from "lucide-react"

type Service = {slug:string; name:string; group:number; summary:string; route:string}
type Group = {name:string; summary:string}

export default function Directory({groups, services}: {groups:Group[]; services:Service[]}) {
  const [query,setQuery] = useState("")
  const [category,setCategory] = useState("")
  const terms = query.toLowerCase().trim().split(/\s+/)
  const visible = services.filter(s => {
    const text = [s.name,s.summary,s.route,groups[s.group].name].join(" ").toLowerCase()
    return (!category || String(s.group) === category) && terms.every(term => text.includes(term))
  })
  return <div className="tradeBody">
    <div className="tradeFilters">
      <label>Find a service<div><Search size={18}/><input type="search" placeholder="Try Tawang, NJP or safari" value={query} onChange={e=>setQuery(e.target.value)}/></div></label>
      <label>Service group<select value={category} onChange={e=>setCategory(e.target.value)}>
        <option value="">All services</option>{groups.map((g,i)=><option value={i} key={g.name}>{g.name}</option>)}
      </select></label>
      <button type="button" onClick={()=>{setQuery("");setCategory("")}}>Clear filters</button>
    </div>
    <p role="status">{visible.length ? visible.length+" of "+services.length+" services" : "No matches. Try a place name or clear the filters."}</p>
    {groups.map((g,i)=>{
      const list = visible.filter(s=>s.group===i)
      return list.length ? <section key={g.name} className="tradeGroup">
        <h2>{g.name}</h2><p>{g.summary}</p>
        <div className="serviceList">{list.map(s=><a href={"/dmc/"+s.slug} key={s.slug}>
          <strong>{s.name}</strong><ArrowUpRight aria-hidden="true" size={20}/><span>{s.summary}</span>
        </a>)}</div>
      </section> : null
    })}
  </div>
}
