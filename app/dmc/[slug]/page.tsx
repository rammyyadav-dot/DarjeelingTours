import tradeOnly from "@/lib/trade-only.json"
import { notFound } from "next/navigation"
import { metadata } from "@/lib/metadata"
import { groups, records } from "@/lib/dmc.json"
import { bySlug } from "@/lib/destinations"
import { SITE_URL } from "@/lib/site"
import { wa } from "@/lib/whatsapp"
import "../dmc.css"

type Props = {params:Promise<{slug:string}>}
export const dynamicParams = false
export const generateStaticParams = () => records.map(({slug})=>({slug}))
async function service(props:Props) {
  const {slug} = await props.params
  return records.find(s=>s.slug===slug) ?? notFound()
}

export async function generateMetadata(props:Props) {
  const s = await service(props)
  const meta = metadata("/dmc/"+s.slug,"dmc-"+s.slug,s.name+" | B2B DMC",s.summary+" Request a trade quote from Darjeeling Tours.",
    [s.name, groups[s.group].name, "Northeast India DMC"],s.name+" · Travel trade")
  return tradeOnly.includes(s.slug) ? { ...meta, robots: { index: false, follow: true } } : meta
}

export default async function ServicePage(props:Props) {
  const s = await service(props)
  const group = groups[s.group]
  const place = bySlug(s.place)!
  const steps = s.route.split(" → ")
  const url = SITE_URL+"/dmc/"+s.slug
  const message = ["Hello Darjeeling Tours, please quote for "+s.name+".","Agency: ","Travel dates: ","Group size: ",group.inputs+": ","Please itemise "+group.quote.toLowerCase()+".",url].join("\n")
  const schema = { "@context":"https://schema.org","@graph":[
    {"@type":"Service",name:s.name,url,description:s.summary,serviceType:group.name,provider:{"@id":SITE_URL+"/#operator"}},
    {"@type":"BreadcrumbList",itemListElement:[["Home",SITE_URL+"/"],["DMC",SITE_URL+"/dmc"],[s.name,url]].map(([name,item],i)=>({"@type":"ListItem",name,item,position:i+1}))}
  ]}
  const peers = records.filter(p=>p.group===s.group)
  const next = peers.indexOf(s)+1
  return <main id="content" className="trade">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <section className="tradeHero">
      <a href="/dmc">← DMC directory</a>
      <div className="label">{group.name}</div>
      <h1>{s.name}</h1><p>{s.summary}</p>
      <a className="pill" href="#trade-quote">Request a trade quote ↗</a>
    </section>
    <div className="tradeBody tradeDetail">
      <div>
        <section><h2>Suggested operating plan</h2>
          <ol>{steps.map((step,i)=><li key={step}><b>{String(i+1).padStart(2,"0")}</b>{step}</li>)}</ol>
        </section>
        <section><h2>{s.q}</h2><p>{s.a}</p></section>
        <section><h2>Local planning notes</h2><p>{place.season}</p>
          {place.permit && <p>{place.permit}</p>}
          <a className="link" href={"/destinations/"+place.slug}>Explore the {place.name} guide →</a>
        </section>
      </div>
      <aside id="trade-quote" className="enq">
        <h3>Request a B2B quote</h3>
        <p>Include your agency, dates and group size.</p>
        <strong>Details to send</strong><p>{group.inputs}.</p>
        <strong>Ask us to itemise</strong><p>{group.quote}.</p>
        <a className="pill" href={wa(message)}>WhatsApp enquiry ↗</a>
        <a className="tradeMail" href={"mailto:sales@darjeelingtours.in?subject="+encodeURIComponent("B2B enquiry - "+s.name)+"&body="+encodeURIComponent(message)}>Email the sales team ↗</a>
        <small>Sample plan only. Rates, access and availability need written confirmation. Leave identity documents out of the first enquiry.</small>
      </aside>
    </div>
    <section className="tradeBody tradeMore"><h2>Related services</h2>
      <div className="serviceList">{[0,1].map(i=>{
        const item=peers[(next+i)%peers.length]
        return <a key={item.slug} href={"/dmc/"+item.slug}><strong>{item.name} ↗</strong><span>{item.summary}</span></a>
      })}</div>
    </section>
  </main>
}
