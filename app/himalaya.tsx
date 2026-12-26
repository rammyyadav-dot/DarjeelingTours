import { wa } from "@/lib/whatsapp"

export const journeys = [
  {
    name: "Nepal", path: "nepal-tour-packages", route: "200 holidays · Kathmandu, Pokhara, Everest, Chitwan and Lumbini",
    plan: "Start with two nights in Kathmandu for the old city and a day in Bhaktapur. Allow a travel day to Pokhara, then spend two nights near Phewa Lake. Return to Kathmandu the day before your onward flight.",
    check: "Compare a road transfer with a domestic flight. Ask for separate prices for heritage entry tickets, a local guide and the journey back to Kathmandu."
  },
  {
    name: "Bhutan", path: "bhutan-tour-packages", route: "200 holidays · Paro, Thimphu, Punakha, Phobjikha and Bumthang",
    plan: "From Paro airport, travel to Thimphu for two nights. Cross Dochula Pass to Punakha for a night by the valley, then return to Paro for two nights. Reserve a full day for the Tiger’s Nest hike or choose a gentler visit to the town and museum.",
    check: "Share your nationality and travel dates so the quote can separate entry formalities, applicable sustainable development fees, guides and transport. Allow extra time if arriving by road through Phuentsholing."
  },
  {
    name: "Kailash Mansarovar", path: "kailash-mansarovar-yatra", route: "200 pilgrimage planning options · Kailash, Mansarovar, aerial darshan and official-route information",
    plan: "Start by checking which pilgrimage routes are open to your passport holders. A visit to the lake and the high-altitude trek around Mount Kailash are different commitments. Tell us whether you are considering the lake alone or the full parikrama.",
    check: "Enquiries only. No departure is confirmed. Verify current official permissions, medical eligibility and route access before paying. Discuss altitude risks with a doctor and request a written acclimatisation, evacuation and insurance plan."
  }
]

export function matchesJourney(query: string) {
  const term = query.trim().toLowerCase()
  return journeys.filter(j => (j.name+" "+j.route+" "+j.path.replaceAll("-", " ")).toLowerCase().includes(term))
}

export function HimalayanLinks({query=""}:{query?:string}) {
  const links = matchesJourney(query)
  if (!links.length) return null
  return <section className="himalayan-links">
    <h2>Beyond India</h2>
    <div>{links.map(j => <a key={j.path} href={"/"+j.path}><strong>{j.name} ↗</strong><span>{j.route}</span></a>)}</div>
  </section>
}

export function Journey({path}:{path:string}) {
  const j = journeys.find(item => item.path === path)!
  return <main id="content">
    <section className="pagehead"><div className="label">Himalayan journeys</div>
      <h1>{j.name} {path.endsWith("yatra") ? "Yatra" : "tour packages"}</h1><p>{j.route}</p>
    </section>
    <section className="route-note"><h2>Planning your visit</h2><p>{j.plan}</p>
      <h2 style={{marginTop:"1.5rem"}}>Before you book</h2><p>{j.check}</p>
      <a className="pill" style={{marginTop:"1.5rem"}} href={wa("Please advise on current routes and requirements for "+j.name+". My dates and group size are: ")}>Enquire about {j.name}</a>
    </section>
    <a href="/international" className="route-note" style={{display:"block"}}>Explore international journeys →</a>
  </main>
}
