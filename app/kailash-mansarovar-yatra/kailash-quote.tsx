"use client"
import { useState } from "react"
import { wa } from "@/lib/whatsapp"

export default function KailashQuote({name,id,departureCity,mode,status}:{name:string;id:string;departureCity?:string;mode:string;status:string}){
 const [origin,setOrigin]=useState(departureCity?departureCity+", India":""),[nationality,setNationality]=useState(""),[date,setDate]=useState(""),[party,setParty]=useState("2"),[currency,setCurrency]=useState(departureCity?"INR":"USD")
 const message=()=>`Hello Darjeeling Tours, please advise on ${name} (${id}).\nPlan: ${mode}\nTravelling from: ${origin||"To confirm"}\nPassport citizenship(s): ${nationality||"To confirm"}\nPreferred month / year: ${date||"Flexible"}\nTravellers: ${party}\nPreferred quote currency: ${currency}\nPlease clarify eligibility, route availability, approved local operator, visa/permits, safety arrangements, transport and cancellation terms. I understand this is an enquiry, not a confirmed seat or booking.`
 return <form className="pcat-quote-form" onSubmit={e=>{e.preventDefault();window.location.assign(wa(message()))}}>
  <label>Departure city / country<input value={origin} onChange={e=>setOrigin(e.target.value)} placeholder="e.g. Surat, India or London, UK" maxLength={100}/></label>
  <label>Passport citizenship(s)<input value={nationality} onChange={e=>setNationality(e.target.value)} placeholder="Optional; no passport number" maxLength={80}/></label>
  <label>Preferred travel month<input type="month" value={date} onChange={e=>setDate(e.target.value)}/></label>
  <label>Number of travellers<input type="number" required min="1" step="1" value={party} onChange={e=>setParty(e.target.value)}/></label>
  <label>Preferred quote currency<select value={currency} onChange={e=>setCurrency(e.target.value)}>{["USD","INR","EUR","GBP","AUD","CAD","NPR","Other / confirm"].map(x=><option key={x}>{x}</option>)}</select></label>
  <button className="pill" type="submit">{status==="held"?"Ask about reopening & alternatives":status==="official"?"Ask about separate domestic logistics":"Request planning advice"} on WhatsApp ↗</button><small>Review the draft before sending. Do not share passport numbers or medical records here. No booking, payment, confirmed departure or official selection is made.</small>
 </form>
}
