import Hero from "./Hero"
import { sectionMetadata } from "@/lib/metadata"

import Finder from "./Finder"
import { wa, WA_GENERAL } from "@/lib/whatsapp"
import { SITE_URL as origin } from "@/lib/site"
import { ASSAM_INTENTS } from "@/lib/assam-intents"

const QA: [string, string][] = [
  ["How much does an Assam trip cost?", "It depends on the days, stays, season and number of travellers, so we quote each trip in writing. Send your dates and home city on WhatsApp and we reply with a plan and a figure. See what moves the price on our family price page."],
  ["Which is better, Meghalaya or Assam?", "Choose Assam for wildlife, tea estates and river islands, and Meghalaya for waterfalls, caves and cooler hills. Many travellers combine them in six to seven days."],
  ["Is 2 days enough for Guwahati?", "Yes for Kamakhya Temple, the riverfront, the museum and markets. Add a third day for Pobitora or the silk village of Sualkuchi, or move on to Kaziranga."],
  ["Which month is best for Assam?", "November to April is best, and Kaziranga’s safari season typically runs in the same months. Mid-April brings Bihu, and the monsoon from June to September brings flooding and park closures."],
]

export const metadata = sectionMetadata("assam-kaziranga-tours")

export default function AssamKaziranga() {
  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", "@id": origin + "/assam-kaziranga-tours#faq",
      mainEntity: QA.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }).replace(/</g, "\\u003c") }}/>
    <Hero chat={wa("Hello Darjeeling Tours, I’d like an Assam quote. Starting city: ... Dates: ... Travellers: ...")}/>
    <p className="ak-season"><strong>Safari season</strong> Kaziranga typically opens from November to April. Check park dates before booking.</p>
    <Finder/>
    <div className="gindex">
      <section data-reveal>
        <h2>Assam trip questions, answered</h2>
        <div>{QA.map(([q, a]) => <details key={q} className="faq" open><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section data-reveal>
        <h2>Popular Assam searches</h2>
        <ul className="glinks">{ASSAM_INTENTS.map(o => <li key={o.slug}><a href={`/${o.slug}`}>{o.h1}<small>{o.label}</small></a></li>)}</ul>
      </section>
      <section data-reveal>
        <h2>Keep planning</h2>
        <ul className="glinks">
          <li><a href="/destinations/kaziranga">Kaziranga travel guide</a></li>
          <li><a href="/destinations/majuli">Majuli travel guide</a></li>
          <li><a href="/destinations/manas">Manas travel guide</a></li>
          <li><a href="/tawang-meghalaya-tours">Tawang and Meghalaya tours</a></li>
          <li><a href="/places-to-visit-in-north-east-india">Places to visit in North East India</a></li>
          <li><a href={wa(WA_GENERAL)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a></li>
        </ul>
      </section>
    </div>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/assam-kaziranga-tours/kaziranga-pobitora-rhino-tour-from-lucknow">Lucknow to the rhino reserves</a></li>
    </ul></section>
  </main>
}
