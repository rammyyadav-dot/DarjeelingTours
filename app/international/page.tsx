import { sectionMetadata } from "@/lib/metadata"
import { INTL, INTL_CLUSTERS } from "@/lib/international-data"
import TripHeader from "../trip-header"
import InternationalCatalog from "./catalog"

export const metadata = sectionMetadata("international")

export default function International() {
  return <main id="content">
    <TripHeader international/>
    <InternationalCatalog groups={INTL_CLUSTERS} trips={INTL.map(({ name, origin, duration, slug, cluster }) =>
      ({ name, origin, duration, slug, cluster }))}/>
  </main>
}
