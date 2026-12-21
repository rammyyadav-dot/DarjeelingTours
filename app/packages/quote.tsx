"use client"
import { useEffect,useState } from "react"
import { departureCities } from "@/lib/packages-catalogue"
import { wa } from "@/lib/whatsapp"

export default function PackageQuote({topic,departure}:{topic:string,departure?:string}){
 const [from,setFrom]=useState(departure??"")
 const [date,setDate]=useState("")
 const [today,setToday]=useState("")
 const [travellers,setTravellers]=useState("2")
 const [comfort,setComfort]=useState("Flexible")
 useEffect(()=>{
   const city=new URLSearchParams(window.location.search).get("from")
   if(!departure&&city&&departureCities.some(c=>c.city===city))setFrom(city)
   setToday(new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Kolkata"}))
 },[departure])
 const msg=`Hello Darjeeling Tours, please quote ${topic}.\nDeparture city: ${from||"Flexible / to confirm"}\nArrival date: ${date||"Flexible"}\nTravellers: ${travellers}\nStay preference: ${comfort}\nPlease itemise hotels, transfers, meals, activities, permits, arrival travel and cancellation terms.`
 return <form className="pcat-quote-form" onSubmit={e=>{e.preventDefault();window.location.assign(wa(msg))}}>
  <label>Departure city<select value={from} onChange={e=>setFrom(e.target.value)}><option value="">Select your city</option>{["Gujarat","Maharashtra","Other Indian cities"].map(state=><optgroup key={state} label={state}>{departureCities.filter(c=>state==="Other Indian cities"?!["Gujarat","Maharashtra"].includes(c.state):c.state===state).map(c=><option key={c.city} value={c.city}>{c.city}</option>)}</optgroup>)}</select></label>
  <label>Preferred arrival date<input type="date" value={date} min={today} onChange={e=>setDate(e.target.value)}/></label>
  <label>Travellers<input type="number" min="1" step="1" required value={travellers} onChange={e=>setTravellers(e.target.value)}/></label>
  <label>Stay preference<select value={comfort} onChange={e=>setComfort(e.target.value)}><option>Flexible</option><option>Comfort</option><option>Premium</option><option>Luxury where available</option><option>Group arrangements</option></select></label>
  <button className="pill" type="submit">Request quote on WhatsApp ↗</button><small>Review your message in WhatsApp before sending. No online booking or payment is made here.</small>
 </form>
}
