import { sectionMetadata } from "@/lib/metadata"
import { MessageCircle, Phone, Mail } from "lucide-react"
import { wa, WA_GENERAL } from "@/lib/whatsapp"

export const metadata = sectionMetadata("contact")

export default function Contact() {
  return <main id="content" className="inner" data-reveal>
    <div className="label">Plan with us</div>
    <h1>Plan a trip</h1>
    <p>Message us on WhatsApp with your dates, group size and the places you have in mind. A travel planner replies with an itinerary and written quote within one working day. Nothing is booked online.</p>
    <p><a className="pill" href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Chat on WhatsApp</a></p>
    <p><a href="tel:+919172712982"><Phone size={15}/> +91 91727 12982</a> · <a href="mailto:sales@darjeelingtours.in"><Mail size={15}/> sales@darjeelingtours.in</a></p>
    <h2>What should I check before booking?</h2>
    <p>Ask for an itemised quote covering transfers, room categories, entry fees and permits. Confirm which costs you pay locally and what happens if a road closure changes your route.</p>
  </main>
}
