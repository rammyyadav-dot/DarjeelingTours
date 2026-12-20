import Explorer from "./explorer"
import { DESTINATIONS, pic } from "@/lib/destinations"
import { INTERESTS, STATES } from "@/lib/types"

export const metadata = { alternates: { canonical: "/destinations" },
  title: "Northeast India destinations | Darjeeling Tours",
  description: "Browse 64 destinations across Sikkim, Meghalaya, Assam, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura and North Bengal. Filter by state, interest and trip length.",
  openGraph: { title: "Northeast India destinations | Darjeeling Tours", description: "64 destination guides across eight states and North Bengal." },
}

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
  </main>
}
