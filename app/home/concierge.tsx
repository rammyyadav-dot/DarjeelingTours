import { MessageCircle, MountainSnow, PhoneCall, Phone } from "lucide-react"

const N = "919172712982"
const wa = (t: string) => `https://wa.me/${N}?text=${encodeURIComponent(t)}`

export default function Concierge() {
  return <section className="concierge" aria-labelledby="cg">
    <div className="cg-photo">
      <img src="/media/hills-1800.webp" srcSet="/media/hills-800.webp 800w, /media/hills-1800.webp 1800w"
        sizes="(max-width: 850px) 90vw, (max-width: 1600px) 42vw, 680px"
        width={1800} height={1159} loading="lazy" decoding="async"
        alt="Golden light on snow-covered Himalayan peaks above the blue foothills"/>
    </div>
    <div className="cg-panel">
      <div className="cg-label"><MountainSnow size={21} aria-hidden="true"/>Plan your trip</div>
      <h2 id="cg">Ready for the hills?</h2>
      <p>Tell us where and when. A specialist replies with a written itinerary and quote within one working day.</p>
      <div className="cg-act">
        <a className="pill wa-go" href={wa("Hello Darjeeling Tours, I’d like help planning a trip to Northeast India.")} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Chat on WhatsApp</a>
        <a className="pill ghost-d" href={wa("Hello Darjeeling Tours, please call me back about a Northeast India trip. Best time to call: ")} target="_blank" rel="noopener noreferrer"><PhoneCall size={18}/>Request Callback</a>
      </div>
      <a className="cg-tel" href="tel:+919172712982"><Phone size={15}/>Call +91 91727 12982</a>
    </div>
  </section>
}
