import { sectionMetadata } from "@/lib/metadata"
import { REGIONS } from "@/lib/home-data"
import { wa } from "@/lib/whatsapp"
import { INTENT_PAGES } from "@/lib/intent-pages"
import { ArrowUpRight } from "lucide-react"

export const metadata = sectionMetadata("northeast-india-tour-packages")

const THEMES: { h: string; text: string; links: [string, string][] }[] = [
  { h: "Offbeat & community", text: "Quiet valleys, village homestays and festivals away from the main circuits. Expect longer drives, simpler stays and a slower pace.", links: [["Community tourism in Northeast India", "community-tourism-northeast"], ["Bird watching tours", "bird-watching-tour-northeast"], ["Orchid & botanical tours", "orchid-sanctuary-tour-sikkim"]] },
  { h: "Wildlife", text: "Rhino safaris, birding and forest walks. Parks close in the monsoon, so the season matters more than the route.", links: [["Kaziranga safari guide", "kaziranga-national-park-safari"], ["Red panda tours in Singalila", "red-panda-tour-singalila"], ["Eco lodges in Northeast India", "eco-lodges-in-northeast-india"]] },
  { h: "Premium & heritage stays", text: "Tea-estate bungalows, lakeside lodges and small luxury properties, with private vehicles and unhurried days.", links: [["Luxury Northeast India tours", "luxury-northeast-india-tour"], ["Luxury Darjeeling tours", "luxury-darjeeling-tour"], ["Luxury tea bungalows in Assam", "luxury-tea-bungalow-assam"]] },
  { h: "Family & group trips", text: "Routes with short driving days, rooms that sleep several people and activities for all ages.", links: [["Darjeeling family packages", "darjeeling-family-tour-package"], ["Incentive and group travel", "incentive-travel-northeast-india"], ["10-day Northeast itinerary", "northeast-india-itinerary-10-days"]] },
  { h: "Honeymoon", text: "Misty hills, private dinners and quiet stays, kept to two or three bases so you are not packing every day.", links: [["Darjeeling honeymoon", "darjeeling-honeymoon-package"], ["Sikkim honeymoon", "sikkim-honeymoon-package"], ["Meghalaya honeymoon", "meghalaya-honeymoon-package"]] },
  { h: "Trekking & adventure", text: "Ridge walks, river rafting, caving and overland routes. Fitness, season and altitude decide what is realistic.", links: [["Sandakphu trek", "sandakphu-trek-darjeeling"], ["Goecha La trek", "goecha-la-trek-sikkim"], ["Caving in Meghalaya", "caving-in-meghalaya"]] },
]

const FAQ: [string, string][] = [
  ["What is the best time to visit Northeast India?", "It depends on the state. October to May suits most of the region, with Sikkim and Darjeeling at their clearest in March to May and October to November. Arunachal's high valleys are best from March to October. The table above lists each state."],
  ["How many days do I need?", "Plan three to four days for one region, such as Darjeeling or Meghalaya. A two-region trip such as Darjeeling and Sikkim needs about a week, and three regions need ten days or more."],
  ["What does a trip cost?", "Cost depends on season, hotel level, vehicle and group size, so we quote each trip in writing rather than publish a fixed price. Tell us your dates and style and we send an itinerary and quote."],
  ["Which airport should I fly into?", "Bagdogra (IXB) serves Darjeeling, Kalimpong and most of Sikkim, and Pakyong (PYG) serves Gangtok. Guwahati (GAU) is the main gateway for Meghalaya, Assam and Arunachal. Dibrugarh, Dimapur, Imphal, Aizawl and Agartala serve their own states."],
  ["Do I need a permit?", "Indian visitors need an Inner Line Permit for Arunachal Pradesh, Mizoram and Nagaland. Parts of North Sikkim and some border areas need special permits. We explain what you need and prepare the paperwork before you travel, and you should confirm current rules with official sources."],
  ["Can I customise a trip?", "Yes. Every trip is tailor-made. Start from a theme, a region or a sample route and we adjust the stays, pace and order of stops."],
  ["What is usually included?", "Most quotes cover stays, private vehicle transfers with a driver and guided visits you choose. Flights, entry fees and some meals depend on the trip, so each quote lists exactly what it covers."],
  ["Is Northeast India safe for solo travellers?", "Most popular routes are well travelled and welcoming. Plan daylight driving in the hills, keep a flexible buffer for landslides, and share your itinerary with someone. We can arrange a driver or guide for any part of the route."],
  ["Which places are good for a first visit?", "Darjeeling and Gangtok for hills and monasteries, Shillong and Cherrapunji for waterfalls and root bridges, and Kaziranga for wildlife. Many first-timers combine two of these."],
  ["What are some less-visited places?", "Ziro in Arunachal, Mechuka, Dzükou Valley in Nagaland, Loktak Lake in Manipur and the hill ridges of Mizoram. They need more planning, and some need permits."],
  ["What is the weather like in winter?", "Days are clear and cold in the hills, and snow closes some high roads in North Sikkim and Arunachal. The plains of Assam and the foothills are mild and dry, which is peak season for Kaziranga."],
  ["Are there festivals I should plan around?", "The Hornbill Festival in Nagaland runs in early December and needs early booking. Bihu in Assam falls in April, and Losar and other monastery festivals fall in the cooler months."],
  ["What accommodation can I expect?", "Heritage tea bungalows, small hotels, riverside tents, lodges near parks and village homestays, depending on the region and your budget."],
  ["How do I get around?", "We arrange private vehicles with local drivers, which suit hill roads and long distances. Shared jeeps, rail and short flights can be added for specific legs."],
  ["What about cancellations?", "Terms vary by trip, season and supplier, so we state them in your written quote before you confirm anything. Ask us if you need flexibility."],
  ["Should I buy travel insurance?", "We recommend it for any mountain trip, because weather and road closures can change plans. Check that it covers the altitude and activities you choose."],
]

export default function Packages() {
  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>
    <section className="pagehead" data-reveal>
      <div className="label">Tour packages</div>
      <h1>Northeast India <em>tour packages</em></h1>
      <p>Start from a theme, then see when to go, where to fly in and what to expect. Every trip is tailor-made, and nothing is booked online.</p>
      <p><a className="pill" href={wa("Hello Darjeeling Tours, I’d like a tailored itinerary for a Northeast India tour package.")} target="_blank" rel="noopener noreferrer">Get a tailored itinerary <ArrowUpRight size={17}/></a></p>
    </section>

    <div className="gindex">
      <section data-reveal>
        <h2>Packages by theme</h2>
        <p>Pick the kind of trip you want and open the guide that fits.</p>
        <div className="dgrid two">{THEMES.map(t => <article key={t.h} className="gnote">
          <h3>{t.h}</h3>
          <p>{t.text}</p>
          <ul className="glinks">{t.links.map(([label, slug]) => <li key={slug}><a href={`/guides/${slug}`}>{label}</a></li>)}</ul>
        </article>)}</div>
      </section>

      <section data-reveal>
        <h2>Best time and gateway airport</h2>
        <div className="gtable" role="table" aria-label="Best time and gateway airport by region">
          <div role="row" className="gh"><span role="columnheader">Region</span><span role="columnheader">Best time</span><span role="columnheader">Gateway</span></div>
          {REGIONS.map(r => <div role="row" key={r.state}><a role="cell" href={`/destinations?state=${encodeURIComponent(r.state)}`}>{r.name}</a><span role="cell">{r.season}</span><span role="cell">{r.codes}</span></div>)}
        </div>
        <p className="gnote">Seasons are a guide, and hill weather changes quickly. Confirm permits and road conditions before you travel.</p>
      </section>

      <section data-reveal>
        <h2>Frequently asked questions</h2>
        <div>{FAQ.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section data-reveal>
        <h2>Popular Darjeeling package searches</h2>
        <ul className="glinks">{INTENT_PAGES.filter(o => !o.cluster).map(o => <li key={o.slug}><a href={`/${o.slug}`}>{o.h1}<small>{o.label}</small></a></li>)}</ul>
      </section>

      <section data-reveal>
        <h2>Next steps</h2>
        <ul className="glinks">
          <li><a href="/holidays">Holidays from your city<small>Pick your departure city and compare routes</small></a></li>
          <li><a href="/destinations">Browse all destinations<small>64 places across the region</small></a></li>
          <li><a href="/guides">Travel guides<small>Seasons, permits and planning</small></a></li>
        </ul>
      </section>
    </div>
  </main>
}
