import { sectionMetadata } from "@/lib/metadata"
import { groups, records } from "@/lib/dmc.json"
import Directory from "./directory"
import "./dmc.css"

export const metadata = sectionMetadata("dmc")

export default function DMC() {
  return <main id="content" className="trade">
    <section className="tradeHero">
      <div className="label">Travel trade · Darjeeling Tours</div>
      <h1>Northeast India DMC</h1>
      <p>Ground handling for travel agencies and tour operators. Choose a service, review the local arrangements and request an itemised quote for your group.</p>
    </section>
    <Directory groups={groups} services={records.map(({slug,name,group,summary,route}) => ({slug,name,group,summary,route}))}/>
  </main>
}
