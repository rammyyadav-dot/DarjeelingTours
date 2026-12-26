import { ArrowUpRight, MessageCircle } from "lucide-react"
import { SITE_URL as origin } from "@/lib/site"
import { wa } from "@/lib/whatsapp"
import { INTENT_PAGES, type IntentPage } from "@/lib/intent-pages"

const MORE: [string, string][] = [
  ["All Darjeeling trip ideas", "/darjeeling-trip-ideas"],
  ["Darjeeling honeymoon packages", "/guides/darjeeling-honeymoon-package"],
  ["Darjeeling trip cost guide", "/guides/darjeeling-trip-cost"],
  ["Best time to visit Darjeeling", "/guides/best-time-to-visit-darjeeling"],
  ["How to reach Darjeeling", "/guides/how-to-reach-darjeeling"],
  ["Darjeeling destination guide", "/destinations/darjeeling"],
  ["Holidays from your city", "/holidays"],
]

export default function IntentPageView({ page: p }: { page: IntentPage }) {
  const url = `${origin}/${p.slug}`
  const chat = wa(p.wa)
  const others = p.cluster
    ? INTENT_PAGES.filter(o => o.slug !== p.slug && o.cluster === p.cluster).slice(0, 6)
    : INTENT_PAGES.filter(o => o.slug !== p.slug && o.group === p.group && !o.cluster)
  const more = p.more ?? MORE
  const shortTripOrigin = p.slug === "darjeeling-tour-package-from-pune" ? "Pune"
    : p.slug === "darjeeling-tour-package-from-ahmedabad" ? "Ahmedabad" : null

  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: p.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>

    <section className="pagehead" data-reveal>
      <div className="label">{p.label}</div>
      <h1>{p.h1}</h1>
      <p>{p.lede}</p>
      <p><a className="pill" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Get a quote on WhatsApp</a></p>
    </section>

    <div className="gindex">
      <section data-reveal>
        <h2>At a glance</h2>
        <div className="gtable" role="table" aria-label={p.h1}>
          <div role="row" className="gh">{p.glanceHead.map(h => <span key={h} role="columnheader">{h}</span>)}</div>
          {p.glance.map(row => <div role="row" key={row[0]}>{row.map((c, i) => <span key={i} role="cell"><b>{i === 0 ? c : undefined}</b>{i === 0 ? null : c}</span>)}</div>)}
        </div>
        <p className="gnote">Prices depend on season, hotels and group size, so we quote each trip in writing. Message us your dates for a quote.</p>
      </section>

      <section data-reveal>
        <h2>{p.daysTitle}</h2>
        <ul className="plan">{p.days.map(d => <li key={d}>{d}</li>)}</ul>
        {shortTripOrigin && <p className="gnote">Short on time? <a className="link" href={`/packages/darjeeling-heritage-toy-train?from=${encodeURIComponent(shortTripOrigin)}#quote`}>Request a quote for the 4-day Heritage Toy Train alternative</a> with {shortTripOrigin} preselected. Gateway travel is quoted separately.</p>}
      </section>

      <section data-reveal>
        <h2>{p.includesTitle}</h2>
        <ul className="plan">{p.includes.map(i => <li key={i}>{i}</li>)}</ul>
        <p className="gnote">Each quote lists exactly what is included. Timings, permits and road conditions change, so confirm before you travel.</p>
      </section>

      <section data-reveal>
        <h2>{p.tipsTitle}</h2>
        <ul className="plan">{p.tips.map(t => <li key={t}>{t}</li>)}</ul>
      </section>

      <section data-reveal>
        <h2>Frequently asked questions</h2>
        <div>{p.faqs.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section data-reveal>
        <h2>{p.group === "assam" ? "More Assam planning" : "More Darjeeling planning"}</h2>
        <ul className="glinks">
          {others.map(o => <li key={o.slug}><a href={`/${o.slug}`}>{o.h1}<small>{o.label}</small></a></li>)}
          {more.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
        <p className="seeall"><a className="link" href={p.group === "assam" ? "/assam-kaziranga-tours" : "/northeast-india-tour-packages"}>{p.group === "assam" ? "All Assam and Kaziranga trips →" : "Northeast India tour packages →"}</a></p>
      </section>
    </div>

    <div className="mbar">
      <div><small>{p.label}</small><b>{p.h1}</b></div>
      <a className="pill" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16}/></a>
    </div>
  {p.slug === "darjeeling-ropeway-ticket" && <section className="route-note"><h2>Before buying a ropeway ticket</h2><p>Check operating status at Singamari before arranging a return cab. Ask whether your ticket includes both directions and when the final return cabin runs. If wind suspends service, keep a tea garden visit as a fallback.</p></section>}
    {p.slug === "darjeeling-tour-package-from-jaipur" && <section className="route-note"><h2>Jaipur to Darjeeling</h2><p>Compare a Jaipur (JAI) connection via Delhi to Bagdogra (IXB) with rail options to New Jalpaiguri (NJP). Allow roughly 3–4 hours uphill from either pickup. During monsoon disruption, price a Siliguri night and confirm whether a next-day pickup costs extra.</p></section>}
    {p.slug === "darjeeling-private-cab-tour" && <section className="route-note"><h2>Compare cab quotes</h2><p>Give each driver the same pickup point, sightseeing stops and return time. Ask for parking, waiting charges and any early start fee in writing. Confirm where to meet outside pedestrian zones near Chowrasta.</p></section>}
    {p.slug === "darjeeling-solo-trip" && <section className="route-note"><h2>Arriving alone</h2><p>Arrange a daylight arrival and save the driver’s name and vehicle number offline. Compare the full room price for one guest with a shared departure quote that includes any single supplement.</p></section>}
    {p.slug === "darjeeling-holiday-packages" && <section className="route-note"><h2>Choose a holiday length</h2><p>With two nights, stay in Darjeeling and keep the second morning free for a view if the first is cloudy. With four nights, consider a second base in Kalimpong and depart from there.</p></section>}
    {p.slug === "darjeeling-kalimpong-tour-package" && <section className="route-note"><h2>One transfer or two</h2><p>Ask for a Darjeeling to Kalimpong transfer with a confirmed luggage stop and a separate Kalimpong to Bagdogra departure quote. Backtracking to Darjeeling costs sightseeing time.</p></section>}
    {p.slug === "darjeeling-durga-puja-holiday-package" && <section className="route-note"><h2>Planning around Puja crowds</h2><p>Secure train berths and hotel rooms for the same dates before paying a car deposit. Ask where your driver can stop during procession diversions and get the hotel’s festival cancellation terms in writing.</p></section>}
    {p.slug === "darjeeling-tour-package-with-flight" && <section className="route-note"><h2>Check the flight component</h2><p>Ask for the flight number, fare class, checked baggage and change fee beside the land price. Confirm who pays for a replacement transfer if a schedule change moves arrival to the next day.</p></section>}
    {p.slug === "darjeeling-tour-with-kids" && <section className="route-note"><h2>A hill day with children</h2><p>Request a suitable child seat when reserving the vehicle and confirm space for a folded stroller. Plan one timed activity before lunch and a nearby indoor option if rain makes steep paths slippery.</p></section>}
    {p.slug === "darjeeling-trip-for-women-travellers" && <section className="route-note"><h2>Before an early pickup</h2><p>Agree on a well-lit meeting point with reception the night before a sunrise drive. Ask for the driver’s details in advance and confirm whether a requested woman guide is available for your dates.</p></section>}
    {p.slug === "darjeeling-tour-package-from-surat" && <section className="route-note"><h2>Surat to the hills</h2><p>Compare connections from Surat (STV) to Bagdogra against a train from Surat station (ST) to NJP with a change if needed. Allow about 3–4 hours for the hill drive. In heavy rain, confirm the revised pickup cost before switching between rail and air.</p></section>}
    {p.slug === "darjeeling-travel-guide" && <section className="route-note"><h2>Choose accommodation by access</h2><p>Ask the hotel for the walking distance and stair count from the nearest vehicle drop. A map pin near the Mall can still mean a steep climb with bags. Confirm porter costs before arrival.</p></section>}
    {p.slug === "darjeeling-tours-and-travels" && <section className="route-note"><h2>Verify a travel operator</h2><p>Match the invoice name with the payment recipient. Request the hotel category, vehicle type, emergency contact and cancellation dates on one written confirmation before paying a deposit.</p></section>}
  </main>
}
