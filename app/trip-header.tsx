import { Globe2, MapPin } from "lucide-react"

export default function TripHeader({ international = false }: { international?: boolean }) {
  return <section className="journey-head">
    <svg aria-hidden="true" viewBox="0 0 600 320" preserveAspectRatio="xMaxYMax meet">
      <circle cx="436" cy="110" r="64" fill="#ffd59b"/>
      <path fill="#a4c8dd" d="M0 290L152 152 203 194 337 70 470 194 600 118V320H0Z"/>
      <path fill="white" d="M265 137L337 70 424 151 373 123 362 136 329 103 311 130 309 119Z"/>
      <path fill="#437595" d="M0 320L192 218 245 235 388 157 450 203 600 132V320Z"/>
      <path fill="#1b506b" d="M0 320Q180 229 340 252T600 192V320Z"/>
      <path fill="#10354f" d="M135 320Q275 285 375 283T600 217V320Z"/>
    </svg>
    <div>
      <nav aria-label="Holiday collections">
        <a href="/holidays" aria-current={!international ? "page" : undefined}><MapPin size={16}/>From India</a>
        <a href="/international" aria-current={international ? "page" : undefined}><Globe2 size={16}/>International</a>
      </nav>
      <h1>{international ? "Visiting India from abroad" : "Holidays from your city"}</h1>
      <p>{international ? "Choose a starting point or travel style. We can arrange stays, guides and transfers in India and help you check permit requirements." : "Explore Darjeeling, Sikkim and Northeast India. Trip lengths start when you arrive at the regional airport or station."}</p>
    </div>
  </section>
}
