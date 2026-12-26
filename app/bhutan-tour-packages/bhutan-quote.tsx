"use client"
import { useState } from "react"
import { wa } from "@/lib/whatsapp"

export default function BhutanQuote({name,id,days,departureCity}:{name:string;id:string;days:number;departureCity?:string}){
 const [origin,setOrigin]=useState(departureCity?departureCity+", India":""),[nationality,setNationality]=useState(""),[date,setDate]=useState(""),[party,setParty]=useState("2"),[stay,setStay]=useState("Flexible"),[currency,setCurrency]=useState(departureCity?"INR":"USD")
 const [transport,setTransport]=useState("Land-only or compare both")
 const message=()=>`Hello Darjeeling Tours, please send a written quote for ${name} (${id}, ${days} days).\nTravelling from: ${origin||"To confirm"}\nCitizenship(s): ${nationality||"To confirm"}\nArrival date: ${date||"Flexible"}\nTravellers: ${party}\nStay preference: ${stay}\nPreferred quotation currency: ${currency}${departureCity?"\nTransport quote: "+transport:""}\nPlease itemise transport, approved stays, certified guide, activities, meals, visas/permits, SDF, taxes and cancellation terms. I understand availability is subject to confirmation.`
 return <form className="pcat-quote-form" onSubmit={e=>{e.preventDefault();window.location.assign(wa(message()))}}>
  <label>Departure city / country<input value={origin} onChange={e=>setOrigin(e.target.value)} placeholder="e.g. London, UK or Mumbai, India" maxLength={100}/></label>
  <label>Citizenship(s) for permit guidance<input value={nationality} onChange={e=>setNationality(e.target.value)} placeholder="Optional; no document numbers" maxLength={80}/></label>
  <label>Preferred Bhutan arrival<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
  <label>Number of travellers<input type="number" required min="1" step="1" value={party} onChange={e=>setParty(e.target.value)}/></label>
  <label>Stay preference<select value={stay} onChange={e=>setStay(e.target.value)}><option>Flexible</option><option>Budget / simple lodges</option><option>Comfort</option><option>Premium</option><option>Luxury where available</option></select></label>
  {departureCity&&<label>Transport quote<select value={transport} onChange={e=>setTransport(e.target.value)}><option>Land-only or compare both</option><option>Land-only</option><option>Land plus flights</option><option>Bagdogra / NJP and Phuentsholing road enquiry</option></select></label>}
  <label>Preferred quote currency<select value={currency} onChange={e=>setCurrency(e.target.value)}>{["USD","INR","EUR","GBP","AUD","CAD","NPR","Other / confirm"].map(x=><option key={x}>{x}</option>)}</select></label>
  <button className="pill" type="submit">Request written quote on WhatsApp ↗</button><small>Review the draft before sending. No booking, payment or confirmed departure is made here.</small>
 </form>
}
