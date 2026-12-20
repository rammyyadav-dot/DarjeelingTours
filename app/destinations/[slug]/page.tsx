import {places} from "@/lib/places"
import {notFound} from "next/navigation"
import {Cards} from "../explorer"

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return places.map(({slug})=>({slug}))}
async function place({params}:Props){
 const {slug}=await params
 return places.find(p=>p.slug===slug) ?? notFound()
}
export async function generateMetadata(props:Props){
 const p=await place(props)
 return {title:p.name+", "+p.state+" travel guide | Darjeeling Tours",description:p.first+". "+p.second+". Plan your visit via "+p.via+"."}
}
export default async function Guide(props:Props){
 const p=await place(props)
 return <main id="content">
 <section className="directory guide">
 <a className="link" href="/destinations">← All destinations</a>
 <div className="label">{p.state} · {p.theme}</div>
 <h1>{p.name}</h1>
 <div className="trip-facts">{[["Suggested stay",p.duration],["Travel window",p.season],["Getting there", "Via "+p.via]].map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>
 <a className="pill" href={"/contact?destination="+p.slug}>Plan this trip ↗</a>
 </section>
 <section className="directory">
 <h2>What to do in {p.name}</h2>
 <div className="stops"><div>01 <strong>{p.first}</strong></div><div>02 <strong>{p.second}</strong></div></div>
 {p.slug==="darjeeling"&&<a className="link" href="/#experiences">Explore signature experiences →</a>}
 <p>Allow extra time for transfers. {p.theme==="Wildlife"?"Check park opening dates and reserve entry before travelling. Sightings vary. ":""}
 {p.state==="Manipur"?"Check current security advisories and local restrictions before making plans. ":null}
 {["Sikkim","Arunachal Pradesh","Nagaland","Mizoram","Manipur"].includes(p.state)?"Confirm entry permits and route eligibility with the state tourism office. Access can depend on nationality and road conditions.":"Check local weather and access before setting out."}</p>
 <h2>More in {p.state}</h2>
 <Cards items={places.filter(q=>q.state===p.state&&q.slug!==p.slug).slice(0,3)}/>
 </section></main>
}
