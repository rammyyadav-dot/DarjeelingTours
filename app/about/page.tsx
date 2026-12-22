import { ArrowUpRight, Clock3, Hotel, Mail, MapPinned, MessageCircle, Phone, Route, TrainFront } from "lucide-react"
import { sectionMetadata } from "@/lib/metadata"
import { SITE_URL } from "@/lib/site"
import { wa, WA_GENERAL, WA_NUMBER } from "@/lib/whatsapp"
import s from "./about.module.css"

export const metadata = sectionMetadata("about")

const differences = [
  [Route, "Routes that fit together", "Combine up to three signature regions in one trip. We plan connections across Darjeeling, Sikkim, the Dooars, Meghalaya, Assam, Arunachal Pradesh, Nagaland, Manipur, Mizoram and Tripura."],
  [Hotel, "Direct local contracts", "We work directly with tea bungalows, boutique mountain retreats, city hotels and vetted local drivers. We check rooms and vehicles with our partners before you commit, especially in peak season."],
  [TrainFront, "Private experiences", "Taste first-flush tea, ride the heritage railway, watch the sunrise from Tiger Hill or follow a community-led trail. We plan around the season, local schedules and your preferred pace."],
  [Clock3, "A clear quote in one working day", "Your first itinerary and written quote are free. We show what’s included, flag costs you’ll pay locally and can present prices in INR or USD."],
] as const

export default function About() {
  return <main id="content" className={s.page}>
    <section className={s.hero}>
      <img src="/media/tea-road-2100.webp" srcSet="/media/tea-road-900.webp 900w, /media/tea-road-2100.webp 2100w"
        sizes="100vw" alt="A winding road through green hills and tea gardens" fetchPriority="high" width="2100" height="1400"/>
      <div className={s.wrap}>
        <h1 className={s.kicker}>About Darjeeling Tours</h1>
        <p>Northeast India,<br/>Tailor-Made for You<br/><em>Since 1988.</em></p>
        <div className={s.links}>
          <a href="#story">Our story</a><a href="#leadership">Leadership</a><a href="#partners">Travel partners</a>
        </div>
      </div>
    </section>

    <div className={s.wrap}>
      <section className={s.story} id="story">
        <div>
          <h2>Who we are</h2>
          <p><strong>Darjeeling Tours</strong> is a destination management company (DMC) specialising in private, tailor-made journeys through Darjeeling and Northeast India. We’re part of JobReady Business OS Private Limited and operate within the Escanva Destination Management ecosystem.</p>
          <p>Since 1988, we’ve planned routes around how people travel. A morning in the tea hills might lead to a quiet afternoon at a monastery. A high Himalayan pass may call for an extra night to acclimatise. We leave room for both.</p>
          <p>Our local team coordinates stays, drivers and guides from river valleys to wildlife sanctuaries. You speak directly with the people planning your journey.</p>
          <a className={s.link} href="/destinations">Explore destinations <ArrowUpRight size={18}/></a>
        </div>
        <img src="/media/hill-railway.webp" width="1200" height="800" loading="lazy" alt="A steam train crossing a hillside in Darjeeling"/>
      </section>

      <section className={s.leader} id="leadership">
        <div>
          <span className={s.kicker}>Leadership</span>
          <h2>Ram Kumar</h2>
          <strong>Founder &amp; CEO</strong>
        </div>
        <div>
          <p>Ram brings 15 years of hands-on experience in contracting, reservations and product management across the hospitality and destination management sectors in India and the UAE.</p>
          <p>He earned a B.Sc. in Hospitality &amp; Hotel Administration at the Institute of Hotel Management (IHM), Bangalore, and holds an MBA / Master in Tourism Management and Hospitality Administration. His experience includes senior contracting and product roles in Dubai and on-property training with Taj Hotels Resorts &amp; Palaces and Sheraton.</p>
          <p>Under his leadership, travellers and trade partners get clear pricing, verified stays and direct access to the team by WhatsApp or phone.</p>
        </div>
      </section>

      <section className={s.features}>
        <h2>What makes us different</h2>
        <div className={s.grid}>
          {differences.map(([Icon, title, detail]) => <div className={s.feature} key={title}>
            <Icon size={27} strokeWidth={1.6} aria-hidden="true"/>
            <div><h3>{title}</h3><p>{detail}</p></div>
          </div>)}
        </div>
      </section>
    </div>

    <section id="partners" className={s.audiences}>
      <div className={s.wrap}>
        <h2>For travellers and trade partners</h2>
        <div className={s.grid}>
          <div><h3>Private guests</h3>
            <p>From honeymoons and slow luxury escapes to cultural circuits and multi-generational family holidays, we tailor each day to your pace, the altitude and the weather.</p>
            <a className={s.link} href={wa(WA_GENERAL)}>Plan a private trip <ArrowUpRight size={18}/></a>
          </div>
          <div><h3>Travel partners and advisors</h3>
            <p>Get dedicated B2B coordination, white-label support and local ground handling for groups and independent travellers (FIT). Send your dates, route, room requirements and pickup points for an itemised quote.</p>
            <a className={s.link} href="/dmc">Explore DMC services <ArrowUpRight size={18}/></a>
          </div>
        </div>
      </div>
    </section>

    <section className={s.wrap + " " + s.contact}>
      <div><h2>Connect with Darjeeling Tours</h2>
        <p><MapPinned size={18}/> Darjeeling and Northeast India</p>
      </div>
      <div>
        <a href={SITE_URL + "/about"}>darjeelingtours.in/about <ArrowUpRight size={16}/></a>
        <a href="mailto:sales@darjeelingtours.in"><Mail size={18}/>sales@darjeelingtours.in</a>
        <div><a href={"tel:+" + WA_NUMBER}><Phone size={17}/>+91 91727 12982</a>
          <a href={wa(WA_GENERAL)}><MessageCircle size={18}/>WhatsApp</a></div>
      </div>
    </section>
  </main>
}
