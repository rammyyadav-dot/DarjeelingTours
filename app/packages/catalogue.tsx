"use client"
import { HimalayanLinks, matchesJourney } from "@/app/himalaya"
import { useEffect, useMemo, useState } from "react"
import { packageCatalogue, PACKAGE_REGIONS, departureCities, type HolidayProduct } from "@/lib/packages-catalogue"
import PackageCard from "./package-card"
import { southProducts, southOrigins, southRegionFilters } from "@/lib/south-holidays"

export default function Catalogue({south=false}:{south?:boolean}) {
  const products:HolidayProduct[]=south?southProducts:packageCatalogue
  const regions=south?southRegionFilters:PACKAGE_REGIONS
  const cities=south?southOrigins.map(o=>({city:o.city,state:o.state,recommended:[]})):departureCities
  const [region,setRegion]=useState("all")
  const [city,setCity]=useState("")
  const [query,setQuery]=useState("")
  const [length,setLength]=useState("all")
  useEffect(()=>{
    const q=new URLSearchParams(window.location.search)
    const r=q.get("region")
    const c=q.get("from")
    if (r && regions.some(([k])=>k===r)) setRegion(r)
    if (c && cities.some(x=>x.city===c)) setCity(c)
  },[south])
  const source=departureCities.find(c=>c.city===city)
  const list=useMemo(()=>products.filter(p=>
    (region==="all" || (region==="south-northeast" ? ["northeast","tawang"].includes(p.cluster):p.cluster===region)) &&
    (!south || !city || p.origin?.city===city) &&
    (length==="all" || (length==="short" ? p.days<=5 : length==="mid" ? p.days>=6&&p.days<=8 : p.days>=9)) &&
    (!query.trim() || [p.name,p.region,p.audience,p.hook,...p.stops.map(s=>s.name)].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  ).sort((a,b)=>Number(source?.recommended.includes(b.id)??false)-Number(source?.recommended.includes(a.id)??false)||Number(b.featured)-Number(a.featured)),[region,length,query,source,south,city,products])
  return <>
    <div className="pcat-filters" id="browse">
      <div className="pcat-field"><label htmlFor="package-city">Travelling from</label><select id="package-city" value={city} onChange={e=>setCity(e.target.value)}>
        <option value="">{south?"All South Indian cities":"All Indian cities"}</option>
        {(south?["Tamil Nadu","Karnataka","Telangana","Kerala","Andhra Pradesh"]:["Gujarat","Maharashtra","Other Indian cities"]).map(state=><optgroup label={state} key={state}>{cities.filter(c=>state==="Other Indian cities"?!["Gujarat","Maharashtra"].includes(c.state):c.state===state).map(c=><option key={c.city} value={c.city}>{c.city}</option>)}</optgroup>)}
      </select></div>
      <div className="pcat-field"><label htmlFor="package-search">Find your trip</label><input id="package-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Tea estate, wildlife, honeymoon…"/></div>
      <div className="pcat-field"><label htmlFor="package-length">Trip length</label><select id="package-length" value={length} onChange={e=>setLength(e.target.value)}><option value="all">All durations</option><option value="short">Up to 5 days</option><option value="mid">6–8 days</option><option value="long">9+ days</option></select></div>
      <button type="button" className="pcat-reset" onClick={()=>{setRegion("all");setCity("");setQuery("");setLength("all")}}>Reset filters</button>
    </div>
    <div className="pcat-tabs" role="group" aria-label="Destination filters">
      <button type="button" aria-pressed={region==="all"} onClick={()=>setRegion("all")}>All holidays</button>
      {regions.map(([key,label])=><button type="button" key={key} aria-pressed={region===key} onClick={()=>setRegion(key)}>{label}</button>)}
    </div>
    <HimalayanLinks query={query}/>
    <div className="pcat-results"><p role="status"><b>{list.length} India itineraries</b>{city?" for travellers from "+city:""}{source&&!south?" · recommended trips shown first":""}</p><span>Land packages · transport to gateway quoted separately</span></div>
    <div className="pcat-grid">{list.map(p=><PackageCard p={p} city={south?undefined:city} key={p.id}/>)}</div>
    {list.length===0&&!(query.trim() && matchesJourney(query).length)&&<div className="pcat-empty"><h3>No trips match these filters.</h3><p>Try another destination, a longer duration or a different search term.</p><button className="pill" onClick={()=>{setRegion("all");setQuery("");setLength("all")}}>Show all trips</button></div>}
  </>
}
