import { sectionMetadata } from "@/lib/metadata"
import Explorer from "./explorer"
import { DESTINATIONS, pic } from "@/lib/destinations"
import { INTERESTS, STATES } from "@/lib/types"

export const metadata = sectionMetadata("destinations")

export default function Destinations() {
  const items = DESTINATIONS.map(d => {
    const { src, alt } = pic(d, 800)
    return { slug: d.slug, name: d.name, state: d.state, tag: d.tag, days: d.days, interests: d.interests, src, alt }
  })
  return <main id="content">
    <section className="pagehead" data-reveal>
      <div className="label">Discover</div>
      <h1>Northeast India, <em>mapped for travellers</em></h1>
      <p>Sixty-four destination guides across eight states and the hills of North Bengal. Filter by state, interest or trip length, then send a pre-filled enquiry.</p>
    </section>
    <section className="explorer"><Explorer items={items} states={[...STATES]} interests={[...INTERESTS]}/></section>
  <section className="route-note"><h2>Choose a base by travel time</h2><p>For tea gardens and the toy train, start with Darjeeling via Bagdogra. For caves and waterfalls, start with Shillong via Guwahati. Combining both regions needs a separate transfer day.</p></section>
  </main>
}
