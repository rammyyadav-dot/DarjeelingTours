import Catalog from "./catalog"
import { bySlug, pic } from "@/lib/destinations"
import { holidays } from "@/lib/holidays"
import { sectionMetadata } from "@/lib/metadata"

export const metadata = sectionMetadata("holidays")

export default function Holidays() {
  return <main id="content">
    <section className="pagehead">
      <div className="label">Tailor-made holidays</div>
      <h1>Where are you <em>leaving from?</em></h1>
      <p>Choose your city to compare trips across North Bengal and Northeast India. Days count from arrival at the regional airport or station.</p>
    </section>
    <Catalog trips={holidays.map(({ city, name, days, path, highlight, places }) => ({
      city, name, days, path, highlight, image: pic(bySlug(places[0])!, 640).src,
    }))}/>
  </main>
}
