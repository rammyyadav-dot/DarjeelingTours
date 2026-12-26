import { HimalayanLinks } from "@/app/himalaya"
import { sectionMetadata } from "@/lib/metadata"
import { INTL, INTL_CLUSTERS } from "@/lib/international-data"
import TripHeader from "../trip-header"
import InternationalCatalog from "./catalog"

export const metadata = sectionMetadata("international")

export default function International() {
  return <main id="content">
    <TripHeader international/>
    <HimalayanLinks/>
    <InternationalCatalog groups={INTL_CLUSTERS} trips={INTL.map(({ name, origin, duration, slug, cluster }) =>
      ({ name, origin, duration, slug, cluster }))}/>
  <section className="route-note"><h2>Plan your journey</h2><ul>
      <li><a href="/international/wonders-of-sikkim-darjeeling-from-oslo">Oslo to the Sikkim hills</a></li>
    </ul></section>
  </main>
}
