import Planner from "./planner"
import { DESTINATIONS } from "@/lib/destinations"
import { STATES } from "@/lib/types"

export const metadata = { alternates: { canonical: "/contact" }, title: "Plan a trip | Darjeeling Tours", description: "Pick a destination, add your dates and group size, and copy a ready-made enquiry for a Northeast India itinerary." }

export default function Contact() {
  const options = DESTINATIONS.map(d => ({ slug: d.slug, name: d.name, state: d.state, days: d.days }))
  return <main id="content" className="inner" data-reveal>
    <div className="label">Trip enquiry</div>
    <h1>Plan a trip</h1>
    <p>Choose a destination and add your travel details. Copy the enquiry to share with a tour operator. Nothing is sent or booked here.</p>
    <Planner options={options} states={[...STATES]}/>
    <h2>What should I check before booking?</h2>
    <p>Ask for an itemised quote covering transfers, room categories, entry fees and permits. Confirm which costs you pay locally and what happens if a road closure changes your route.</p>
  </main>
}
