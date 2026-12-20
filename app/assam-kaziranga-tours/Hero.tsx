import Image from "next/image"
import rhino from "../../Assam Tours33 (1).jpeg"
import tea from "../../Assam Tours28 (1).jpeg"
import river from "../../Assam Tours14 (1).jpeg"
import hills from "../../Assam Tours47 (1).jpeg"
import dance from "../../Assam Tours59 (1).jpeg"
import { MessageCircle } from "lucide-react"
import type { AK } from "@/lib/assam-data"
import "./assam.css"

export default function Hero({trip, chat}: {trip?: typeof AK[number], chat:string}) {
  const theme = trip?.theme || ""
  const photo = /bihu|festival|dance/i.test(theme) ? dance :
    /tea|plantation|bungalow/i.test(theme) ? tea :
    /river|cruise|majuli/i.test(theme) ? river :
    trip?.meghalaya || trip?.arunachal ? hills :
    trip && !trip.park ? river : rhino
  return <section className="ak-hero">
    <div>
      <a className="ak-kicker" href={trip ? "/assam-kaziranga-tours" : "#trips"}>
        {trip ? "← All Assam trips" : "North East India   /   100 itineraries"}
      </a>
      <h1>{trip?.name || "Assam and Kaziranga tours"}</h1>
      {trip ? <p>{trip.duration} · From {trip.origin}<br/>Plan your stays, transfers and local guides around your dates.</p> :
        <p>Track rhinos in Kaziranga, walk through tea gardens or cross the Brahmaputra to Majuli. Choose a route and tailor it with our team.</p>}
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a WhatsApp quote</a>
    </div>
    <figure><Image src={photo} fill priority alt={photo === rhino ? "One-horned rhinoceros grazing in Assam" : photo === tea ? "Workers among rows of tea bushes" : photo === dance ? "Dancers in traditional Assamese dress" : photo === hills ? "Traveller overlooking a mountain valley" : "Sunset on the river"}/></figure>
  </section>
}
