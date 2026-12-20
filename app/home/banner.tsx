import { MessageCircle } from "lucide-react"
import { wa } from "@/lib/whatsapp"

export default function Banner() {
  return <section className="mid" id="itinerary">
    <h2>Your own quiet corner of the Himalaya</h2>
    <p>Tell us your dates, pace and comfort level. Our local specialists will shape a custom day-by-day itinerary and reply within one working day.</p>
    <a className="pill" href={wa("Hello Darjeeling Tours, I’d like a custom day-by-day itinerary. Travelling: ... Month: ... Comfort level: ...")} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/>Build My Itinerary on WhatsApp</a>
  </section>
}
