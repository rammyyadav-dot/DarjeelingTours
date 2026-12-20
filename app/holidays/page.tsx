import TripHeader from "../trip-header"
import Catalog from "./catalog"
import { bySlug, pic } from "@/lib/destinations"
import { holidays } from "@/lib/holidays"
import { sectionMetadata } from "@/lib/metadata"

export const metadata = sectionMetadata("holidays")

export default function Holidays() {
  return <main id="content">
    <TripHeader/>
    <Catalog trips={holidays.map(({ city, name, days, path, highlight, places }) => ({
      city, name, days, path, highlight, image: pic(bySlug(places[0])!, 640).src,
    }))}/>
  </main>
}
