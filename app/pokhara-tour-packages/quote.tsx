"use client"
import { useState } from "react"
import { wa } from "@/lib/whatsapp"

export default function PokharaQuote({ name }: { name: string }) {
  const [origin, setOrigin] = useState(""), [date, setDate] = useState(""), [party, setParty] = useState("2"), [stay, setStay] = useState("Flexible")
  const message = () => `Hello Darjeeling Tours, please send a written quote for: ${name}.\nTravelling from: ${origin || "To confirm"}\nTravel date: ${date || "Flexible"}\nTravellers: ${party}\nStay preference: ${stay}\nPlease itemise inclusions, exclusions and cancellation terms.`
  return <form className="pcat-quote-form" onSubmit={e => { e.preventDefault(); window.location.assign(wa(message())) }}>
    <label>Departure city<input value={origin} onChange={e => setOrigin(e.target.value)} placeholder="e.g. Delhi or Kathmandu" maxLength={100}/></label>
    <label>Travel date<input type="date" value={date} onChange={e => setDate(e.target.value)}/></label>
    <label>Number of travellers<input type="number" required min="1" step="1" value={party} onChange={e => setParty(e.target.value)}/></label>
    <label>Stay preference<select value={stay} onChange={e => setStay(e.target.value)}><option>Flexible</option><option>Budget / hostel</option><option>Comfort</option><option>Premium</option></select></label>
    <button className="pill" type="submit">Request written quote on WhatsApp ↗</button><small>Review the draft before sending. No booking or payment is made here.</small>
  </form>
}
